import { createInitialSiteData } from '../../src/data/defaultSiteData.ts';
import { getPublishedEventBySlug } from '../../src/server/postgres.ts';
import type { VercelRequest, VercelResponse } from '../../src/server/vercelTypes.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const rawSlug = req.query?.slug;
  const slug = Array.isArray(rawSlug) ? rawSlug[0] || '' : rawSlug || '';
  if (!slug) {
    res.status(400).json({ error: 'Missing event slug.' });
    return;
  }

  try {
    const event = await getPublishedEventBySlug(slug);
    if (!event) {
      res.status(404).json({ error: 'Event showcase not found.' });
      return;
    }
    res.status(200).json(event);
  } catch (err) {
    console.error('Vercel /api/events/[slug] fallback triggered:', err);
    const fallback = createInitialSiteData().events.find((e) => e.slug === slug && e.isPublished);
    if (!fallback) {
      res.status(404).json({ error: 'Event showcase not found.' });
      return;
    }
    res.status(200).json(fallback);
  }
}
