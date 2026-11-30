# System Architecture — Free Tools Network

## 1. Multi-Website Independence Model

Unlike a monolithic "all-in-one" tool portal, each of the 8 websites under `websites/` is an **independent deployable application**:

- **Own `package.json` & `vite.config.ts`**: Can be installed, developed, tested, and built in isolation.
- **Own Brand Identity**: Distinct color accent palette, logo mark, domain/subdomain, and copy while sharing accessibility and quality standards.
- **Own SEO Footprint**: Dedicated `sitemap.xml`, `robots.txt`, canonical domain, and Google Search Console property.
- **Shared Packages (`shared/`)**: Consumed cleanly as local workspace packages or prebuilt modules so each site remains self-contained after `npm install && npm run build`.

## 2. Browser-First Processing & Security

- **Zero Unnecessary Uploads**: Image compression, PDF merging/splitting, QR generation/scanning, text diffs, unit conversions, and color calculations execute entirely in the user's browser.
- **Input Validation**: All file inputs validate MIME types, file extensions, and safe size thresholds before processing to prevent browser tab crashes on oversized files.
- **XSS Prevention**: User-entered text and diff outputs are rendered safely via React's escaped DOM bindings without `dangerouslySetInnerHTML`.
- **No Exposed Secrets**: Public websites require no API keys. The Master Control Panel isolates any OAuth/API tokens behind environment variables and server/worker boundaries.

## 3. Master Control Panel Separation

`master-control-panel/` is a completely separate application from the 8 public websites:
- Maintains a structured **Website Registry** (JSON/config-driven so new sites can be registered without modifying existing websites).
- Monitors site health/availability, sitemap status, broken links, and connected GA4 / Google Search Console metrics.
- Enforces authenticated access using environment-configured credentials (no hardcoded passwords).
