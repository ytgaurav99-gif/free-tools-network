"""
Nexus Sentinel — Public Data Exposure & Build Artifact Scanner.
Detects leaked secrets, internal IPs, local file paths, stack traces, and source maps.
"""

from __future__ import annotations

import os
import re
from dataclasses import dataclass
from typing import Iterable, List, Tuple

LEAK_PATTERNS: Tuple[Tuple[str, re.Pattern[str]], ...] = (
    ("private_key_block", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
    ("aws_access_key", re.compile(r"AKIA[0-9A-Z]{16}")),
    ("generic_secret_assignment", re.compile(r"(?i)(service_role_key|database_url|mcp_session_secret|owner_password_hash)\s*[:=]\s*['\"][^'\"]+['\"]")),
    ("internal_ipv4", re.compile(r"\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b")),
    ("windows_local_path", re.compile(r"[A-Za-z]:\\Users\\[^\\\s]+")),
    ("unix_home_path", re.compile(r"/home/[a-zA-Z0-9._-]+/")),
    ("python_traceback", re.compile(r"Traceback \(most recent call last\):")),
)


@dataclass
class ExposureFinding:
    file_path: str
    rule: str
    snippet: str


def scan_text_for_exposure(text: str, source_name: str = "<response>") -> List[ExposureFinding]:
    findings: List[ExposureFinding] = []
    for rule, pattern in LEAK_PATTERNS:
        match = pattern.search(text)
        if match:
            findings.append(
                ExposureFinding(
                    file_path=source_name,
                    rule=rule,
                    snippet=match.group(0)[:80],
                )
            )
    return findings


def scan_public_directory(root_dir: str, ignore_dirs: Iterable[str] = ("node_modules", ".git")) -> List[ExposureFinding]:
    """Scan a public build/output directory for sensitive files or leaked patterns."""
    findings: List[ExposureFinding] = []
    ignored = set(ignore_dirs)

    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = [d for d in dirnames if d not in ignored]
        for fname in filenames:
            full_path = os.path.join(dirpath, fname)
            lower = fname.lower()
            if lower.endswith(".map") or lower.startswith(".env") or lower.endswith((".sql", ".bak", ".log", ".pem", ".key")):
                findings.append(ExposureFinding(file_path=full_path, rule="forbidden_public_artifact", snippet=fname))
                continue
            if lower.endswith((".html", ".js", ".css", ".json", ".txt", ".xml")):
                try:
                    with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                        content = f.read()
                    findings.extend(scan_text_for_exposure(content, full_path))
                except OSError:
                    continue
    return findings
