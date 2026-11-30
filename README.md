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

## Live Websites (Cloudflare Pages)

| Website | Brand | Tools | Live URL |
|---|---|---|---|
| `websites/image-tools` | PixelCraft Free | 9 | https://ftn-image-tools.pages.dev |
| `websites/pdf-tools` | DocuSwift Free | 8 | https://ftn-pdf-tools.pages.dev |
| `websites/qr-tools` | ScanCraft Free | 8 | https://ftn-qr-tools.pages.dev |
| `websites/text-tools` | LexiKit Free | 9 | https://ftn-text-tools.pages.dev |
| `websites/calculator-tools` | FinCalc Free | 9 | https://ftn-calculator-tools.pages.dev |
| `websites/date-time-tools` | ChronoDesk Free | 6 | https://ftn-date-time-tools.pages.dev |
| `websites/unit-converter` | MetricFlow Free | 7 | https://ftn-unit-converter.pages.dev |
| `websites/color-tools` | ChromaLab Free | 7 | https://ftn-color-tools.pages.dev |

## Development Roadmap

- **Phase 1**: Main directory structure and foundational documentation *(Current)*
- **Phase 2**: Shared design system, SEO utilities, and common components
- **Phase 3**: Build all 8 independent websites (63 dedicated tool pages total)
- **Phase 4**: Independent unit, edge-case, and UI testing for each website
- **Phase 5**: Master Control Panel with secure authentication
- **Phase 6**: Website registry, Google Analytics 4, and Google Search Console API integration
- **Phase 7**: Automated SEO, broken-link, and performance audits
- **Phase 8**: Cloudflare Pages deployment configurations and automation scripts
