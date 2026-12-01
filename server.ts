import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  createEventInquiry,
  getPublicSiteData,
  getPublishedEventBySlug,
} from './src/server/postgres.ts';
import { validateInquiryPayload } from './src/server/validations.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`.replace(/\/+$/, '');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '1mb' }));

  // SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const content = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(content);
  });

  // SEO: dynamic XML sitemap
  app.get('/sitemap.xml', async (req, res) => {
    const baseUrl = getBaseUrl(req);
    try {
      const siteData = await getPublicSiteData();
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
      res.type('application/xml').send(xml);
    } catch (err) {
      console.error('Failed to generate sitemap:', err);
      res.status(500).type('text/plain').send('Unable to generate sitemap.');
    }
  });

  // Public site snapshot from PostgreSQL
  app.get('/api/site-data', async (_req, res) => {
    try {
      const snapshot = await getPublicSiteData();
      res.json(snapshot);
    } catch (err) {
      console.error('Failed to load site data:', err);
      res.status(500).json({ error: 'Unable to load website content.' });
    }
  });

  // Individual event showcase detail
  app.get('/api/events/:slug', async (req, res) => {
    try {
      const event = await getPublishedEventBySlug(req.params.slug || '');
      if (!event) {
        res.status(404).json({ error: 'Event showcase not found.' });
        return;
      }
      res.json(event);
    } catch (err) {
      console.error('Failed to load event showcase:', err);
      res.status(500).json({ error: 'Unable to load event details.' });
    }
  });

  // Public quote inquiry submission -> persisted in PostgreSQL
  app.post('/api/inquiries', async (req, res) => {
    const validated = validateInquiryPayload(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    try {
      const result = await createEventInquiry(validated.data);
      if (result.duplicate) {
        res.status(409).json({
          error:
            'Your inquiry for this event type was just submitted. Our team has received it and will reach out shortly.',
        });
        return;
      }

      res.status(201).json({
        id: result.id,
        message:
          'Thank you for contacting MM Caterers & Decorators. Your inquiry has been received. Our team will contact you shortly.',
      });
    } catch (err) {
      console.error('Failed to save inquiry:', err);
      res.status(500).json({ error: 'Unable to save your inquiry right now. Please try again.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MM Caterers & Decorators server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
