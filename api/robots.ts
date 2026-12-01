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

export default function handler(req: VercelRequest, res: VercelResponse) {
  const baseUrl = getBaseUrl(req);
  const content = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send(content);
}
