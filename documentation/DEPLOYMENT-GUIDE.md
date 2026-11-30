# Deployment Guide (Zero-Budget Cloudflare Pages + GitHub)

## Hosting Strategy

- **Provider**: Cloudflare Pages (Free Plan — unlimited bandwidth, global CDN, automatic HTTPS, free `*.pages.dev` subdomains).
- **Source Control**: GitHub monorepo (`FreeToolsNetwork/`).
- **Independent Builds**: Each website in `websites/<site-name>` has its own Cloudflare Pages project with:
  - **Root directory**: `websites/<site-name>`
  - **Build command**: `npm install && npm run build`
  - **Build output directory**: `dist`

## Custom Domains (Optional)

- Start with free `*.pages.dev` subdomains (e.g., `ftn-image-tools.pages.dev`).
- When ready, attach custom domains in Cloudflare Pages -> **Custom domains** and update `VITE_SITE_URL` in that project's environment variables.

## Local Preview (Windows PowerShell)

Once Node.js (v20 LTS+) is installed, each site can be run independently:

```powershell
cd websites\<site-name>
npm install
npm run dev
```
