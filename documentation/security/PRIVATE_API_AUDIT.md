# Private API Audit (`PRIVATE_API_AUDIT.md`)

## 1. Protected Endpoints & Controls
Implemented in [gateway.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/sentinel_core/gateway.py):
- **Owner Routes**: `/owner/dashboard`, `/owner/api/registry`, `/owner/api/config`, `/owner/api/logs`, `/owner/api/deploy`, `/owner/api/db`, `/owner/api/secrets`, `/owner/api/backups`, `/owner/api/incidents`.
- **Controls Enforced**:
  - Server-side signed token verification + default-deny RBAC (`authorize()`).
  - Strict CORS allowlist separation (`allowed_public_origins` vs. `allowed_owner_origins`).
  - CSRF token validation on all state-changing owner methods (`POST`, `PUT`, `PATCH`, `DELETE`).
  - Request payload size limits (`1 MB` public, `5 MB` owner).
  - Audit log entry recorded on every authorized owner API call.

## 2. Verification Status
- Tested in `test_01`, `test_02`, `test_09`, `test_10`, and `test_11` of [test_security_suite.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/tests/test_security_suite.py): anonymous and `public_user` requests to all tested owner endpoints were rejected with `UnauthorizedError` or `ForbiddenError`.
