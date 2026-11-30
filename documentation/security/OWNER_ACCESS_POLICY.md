# Owner Access Policy (`OWNER_ACCESS_POLICY.md`)

## 1. Environment Separation
- **Public User Environment**: Serves only public utility pages and read-only public metadata (`public_user` role).
- **Private Owner Environment**: Master Control Panel, Nexus Sentinel dashboard, logs, backups, deployment controls, and config (`owner` role only).
- **Internal Infrastructure Environment**: Secrets, database administration, and internal service bindings—never exposed to public routes.

## 2. Authentication & Authorization Controls
Implemented in [auth.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/sentinel_core/auth.py):
- **Default-Deny RBAC**: Every protected route and permission requires explicit `owner` role membership.
- **Password Hashing**: PBKDF2-HMAC-SHA256 (`200,000` iterations) with per-user 16-byte random salt and constant-time `hmac.compare_digest`.
- **MFA (TOTP RFC 6238)**: 6-digit time-based one-time password required on every owner login, with replay protection.
- **Short-Lived Tokens & Revocation**: 15-minute signed HMAC-SHA256 access tokens backed by a server-side session store supporting immediate `revoke_session()` and `revoke_all_sessions()`.
- **Login Rate Limiting**: Sliding-window limit (`5` failed attempts per `300s` per client IP) raising `RateLimitError`.
- **Password Recovery**: Single-use hashed recovery tokens that revoke all active sessions upon completion.

## 3. Verification Status
- Verified via `test_01`, `test_02`, `test_09`, `test_10`, `test_11`, and `test_12` in [test_security_suite.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/tests/test_security_suite.py) (all passed).
- **Unresolved Operational Item**: Owner credentials (`MCP_ADMIN_USERNAME`, `MCP_ADMIN_PASSWORD_HASH`, TOTP secret, `MCP_SESSION_SECRET`) must be provisioned via environment variables before deploying the Master Control Panel.
