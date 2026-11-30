import type { SitemapRoute } from './types';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(baseUrl: string, routes: SitemapRoute[]): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const today = new Date().toISOString().split('T')[0];

  const entries = routes
    .map((r) => {
      const path = r.path.startsWith('/') ? r.path : `/${r.path}`;
      const loc = escapeXml(`${cleanBase}${path}`);
      const lastmod = r.lastmod || today;
      const changefreq = r.changefreq || 'weekly';
      const priority = (r.priority ?? (path === '/' ? 1.0 : 0.8)).toFixed(1);

      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>'
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    ''
  ].join('\n');
}

export function generateRobotsTxt(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${cleanBase}/sitemap.xml`, ''].join('\n');
}
