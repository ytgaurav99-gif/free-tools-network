# Error Handling Policy (`ERROR_HANDLING_POLICY.md`)

## 1. Public vs. Owner Error Responses
Implemented in [error_handler.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/sentinel_core/error_handler.py) and [SafeErrorBoundary.tsx](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/shared/common-components/src/SafeErrorBoundary.tsx):
- **Public Response**: Returns only `{"error_id": "err_...", "message": "An unexpected error occurred. Please try again later."}`. Stack traces, internal IPs, file paths, and exception messages are never returned to public clients.
- **Owner Diagnostic Log**: Records `error_id`, UTC `timestamp`, `website_id`, `severity`, `sanitized_context`, and redacted `diagnostic_detail` with bounded retention (`max_log_entries=1000`).

## 2. Secret & PII Redaction
- `redact_sensitive()` recursively replaces values for keys matching `password`, `secret`, `token`, `cookie`, `authorization`, `api_key`, `private_key`, `dsn`, `session`, and `auth` with `[REDACTED]`.
- Bearer tokens and email addresses in string values/tracebacks are also redacted.

## 3. Verification Status
- Verified in `test_05` and `test_08` of [test_security_suite.py](file:///C:/Users/Admin/.gemini/antigravity/scratch/FreeToolsNetwork/nexus-sentinel/tests/test_security_suite.py): public responses contained zero internal IPs/tracebacks, owner logs redacted `authorization`, `cookie`, and `user_email`, and unauthorized log access raised `PermissionError`.
