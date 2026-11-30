"""
Nexus Sentinel — Owner-Only Security & Operational Alert Dispatcher.
Alerts are never exposed in public HTTP responses.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Callable, Dict, List, Optional


@dataclass
class SecurityAlert:
    alert_id: str
    timestamp: str
    severity: str
    event_type: str
    website_id: str
    summary: str
    metadata: Dict[str, str] = field(default_factory=dict)


class OwnerAlertChannel:
    """Dispatches security alerts exclusively to private owner-configured channels."""

    def __init__(self, owner_sink: Optional[Callable[[SecurityAlert], None]] = None) -> None:
        self._owner_sink = owner_sink
        self._alerts: List[SecurityAlert] = []
        self._counter = 0

    def emit(
        self,
        severity: str,
        event_type: str,
        website_id: str,
        summary: str,
        metadata: Optional[Dict[str, str]] = None,
    ) -> SecurityAlert:
        self._counter += 1
        alert = SecurityAlert(
            alert_id=f"alt_{self._counter:06d}",
            timestamp=datetime.now(timezone.utc).isoformat(),
            severity=severity.upper(),
            event_type=event_type,
            website_id=website_id,
            summary=summary,
            metadata=metadata or {},
        )
        self._alerts.append(alert)
        if self._owner_sink is not None:
            self._owner_sink(alert)
        return alert

    def list_alerts(self, is_owner_authorized: bool) -> List[SecurityAlert]:
        if not is_owner_authorized:
            raise PermissionError("Owner authorization required to view security alerts.")
        return list(self._alerts)
