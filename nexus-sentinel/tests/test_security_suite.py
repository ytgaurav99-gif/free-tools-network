"""
Automated Security & Privacy Test Suite for Nexus Sentinel + FreeToolsNetwork.
Tests all 10 required unauthorized-access & data-exposure scenarios plus MFA,
rate limiting, session revocation, CSRF, CORS, log redaction, and artifact scanning.
"""

from __future__ import annotations

import os
import sys
import tempfile
import time
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from sentinel_core import (
    DatabaseAccessGuard,
    ForbiddenError,
    GatewayRequest,
    OwnerAlertChannel,
    OwnerAuthService,
    RateLimitError,
    SafeErrorHandler,
    SecurityGateway,
    UnauthorizedError,
    filter_public_output,
    generate_totp,
    hash_password,
    scan_public_directory,
    scan_text_for_exposure,
)


class TestNexusSentinelSecurity(unittest.TestCase):
    def setUp(self) -> None:
        self.totp_secret = "JBSWY3DPEHPK3PXP"
        self.owner_password = "SuperStrongOwnerPassword!2026"
        self.auth = OwnerAuthService(
            owner_username="sole_owner",
            owner_password_hash=hash_password(self.owner_password),
            owner_totp_secret=self.totp_secret,
            signing_secret=os.urandom(32),
            access_token_ttl_seconds=900,
            max_login_attempts=5,
        )
        self.gateway = SecurityGateway(
            auth_service=self.auth,
            allowed_public_origins={"https://imagetools.pages.dev"},
            allowed_owner_origins={"https://owner-panel.internal"},
        )
        self.db_guard = DatabaseAccessGuard()
        self.error_handler = SafeErrorHandler(max_log_entries=100)
        self.alerts = OwnerAlertChannel()

    def _login_owner(self, now: int = 1_700_000_000) -> str:
        code = generate_totp(self.totp_secret, for_time=now)
        return self.auth.authenticate_owner(
            username="sole_owner",
            password=self.owner_password,
            totp_code=code,
            client_ip="127.0.0.1",
            now=now,
        )

    # 1. Anonymous user accessing admin routes
    def test_01_anonymous_user_denied_admin_route(self) -> None:
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(GatewayRequest(path="/owner/dashboard", method="GET"))

    # 2. Public user calling admin APIs
    def test_02_public_user_denied_admin_api(self) -> None:
        public_forged_token = self.auth._sign_token("fake-sid", "public_1", "public_user", 9_999_999_999)
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(
                GatewayRequest(path="/owner/api/registry", method="GET", token=public_forged_token)
            )

        # Even if a valid session existed with public_user role, RBAC denies it
        self.auth._sessions["pub_sid"] = self.auth._sessions.get("pub_sid") or type(
            "S", (), {"session_id": "pub_sid", "subject": "pub", "role": "public_user", "issued_at": 1, "expires_at": 9_999_999_999, "revoked": False}
        )()
        with self.assertRaises(ForbiddenError):
            self.gateway.handle_request(
                GatewayRequest(path="/owner/api/registry", method="GET", token=self.auth._sign_token("pub_sid", "pub", "public_user", 9_999_999_999))
            )

    # 3. User attempting to access another user's records
    def test_03_cross_user_record_access_denied(self) -> None:
        with self.assertRaises(ForbiddenError):
            self.db_guard.check_row_ownership(actor_id="user_a", actor_role="authenticated_user", record_owner_id="user_b")

    # 4. User attempting to access private storage
    def test_04_public_user_denied_private_storage(self) -> None:
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(GatewayRequest(path="/internal/private-storage/file.pdf"))
        with self.assertRaises(ForbiddenError):
            self.db_guard.check_table_access("public_anon", "secrets_vault", "SELECT")

    # 5. User attempting to access logs
    def test_05_public_user_denied_logs(self) -> None:
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(GatewayRequest(path="/owner/api/logs", method="GET"))
        with self.assertRaises(PermissionError):
            self.error_handler.get_owner_logs(is_owner_authorized=False)

    # 6. User attempting to retrieve environment variables
    def test_06_public_user_denied_env_variables(self) -> None:
        for probe in ("/.env", "/.env.local", "/api/env"):
            with self.assertRaises(UnauthorizedError):
                self.gateway.handle_request(GatewayRequest(path=probe, method="GET"))

    # 7. User attempting to access backup files
    def test_07_public_user_denied_backup_files(self) -> None:
        for probe in ("/backups/db.sql", "/backup.bak", "/owner/api/backups"):
            with self.assertRaises(UnauthorizedError):
                self.gateway.handle_request(GatewayRequest(path=probe, method="GET"))

    # 8. User attempting to exploit error messages
    def test_08_error_handler_hides_internal_details_and_redacts_secrets(self) -> None:
        try:
            raise RuntimeError("DB failure at 10.0.1.42 using password=mysecret")
        except RuntimeError as exc:
            public_res = self.error_handler.handle_exception(
                exc,
                website_id="image-tools",
                request_context={
                    "authorization": "Bearer super_secret_jwt",
                    "cookie": "session=abc123",
                    "user_email": "owner@example.com",
                    "action": "compress",
                },
            )
        self.assertIn("error_id", public_res)
        self.assertEqual(public_res["message"], "An unexpected error occurred. Please try again later.")
        self.assertNotIn("10.0.1.42", str(public_res))
        self.assertNotIn("Traceback", str(public_res))

        logs = self.error_handler.get_owner_logs(is_owner_authorized=True)
        self.assertEqual(len(logs), 1)
        self.assertEqual(logs[0].sanitized_context["authorization"], "[REDACTED]")
        self.assertEqual(logs[0].sanitized_context["cookie"], "[REDACTED]")
        self.assertEqual(logs[0].sanitized_context["user_email"], "[REDACTED]")

    # 9. User attempting to modify owner configuration
    def test_09_public_user_denied_owner_config_mutation(self) -> None:
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(GatewayRequest(path="/owner/api/config", method="POST"))

    # 10. User attempting to access private deployment endpoints
    def test_10_public_user_denied_private_deployment_endpoints(self) -> None:
        with self.assertRaises(UnauthorizedError):
            self.gateway.handle_request(GatewayRequest(path="/owner/api/deploy", method="POST"))

    # Additional critical controls: MFA, rate limiting, session revocation, CSRF, CORS, exposure scan
    def test_11_owner_auth_mfa_and_session_revocation(self) -> None:
        now = int(time.time())
        token = self._login_owner(now=now)
        res = self.gateway.handle_request(
            GatewayRequest(
                path="/owner/api/config",
                method="POST",
                origin="https://owner-panel.internal",
                token=token,
                csrf_token="csrf_123",
                expected_csrf_token="csrf_123",
            )
        )
        self.assertEqual(res["actor"], "sole_owner")

        # Revoke all sessions and ensure token is rejected immediately
        self.auth.revoke_all_sessions()
        with self.assertRaises(UnauthorizedError):
            self.auth.verify_token(token, now=now + 10)

    def test_12_login_rate_limiting(self) -> None:
        for _ in range(5):
            with self.assertRaises(UnauthorizedError):
                self.auth.authenticate_owner("sole_owner", "wrong_pass_123", "000000", "203.0.113.5")
        with self.assertRaises(RateLimitError):
            self.auth.authenticate_owner("sole_owner", "wrong_pass_123", "000000", "203.0.113.5")

    def test_13_public_output_filter_and_exposure_scanner(self) -> None:
        raw = {"tool": "word-counter", "api_key": "secret123", "internal_ip": "10.0.0.5"}
        filtered = filter_public_output(raw)
        self.assertEqual(filtered, {"tool": "word-counter"})
        self.assertEqual(scan_text_for_exposure(str(filtered)), [])

        with tempfile.TemporaryDirectory() as tmp:
            clean_html = os.path.join(tmp, "index.html")
            with open(clean_html, "w", encoding="utf-8") as f:
                f.write("<html><body><h1>Free Image Tools</h1></body></html>")
            self.assertEqual(scan_public_directory(tmp), [])

            leaked_map = os.path.join(tmp, "app.js.map")
            with open(leaked_map, "w", encoding="utf-8") as f:
                f.write("{}")
            findings = scan_public_directory(tmp)
            self.assertEqual(len(findings), 1)
            self.assertEqual(findings[0].rule, "forbidden_public_artifact")

    def test_14_owner_only_alerts_restricted(self) -> None:
        self.alerts.emit("HIGH", "ADMIN_PROBE", "image-tools", "Blocked /owner/dashboard probe")
        with self.assertRaises(PermissionError):
            self.alerts.list_alerts(is_owner_authorized=False)
        self.assertEqual(len(self.alerts.list_alerts(is_owner_authorized=True)), 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
