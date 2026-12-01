import { createEventInquiry } from '../src/server/postgres.ts';
import { validateInquiryPayload } from '../src/server/validations.ts';
import type { VercelRequest, VercelResponse } from '../src/server/vercelTypes.ts';

async function parseRequestBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body);
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let body: unknown;
  try {
    body = await parseRequestBody(req);
  } catch {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }

  const validated = validateInquiryPayload(body);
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
    console.error('Vercel /api/inquiries failed:', err);
    res.status(500).json({ error: 'Unable to save your inquiry right now. Please try again.' });
  }
}
