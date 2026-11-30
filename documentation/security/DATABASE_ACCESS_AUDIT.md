# Database Access Audit (`DATABASE_ACCESS_AUDIT.md`)

## 1. Current Database Footprint
- Public utility websites in `FreeToolsNetwork` are designed for browser-side processing with **no database required** for basic tools.
- For any optional persistence or Master Control Panel storage, isolation rules are defined in [db_isolation.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/sentinel_core/db_isolation.py) and [rls_isolation.sql](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/sql/rls_isolation.sql).

## 2. Isolation & Least-Privilege Controls
- Separate database roles: `ftn_public_anon` (read-only on `public.public_tool_catalog`), `authenticated_user`, and `ftn_owner_admin` (isolated `private_ops` schema).
- Private tables (`admin_sessions`, `audit_logs`, `secrets_vault`, `incident_reports`, `backup_manifest`, `owner_config`, `deployment_keys`) are denied to `public_anon` and `authenticated_user`.
- Row-Level Security (`user_owns_row`) restricts `user_saved_items` to `user_id = current_setting('app.current_user_id', true)`.

## 3. Verification & Remaining Work
- Verified in `test_03` and `test_04` of [test_security_suite.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/tests/test_security_suite.py).
- **Unresolved Item**: No live PostgreSQL/Supabase instance is provisioned yet; `rls_isolation.sql` must be applied and integration-tested against the target database if/when persistence is enabled.
