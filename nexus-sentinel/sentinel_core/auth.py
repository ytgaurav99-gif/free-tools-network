"""
Nexus Sentinel — Owner-Only Authentication, MFA, RBAC & Session Management.
Strict default-deny authorization with zero hardcoded credentials.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import secrets
import struct
import time
from dataclasses import dataclass, field
from typing import Dict, Optional, Set, Tuple


class AuthError(Exception):
    """Base authentication/authorization error."""


class RateLimitError(AuthError):
    """Raised when login attempts exceed allowed threshold."""


class UnauthorizedError(AuthError):
    """Raised when authentication is missing or invalid."""


class ForbiddenError(AuthError):
    """Raised when authenticated principal lacks required role/permission."""


ROLE_PERMISSIONS: Dict[str, Set[str]] = {
    "public_user": {"public:read", "public:tool_execute"},
    "owner": {
        "public:read",
        "public:tool_execute",
        "owner:dashboard",
        "owner:config_write",
        "owner:logs_read",
        "owner:deploy",
        "owner:db_admin",
        "owner:secrets_manage",
        "owner:backups",
        "owner:incidents",
    },
}


def hash_password(password: str, salt: Optional[bytes] = None) -> str:
    """Hash a password using PBKDF2-HMAC-SHA256 with a random 16-byte salt."""
    if not password or len(password) < 12:
        raise ValueError("Owner password must be at least 12 characters.")
    actual_salt = salt or os.urandom(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), actual_salt, 200_000)
    return f"pbkdf2_sha256${base64.b64encode(actual_salt).decode()}${base64.b64encode(dk).decode()}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify a password against a stored PBKDF2-HMAC-SHA256 hash in constant time."""
    try:
        algo, salt_b64, dk_b64 = stored_hash.split("$", 2)
        if algo != "pbkdf2_sha256":
            return False
        salt = base64.b64decode(salt_b64)
        expected_dk = base64.b64decode(dk_b64)
        actual_dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 200_000)
        return hmac.compare_digest(actual_dk, expected_dk)
    except Exception:
        return False


def generate_totp(secret_b32: str, for_time: Optional[int] = None, step: int = 30) -> str:
    """Generate a 6-digit RFC 6238 TOTP code from a Base32 secret."""
    timestamp = int(time.time()) if for_time is None else int(for_time)
    counter = timestamp // step
    key = base64.b32decode(secret_b32.upper().replace(" ", ""), casefold=True)
    msg = struct.pack(">Q", counter)
    digest = hmac.new(key, msg, hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    code = (struct.unpack(">I", digest[offset : offset + 4])[0] & 0x7FFFFFFF) % 1_000_000
    return f"{code:06d}"


def verify_totp(secret_b32: str, code: str, for_time: Optional[int] = None, window: int = 1) -> bool:
    """Verify a 6-digit TOTP code within +/- window steps in constant time."""
    if not code or not code.isdigit() or len(code) != 6:
        return False
    now = int(time.time()) if for_time is None else int(for_time)
    for offset in range(-window, window + 1):
        expected = generate_totp(secret_b32, for_time=now + offset * 30)
        if hmac.compare_digest(code, expected):
            return True
    return False


@dataclass
class SessionRecord:
    session_id: str
    subject: str
    role: str
    issued_at: int
    expires_at: int
    revoked: bool = False


@dataclass
class OwnerAuthService:
    """
    Server-side owner-only authentication, MFA, rate limiting,
    short-lived token issuance, session revocation, and password recovery.
    """

    owner_username: str
    owner_password_hash: str
    owner_totp_secret: str
    signing_secret: bytes
    access_token_ttl_seconds: int = 900  # 15 minutes
    max_login_attempts: int = 5
    rate_limit_window_seconds: int = 300
    _sessions: Dict[str, SessionRecord] = field(default_factory=dict)
    _failed_attempts: Dict[str, list] = field(default_factory=dict)
    _used_totp_codes: Set[Tuple[str, int]] = field(default_factory=set)
    _recovery_tokens: Dict[str, Tuple[str, int]] = field(default_factory=dict)

    def _check_rate_limit(self, client_ip: str) -> None:
        now = int(time.time())
        cutoff = now - self.rate_limit_window_seconds
        attempts = [t for t in self._failed_attempts.get(client_ip, []) if t > cutoff]
        self._failed_attempts[client_ip] = attempts
        if len(attempts) >= self.max_login_attempts:
            raise RateLimitError("Too many authentication attempts. Try again later.")

    def _record_failure(self, client_ip: str) -> None:
        now = int(time.time())
        self._failed_attempts.setdefault(client_ip, []).append(now)

    def authenticate_owner(
        self,
        username: str,
        password: str,
        totp_code: str,
        client_ip: str,
        now: Optional[int] = None,
    ) -> str:
        """Authenticate owner with password + TOTP MFA and return a short-lived signed token."""
        self._check_rate_limit(client_ip)
        ts = int(time.time()) if now is None else int(now)

        user_ok = hmac.compare_digest(username, self.owner_username)
        pass_ok = verify_password(password, self.owner_password_hash)
        totp_ok = verify_totp(self.owner_totp_secret, totp_code, for_time=ts)

        step_bucket = ts // 30
        replay = (totp_code, step_bucket) in self._used_totp_codes

        if not (user_ok and pass_ok and totp_ok) or replay:
            self._record_failure(client_ip)
            raise UnauthorizedError("Invalid credentials.")

        self._used_totp_codes.add((totp_code, step_bucket))
        self._failed_attempts.pop(client_ip, None)

        session_id = secrets.token_urlsafe(24)
        exp = ts + self.access_token_ttl_seconds
        self._sessions[session_id] = SessionRecord(
            session_id=session_id,
            subject=self.owner_username,
            role="owner",
            issued_at=ts,
            expires_at=exp,
        )
        return self._sign_token(session_id, self.owner_username, "owner", exp)

    def _sign_token(self, session_id: str, subject: str, role: str, exp: int) -> str:
        payload = json.dumps(
            {"sid": session_id, "sub": subject, "role": role, "exp": exp},
            separators=(",", ":"),
        ).encode("utf-8")
        payload_b64 = base64.urlsafe_b64encode(payload).decode("ascii").rstrip("=")
        sig = hmac.new(self.signing_secret, payload_b64.encode("ascii"), hashlib.sha256).digest()
        sig_b64 = base64.urlsafe_b64encode(sig).decode("ascii").rstrip("=")
        return f"{payload_b64}.{sig_b64}"

    def verify_token(self, token: Optional[str], now: Optional[int] = None) -> SessionRecord:
        """Verify token signature, expiration, and server-side revocation state."""
        if not token or "." not in token:
            raise UnauthorizedError("Authentication required.")
        try:
            payload_b64, sig_b64 = token.split(".", 1)
            expected_sig = hmac.new(
                self.signing_secret, payload_b64.encode("ascii"), hashlib.sha256
            ).digest()
            expected_b64 = base64.urlsafe_b64encode(expected_sig).decode("ascii").rstrip("=")
            if not hmac.compare_digest(sig_b64, expected_b64):
                raise UnauthorizedError("Invalid token.")
            padded = payload_b64 + "=" * (-len(payload_b64) % 4)
            data = json.loads(base64.urlsafe_b64decode(padded).decode("utf-8"))
        except UnauthorizedError:
            raise
        except Exception:
            raise UnauthorizedError("Invalid token.")

        session = self._sessions.get(data.get("sid", ""))
        ts = int(time.time()) if now is None else int(now)
        if not session or session.revoked or ts >= session.expires_at:
            raise UnauthorizedError("Session expired or revoked.")
        return session

    def authorize(self, token: Optional[str], required_permission: str, now: Optional[int] = None) -> SessionRecord:
        """Default-deny authorization check for a protected permission."""
        session = self.verify_token(token, now=now)
        perms = ROLE_PERMISSIONS.get(session.role, set())
        if required_permission not in perms:
            raise ForbiddenError("Access denied.")
        return session

    def revoke_session(self, session_id: str) -> bool:
        session = self._sessions.get(session_id)
        if not session:
            return False
        session.revoked = True
        return True

    def revoke_all_sessions(self) -> int:
        count = 0
        for session in self._sessions.values():
            if not session.revoked:
                session.revoked = True
                count += 1
        return count

    def create_recovery_token(self, username: str, ttl_seconds: int = 600) -> Optional[str]:
        """Generate a single-use recovery token (to be sent ONLY via private owner channel)."""
        if not hmac.compare_digest(username, self.owner_username):
            return None
        raw_token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(raw_token.encode("utf-8")).hexdigest()
        self._recovery_tokens[token_hash] = (username, int(time.time()) + ttl_seconds)
        return raw_token

    def complete_password_recovery(self, raw_token: str, new_password: str) -> bool:
        """Verify single-use recovery token, update password hash, and revoke all active sessions."""
        token_hash = hashlib.sha256(raw_token.encode("utf-8")).hexdigest()
        record = self._recovery_tokens.pop(token_hash, None)
        if not record:
            return False
        _, expires_at = record
        if int(time.time()) > expires_at:
            return False
        self.owner_password_hash = hash_password(new_password)
        self.revoke_all_sessions()
        return True
