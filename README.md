# Free Tools Network — Multi-Website Ecosystem

A zero-budget, browser-first ecosystem of **8 independent free utility websites** managed through a **separate Master Control Panel**, built with **React, TypeScript, Vite, and Tailwind CSS**, designed for **Cloudflare Pages** free hosting.

## Project Structure

```text
FreeToolsNetwork/
├── master-control-panel/       # Independent admin & monitoring app
├── websites/
│   ├── image-tools/            # Independent image processing site (9 tools)
│   ├── pdf-tools/              # Independent PDF utility site (8 tools)
│   ├── qr-tools/               # Independent QR & barcode site (8 tools)
│   ├── text-tools/             # Independent text & diff utility site (9 tools)
│   ├── calculator-tools/       # Independent finance/health/math calculators (9 tools)
│   ├── date-time-tools/        # Independent date, timezone & timestamp tools (6 tools)
│   ├── unit-converter/         # Independent unit conversion site (7 tools)
│   └── color-tools/            # Independent color, palette & contrast site (7 tools)
├── shared/
│   ├── design-system/          # Shared tokens, theme provider (dark/light), Tailwind preset
│   ├── seo-utilities/          # Meta tags, canonical, OG/Twitter, JSON-LD, sitemap helpers
│   └── common-components/      # Accessible UI primitives, Header, Footer, Breadcrumbs, FAQ
├── documentation/              # Architecture, SEO, deployment & analytics setup guides
├── deployment/                 # Cloudflare Pages & build/deploy configs
└── scripts/                    # Automation scripts (scaffold, build, test, sitemap, SEO audit)
```

## Core Principles

1. **True Site Independence**: Every website in `websites/` is a standalone Vite + React + TypeScript project with its own `package.json`, branding, domain/subdomain config, `robots.txt`, `sitemap.xml`, and deployment pipeline.
2. **Browser-Side Processing**: Tools run locally in the browser (Canvas, Web APIs, `pdf-lib`, `qrcode`, etc.) with zero server-side file uploads for private user data.
3. **Zero-Budget Infrastructure**: No paid APIs, no paid databases, and no subscription services required. Hosted on Cloudflare Pages (free tier) with GitHub source control.
4. **Honest Telemetry & Auth**: The Master Control Panel never fabricates analytics or Search Console metrics. Unconnected integrations clearly display "Not Connected" until configured via OAuth/API credentials.

## Development Roadmap

- **Phase 1**: Main directory structure and foundational documentation *(Current)*
- **Phase 2**: Shared design system, SEO utilities, and common components
- **Phase 3**: Build all 8 independent websites (63 dedicated tool pages total)
- **Phase 4**: Independent unit, edge-case, and UI testing for each website
- **Phase 5**: Master Control Panel with secure authentication
- **Phase 6**: Website registry, Google Analytics 4, and Google Search Console API integration
- **Phase 7**: Automated SEO, broken-link, and performance audits
- **Phase 8**: Cloudflare Pages deployment configurations and automation scripts
