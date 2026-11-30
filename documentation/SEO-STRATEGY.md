# SEO & Google Ranking Strategy

## 1. Technical SEO Requirements (Every Website & Tool Page)

Each tool page must have a dedicated, human-readable, SEO-friendly URL (e.g., `/compress-image`, `/merge-pdf`, `/wifi-qr-generator`) and include:

- **Unique `<title>`** (50–60 chars) and **`<meta name="description">`** (140–160 chars).
- **Canonical URL** (`<link rel="canonical" href="https://<site-domain>/<tool-slug>" />`).
- **Open Graph & Twitter Card metadata** (`og:title`, `og:description`, `og:type`, `og:url`, `twitter:card`).
- **Breadcrumb Navigation** with matching `BreadcrumbList` JSON-LD structured data.
- **Accurate Structured Data** (`WebApplication` / `SoftwareApplication` + `FAQPage` JSON-LD only where FAQs are visibly rendered on the page).
- **XML Sitemap (`sitemap.xml`)** & **`robots.txt`** generated automatically at build time.
- **Google Search Console Verification** support via configurable meta tag (`VITE_GSC_VERIFICATION`).

## 2. Content Quality Standards

To avoid thin or duplicate content penalties:
- Every tool page includes:
  1. Unique, helpful introduction explaining what the tool solves.
  2. Step-by-step **How to Use** instructions.
  3. Practical **Examples** with real numbers/inputs.
  4. **3–5 Relevant FAQs** answering real user questions.
  5. **Related Tools** internal links within the same website.
- Never promise or claim guaranteed Google ranking positions.
