import { createInitialSiteData } from '../src/data/defaultSiteData.ts';
import { getPublicSiteData } from '../src/server/postgres.ts';
import type { VercelRequest, VercelResponse } from '../src/server/vercelTypes.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  try {
    const snapshot = await getPublicSiteData();
    res.status(200).json(snapshot);
  } catch (err) {
    console.error('Vercel /api/site-data database fallback triggered:', err);
    res.status(200).json(createInitialSiteData());
  }
}
