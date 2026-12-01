import { createInitialSiteData } from '../src/data/defaultSiteData.ts';
import { getPublicSiteData } from '../src/server/postgres.ts';
import type { VercelRequest, VercelResponse } from '../src/server/vercelTypes.ts';

function getBaseUrl(req: VercelRequest): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const host =
    (req.headers['x-forwarded-host'] as string) ||
    (req.headers.host as string) ||
    process.env.VERCEL_URL ||
    'localhost:3000';
  return `${proto}://${host}`.replace(/\/+$/, '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const baseUrl = getBaseUrl(req);
  let siteData = createInitialSiteData();
  try {
    siteData = await getPublicSiteData();
  } catch {
    // Use default sitemap routes if DB is unreachable
  }

  const staticPaths = [
    '/',
    '/about',
    '/services',
    '/services/catering',
    '/services/wedding-decoration',
    '/services/event-decoration',
    '/services/private-events',
    '/services/corporate-events',
    '/gallery',
    '/events',
    '/testimonials',
    '/request-quote',
    '/contact',
  ];

  const urls = [
    ...staticPaths.map((p) => ({
      loc: `${baseUrl}${p}`,
      priority: p === '/' ? '1.0' : p.startsWith('/services') ? '0.9' : '0.8',
    })),
    ...siteData.events.map((ev) => ({
      loc: `${baseUrl}/events/${encodeURIComponent(ev.slug)}`,
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.status(200).send(xml);
}
