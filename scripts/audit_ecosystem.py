"""
Automated SEO, Sitemap, Link Integrity & Public Data Exposure Auditor
for all registered websites in FreeToolsNetwork.
"""

from __future__ import annotations

import json
import os
import re
import sys
import xml.etree.ElementTree as ET

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, os.path.join(ROOT, "nexus-sentinel"))

from sentinel_core import scan_public_directory


def audit_all_websites() -> int:
    registry_path = os.path.join(ROOT, "master-control-panel", "registry.json")
    with open(registry_path, "r", encoding="utf-8") as f:
        registry = json.load(f)

    total_errors = 0
    for site in registry["websites"]:
        site_dir = os.path.join(ROOT, site["folder"])
        site_id = site["id"]
        issues = []

        for req_file in ("package.json", "vite.config.ts", "index.html", "public/robots.txt", "public/sitemap.xml"):
            if not os.path.isfile(os.path.join(site_dir, req_file)):
                issues.append(f"Missing {req_file}")

        vite_cfg = os.path.join(site_dir, "vite.config.ts")
        if os.path.isfile(vite_cfg):
            with open(vite_cfg, "r", encoding="utf-8") as vf:
                if "sourcemap: false" not in vf.read():
                    issues.append("vite.config.ts must enforce sourcemap: false")

        sitemap_path = os.path.join(site_dir, "public", "sitemap.xml")
        if os.path.isfile(sitemap_path):
            try:
                tree = ET.parse(sitemap_path)
                urls = [el.text for el in tree.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
                expected_urls = 1 + site["toolsCount"]
                if len(urls) != expected_urls:
                    issues.append(f"Sitemap URL count {len(urls)} != expected {expected_urls}")
            except ET.ParseError as exc:
                issues.append(f"Invalid sitemap.xml: {exc}")

        exposure = scan_public_directory(site_dir)
        if exposure:
            issues.append(f"Exposure findings: {len(exposure)}")

        status = "PASS" if not issues else f"FAIL ({'; '.join(issues)})"
        print(f"[{site_id}] {status}")
        if issues:
            total_errors += len(issues)

    # Also scan shared/
    shared_exposure = scan_public_directory(os.path.join(ROOT, "shared"))
    print(f"[shared] Exposure findings: {len(shared_exposure)}")
    total_errors += len(shared_exposure)

    return 1 if total_errors > 0 else 0


if __name__ == "__main__":
    raise SystemExit(audit_all_websites())
