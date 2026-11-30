"""
Nexus Sentinel — Database Isolation, Least-Privilege Roles & Tenant Record Guard.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, Set

from .auth import ForbiddenError

PRIVATE_TABLES: Set[str] = {
    "admin_sessions",
    "audit_logs",
    "secrets_vault",
    "incident_reports",
    "backup_manifest",
    "owner_config",
    "deployment_keys",
}

ROLE_ALLOWED_TABLES: Dict[str, Set[str]] = {
    "public_anon": {"public_tool_catalog"},
    "authenticated_user": {"public_tool_catalog", "user_saved_items"},
    "owner_admin": {"public_tool_catalog", "user_saved_items", *PRIVATE_TABLES},
}


@dataclass
class DatabaseAccessGuard:
    """Enforces least-privilege table access and row-level ownership checks."""

    def check_table_access(self, db_role: str, table_name: str, operation: str = "SELECT") -> None:
        allowed = ROLE_ALLOWED_TABLES.get(db_role, set())
        if table_name not in allowed:
            raise ForbiddenError(f"Role '{db_role}' is denied access to '{table_name}'.")
        if db_role == "public_anon" and operation.upper() != "SELECT":
            raise ForbiddenError("Public role is read-only on public catalog.")

    def check_row_ownership(self, actor_id: str, actor_role: str, record_owner_id: str) -> None:
        """Prevent one user from accessing another user's records."""
        if actor_role == "owner":
            return
        if actor_id != record_owner_id:
            raise ForbiddenError("Cross-user record access denied.")
