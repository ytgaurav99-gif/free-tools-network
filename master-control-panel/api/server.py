"""
Nexus Sentinel — Owner-Only Master Control Panel API Server.
Reads all credentials exclusively from environment variables (never hardcoded).
"""

from __future__ import annotations

import json
import os
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "nexus-sentinel")))

from sentinel_core import (
    ForbiddenError,
    GatewayRequest,
    OwnerAuthService,
    RateLimitError,
    SafeErrorHandler,
    SecurityGateway,
    UnauthorizedError,
)


def build_gateway() -> tuple[OwnerAuthService, SecurityGateway, SafeErrorHandler]:
    username = os.environ.get("MCP_ADMIN_USERNAME", "")
    password_hash = os.environ.get("MCP_ADMIN_PASSWORD_HASH", "")
    totp_secret = os.environ.get("MCP_OWNER_TOTP_SECRET", "")
    signing_secret = os.environ.get("MCP_SESSION_SECRET", "").encode("utf-8")

    if not (username and password_hash and totp_secret and signing_secret):
        raise RuntimeError(
            "Missing required owner environment variables: "
            "MCP_ADMIN_USERNAME, MCP_ADMIN_PASSWORD_HASH, MCP_OWNER_TOTP_SECRET, MCP_SESSION_SECRET"
        )

    auth = OwnerAuthService(
        owner_username=username,
        owner_password_hash=password_hash,
        owner_totp_secret=totp_secret,
        signing_secret=signing_secret,
    )
    gateway = SecurityGateway(
        auth_service=auth,
        allowed_public_origins=set(),
        allowed_owner_origins={"http://localhost:5179", "http://127.0.0.1:5179"},
    )
    return auth, gateway, SafeErrorHandler()


class OwnerRequestHandler(BaseHTTPRequestHandler):
    auth_service: OwnerAuthService
    gateway: SecurityGateway
    error_handler: SafeErrorHandler

    def _send_json(self, code: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self) -> None:
        length = int(self.headers.get("Content-Length", "0"))
        if length > 1_048_576:
            self._send_json(413, {"message": "Payload too large."})
            return

        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"message": "Invalid JSON body."})
            return

        if self.path == "/owner/api/login":
            try:
                token = self.auth_service.authenticate_owner(
                    username=str(data.get("username", "")),
                    password=str(data.get("password", "")),
                    totp_code=str(data.get("totp_code", "")),
                    client_ip=self.client_address[0],
                )
                self._send_json(200, {"token": token})
            except RateLimitError as exc:
                self._send_json(429, {"message": str(exc)})
            except UnauthorizedError:
                self._send_json(401, {"message": "Invalid credentials."})
            except Exception as exc:
                safe = self.error_handler.handle_exception(exc, website_id="master-control-panel")
                self._send_json(500, safe)
            return

        self._handle_gateway("POST", length, data)

    def do_GET(self) -> None:
        self._handle_gateway("GET", 0, {})

    def _handle_gateway(self, method: str, length: int, data: dict) -> None:
        auth_header = self.headers.get("Authorization", "")
        token = auth_header.removeprefix("Bearer ").strip() if auth_header.startswith("Bearer ") else None
        try:
            res = self.gateway.handle_request(
                GatewayRequest(
                    path=self.path,
                    method=method,
                    origin=self.headers.get("Origin"),
                    token=token,
                    csrf_token=self.headers.get("X-CSRF-Token"),
                    expected_csrf_token=self.headers.get("X-Expected-CSRF"),
                    body_bytes=length,
                    client_ip=self.client_address[0],
                    payload=data,
                )
            )
            self._send_json(200, res)
        except UnauthorizedError:
            self._send_json(401, {"message": "Authentication required."})
        except ForbiddenError:
            self._send_json(403, {"message": "Access denied."})
        except Exception as exc:
            safe = self.error_handler.handle_exception(exc, website_id="master-control-panel")
            self._send_json(500, safe)


if __name__ == "__main__":
    auth, gw, err = build_gateway()
    OwnerRequestHandler.auth_service = auth
    OwnerRequestHandler.gateway = gw
    OwnerRequestHandler.error_handler = err
    port = int(os.environ.get("MCP_API_PORT", "8787"))
    print(f"Nexus Sentinel Owner API listening on http://127.0.0.1:{port}")
    HTTPServer(("127.0.0.1", port), OwnerRequestHandler).serve_forever()
