"""
Nexus Sentinel — Centralized Safe Error Handling & Redacted Owner Logging.
Public clients receive only generic safe messages + error_id.
Detailed diagnostics are redacted of secrets/PII and stored with retention limits.
"""

from __future__ import annotations

import re
import traceback
import uuid
from collections import deque
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any, Deque, Dict, Optional

REDACTED = "[REDACTED]"

SENSITIVE_KEY_PATTERN = re.compile(
    r"(password|passwd|secret|token|cookie|authorization|api[_-]?key|private[_-]?key|dsn|session|auth)",
    re.IGNORECASE,
)

PII_VALUE_PATTERNS = (
    re.compile(r"Bearer\s+[A-Za-z0-9\-._~+/]+=*", re.IGNORECASE),
    re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"),
)


def redact_sensitive(value: Any) -> Any:
    """Recursively redact sensitive keys and PII patterns from log context."""
    if isinstance(value, dict):
        sanitized: Dict[str, Any] = {}
        for k, v in value.items():
            if SENSITIVE_KEY_PATTERN.search(str(k)):
                sanitized[k] = REDACTED
            else:
                sanitized[k] = redact_sensitive(v)
        return sanitized
    if isinstance(value, list):
        return [redact_sensitive(item) for item in value]
    if isinstance(value, str):
        result = value
        for pattern in PII_VALUE_PATTERNS:
            result = pattern.sub(REDACTED, result)
        return result
    return value


@dataclass
class OwnerErrorLogEntry:
    error_id: str
    timestamp: str
    website_id: str
    severity: str
    sanitized_context: Dict[str, Any]
    diagnostic_detail: str


@dataclass
class SafeErrorHandler:
    """Handles exceptions without leaking internal details to public users."""

    max_log_entries: int = 1000
    _owner_logs: Deque[OwnerErrorLogEntry] = field(default_factory=deque)

    def handle_exception(
        self,
        exc: Exception,
        website_id: str,
        severity: str = "ERROR",
        request_context: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, str]:
        """Record redacted diagnostics for the owner and return a safe public payload."""
        error_id = f"err_{uuid.uuid4().hex[:12]}"
        timestamp = datetime.now(timezone.utc).isoformat()
        sanitized_ctx = redact_sensitive(request_context or {})
        raw_trace = "".join(traceback.format_exception(type(exc), exc, exc.__traceback__))
        safe_trace = redact_sensitive(raw_trace)

        entry = OwnerErrorLogEntry(
            error_id=error_id,
            timestamp=timestamp,
            website_id=website_id,
            severity=severity.upper(),
            sanitized_context=sanitized_ctx,
            diagnostic_detail=safe_trace,
        )

        if len(self._owner_logs) >= self.max_log_entries:
            self._owner_logs.popleft()
        self._owner_logs.append(entry)

        return {
            "error_id": error_id,
            "message": "An unexpected error occurred. Please try again later.",
        }

    def get_owner_logs(self, is_owner_authorized: bool) -> list[OwnerErrorLogEntry]:
        """Return diagnostic logs only when caller is verified as owner."""
        if not is_owner_authorized:
            raise PermissionError("Owner authorization required to access diagnostic logs.")
        return list(self._owner_logs)
