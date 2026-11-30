"""
Nexus Sentinel — Three-Environment Gateway, Private API Protection & Output Filtering.
Enforces strict separation between:
  A. Public User Environment
  B. Private Owner Environment
  C. Internal Infrastructure Environment
"""

from __future__ import annotations

import hmac
import re
from dataclasses import dataclass, field
from enum import Enum
from typing import Any, Dict, List, Optional, Set

from .auth import ForbiddenError, OwnerAuthService, UnauthorizedError


class EnvironmentZone(str, Enum):
    PUBLIC_USER = "public_user"
    PRIVATE_OWNER = "private_owner"
    INTERNAL_INFRA = "internal_infra"


FORBIDDEN_PUBLIC_PATH_PATTERNS = (
    re.compile(r"\.\."),
    re.compile(r"(^|/)\.env", re.IGNORECASE),
    re.compile(r"(^|/)\.git", re.IGNORECASE),
    re.compile(r"(^|/)(admin|owner|master-control-panel|nexus-sentinel)(/|$)", re.IGNORECASE),
    re.compile(r"(^|/)(internal|deploy|deployment|backups?|logs?|secrets?|db-admin)(/|$)", re.IGNORECASE),
    re.compile(r"\.(sql|bak|dump|log|pem|key|map)$", re.IGNORECASE),
)

SENSITIVE_OUTPUT_KEYS: Set[str] = {
    "api_key",
    "secret",
    "secret_key",
    "password",
    "password_hash",
    "db_uri",
    "database_url",
    "service_role_key",
    "internal_ip",
    "stack_trace",
    "env",
    "backup_path",
    "private_key",
}


def filter_public_output(data: Any) -> Any:
    """Recursively strip any internal or sensitive keys before returning data to public clients."""
    if isinstance(data, dict):
        return {
            k: filter_public_output(v)
            for k, v in data.items()
            if k.lower() not in SENSITIVE_OUTPUT_KEYS
        }
    if isinstance(data, list):
        return [filter_public_output(item) for item in data]
    return data


@dataclass
class GatewayRequest:
    path: str
    method: str = "GET"
    origin: Optional[str] = None
    token: Optional[str] = None
    csrf_token: Optional[str] = None
    expected_csrf_token: Optional[str] = None
    body_bytes: int = 0
    client_ip: str = "0.0.0.0"
    payload: Dict[str, Any] = field(default_factory=dict)


@dataclass
class SecurityGateway:
    """Default-deny request router & validator for public vs. owner-only routes."""

    auth_service: OwnerAuthService
    allowed_public_origins: Set[str]
    allowed_owner_origins: Set[str]
    max_public_body_bytes: int = 1_048_576  # 1 MB
    max_owner_body_bytes: int = 5_242_880   # 5 MB
    audit_log: List[Dict[str, Any]] = field(default_factory=list)

    PUBLIC_ROUTES: Dict[str, str] = field(
        default_factory=lambda: {
            "/health": "GET",
            "/api/public/tools/metadata": "GET",
        }
    )

    OWNER_ROUTES: Dict[str, str] = field(
        default_factory=lambda: {
            "/owner/dashboard": "owner:dashboard",
            "/owner/api/registry": "owner:config_write",
            "/owner/api/config": "owner:config_write",
            "/owner/api/logs": "owner:logs_read",
            "/owner/api/deploy": "owner:deploy",
            "/owner/api/db": "owner:db_admin",
            "/owner/api/secrets": "owner:secrets_manage",
            "/owner/api/backups": "owner:backups",
            "/owner/api/incidents": "owner:incidents",
        }
    )

    def _is_forbidden_public_probe(self, path: str) -> bool:
        return any(pattern.search(path) for pattern in FORBIDDEN_PUBLIC_PATH_PATTERNS)

    def _validate_cors(self, origin: Optional[str], zone: EnvironmentZone) -> None:
        if origin is None:
            return
        allowlist = (
            self.allowed_public_origins
            if zone == EnvironmentZone.PUBLIC_USER
            else self.allowed_owner_origins
        )
        if origin not in allowlist:
            raise ForbiddenError("Origin not allowed.")

    def handle_request(self, req: GatewayRequest) -> Dict[str, Any]:
        """Validate, authorize, and route a request with default-deny enforcement."""
        # 1. Public routes (explicit allowlist only)
        if req.path in self.PUBLIC_ROUTES and not self._is_forbidden_public_probe(req.path):
            if req.method != self.PUBLIC_ROUTES[req.path]:
                raise ForbiddenError("Method not allowed.")
            if req.body_bytes > self.max_public_body_bytes:
                raise ForbiddenError("Payload exceeds size limit.")
            self._validate_cors(req.origin, EnvironmentZone.PUBLIC_USER)
            return filter_public_output({"status": "ok", "zone": EnvironmentZone.PUBLIC_USER.value})

        # 2. Protected owner routes (require server-side token + RBAC + CSRF on mutations)
        if req.path in self.OWNER_ROUTES:
            if req.body_bytes > self.max_owner_body_bytes:
                raise ForbiddenError("Payload exceeds size limit.")
            self._validate_cors(req.origin, EnvironmentZone.PRIVATE_OWNER)

            required_perm = self.OWNER_ROUTES[req.path]
            session = self.auth_service.authorize(req.token, required_perm)

            if req.method in {"POST", "PUT", "PATCH", "DELETE"}:
                if not req.csrf_token or not req.expected_csrf_token:
                    raise ForbiddenError("CSRF token required.")
                if not hmac.compare_digest(req.csrf_token, req.expected_csrf_token):
                    raise ForbiddenError("Invalid CSRF token.")

            self.audit_log.append(
                {
                    "actor": session.subject,
                    "role": session.role,
                    "path": req.path,
                    "method": req.method,
                    "client_ip": req.client_ip,
                }
            )
            return {
                "status": "ok",
                "zone": EnvironmentZone.PRIVATE_OWNER.value,
                "actor": session.subject,
            }

        # 3. Default deny for everything else (including env/backup/log/internal probes)
        if not req.token:
            raise UnauthorizedError("Authentication required.")
        raise ForbiddenError("Access denied.")
