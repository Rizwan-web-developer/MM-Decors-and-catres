import crypto from 'crypto';
import { Pool, type PoolConfig } from 'pg';
import type { ValidatedInquiryInput } from './validations.ts';
import { normalizePhone } from './validations.ts';
import { readDb, updateDb } from './store.ts';
import type {
  BusinessHistoryFields,
  EventShowcaseItem,
  GalleryCategory,
  GalleryImageItem,
  ServiceFAQ,
  ServiceItem,
  SiteDataSnapshot,
  TestimonialItem,
} from '../types.ts';

declare global {
  var _mmPgPool: Pool | undefined;
  var _mmPgInitPromise: Promise<void> | undefined;
}

function getConfiguredDatabaseUrl(): string | null {
  const raw = process.env.DATABASE_URL?.trim();
  if (!raw || raw === 'YOUR_POSTGRESQL_CONNECTION_STRING' || !/^postgres(ql)?:\/\//i.test(raw)) {
    return null;
  }
  return raw;
}

/**
 * Safely parses a postgresql:// connection URI even if the password contains
 * unencoded characters such as `#` or `$` before the final `@host:port/db`.
 */
function buildPoolConfig(rawUrl: string): PoolConfig {
  const match = /^postgres(?:ql)?:\/\/([^:]+):([\s\S]+)@([^:/?#]+)(?::(\d+))?\/([^?]+)(?:\?(.*))?$/i.exec(
    rawUrl
  );

  if (match) {
    const [, userRaw, passwordRaw, host, portStr, databaseRaw, queryStr] = match;
    const decodeSafe = (val: string) => {
      try {
        return decodeURIComponent(val);
      } catch {
        return val;
      }
    };
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    const requiresSsl =
      !isLocal ||
      host.includes('supabase.co') ||
      (queryStr ? /sslmode=require/i.test(queryStr) : false);

    return {
      host,
      port: portStr ? Number(portStr) : 5432,
      user: decodeSafe(userRaw),
      password: decodeSafe(passwordRaw),
      database: decodeSafe(databaseRaw),
      ssl: requiresSsl ? { rejectUnauthorized: false } : undefined,
      max: 10,
      connectionTimeoutMillis: 15000,
    };
  }

  const isLocal = rawUrl.includes('localhost') || rawUrl.includes('127.0.0.1');
  return {
    connectionString: rawUrl,
    ssl: !isLocal ? { rejectUnauthorized: false } : undefined,
    max: 10,
    connectionTimeoutMillis: 15000,
  };
}

function getPool(): Pool | null {
  const url = getConfiguredDatabaseUrl();
  if (!url) return null;

  if (!global._mmPgPool) {
    global._mmPgPool = new Pool(buildPoolConfig(url));
    global._mmPgPool.on('error', (err) => {
      console.error('Unexpected PostgreSQL idle client error:', err);
    });
  }
  return global._mmPgPool;
}

async function ensureSchemaAndSeed(pool: Pool): Promise<void> {
  if (!global._mmPgInitPromise) {
    global._mmPgInitPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS event_inquiries (
          id TEXT PRIMARY KEY,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT,
          event_type TEXT NOT NULL,
          event_date TEXT,
          guest_count INTEGER,
          event_location TEXT NOT NULL,
          required_services JSONB NOT NULL DEFAULT '[]'::jsonb,
          estimated_budget TEXT,
          additional_requirements TEXT,
          status TEXT NOT NULL DEFAULT 'NEW',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE INDEX IF NOT EXISTS idx_event_inquiries_phone_type
          ON event_inquiries (phone, event_type, created_at DESC);

        CREATE TABLE IF NOT EXISTS services (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          slug TEXT NOT NULL UNIQUE,
          short_description TEXT NOT NULL,
          full_description TEXT NOT NULL,
          cover_image TEXT NOT NULL,
          highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
          options JSONB NOT NULL DEFAULT '[]'::jsonb,
          faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS gallery_images (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          image_url TEXT NOT NULL,
          category TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          is_featured BOOLEAN NOT NULL DEFAULT FALSE,
          is_illustrative BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS events (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          slug TEXT NOT NULL UNIQUE,
          category TEXT NOT NULL,
          description TEXT NOT NULL,
          cover_image TEXT NOT NULL,
          gallery_images JSONB NOT NULL DEFAULT '[]'::jsonb,
          event_date TEXT,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          is_featured BOOLEAN NOT NULL DEFAULT FALSE,
          is_illustrative BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS testimonials (
          id TEXT PRIMARY KEY,
          customer_name TEXT NOT NULL,
          event_label TEXT NOT NULL,
          review TEXT NOT NULL,
          rating INTEGER NOT NULL DEFAULT 5,
          review_date TEXT NOT NULL,
          is_published BOOLEAN NOT NULL DEFAULT TRUE,
          is_verified_google BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS business_history (
          id TEXT PRIMARY KEY,
          founding_year TEXT NOT NULL DEFAULT '',
          owner_name TEXT NOT NULL DEFAULT '',
          years_experience TEXT NOT NULL DEFAULT '',
          team_size TEXT NOT NULL DEFAULT '',
          completed_events_count TEXT NOT NULL DEFAULT '',
          about_story_override TEXT NOT NULL DEFAULT ''
        );
      `);

      const seed = await readDb();

      const svcCountRes = await pool.query<{ count: string }>('SELECT COUNT(*) AS count FROM services');
      if (Number(svcCountRes.rows[0]?.count ?? 0) === 0) {
        for (const s of seed.services) {
          await pool.query(
            `INSERT INTO services (
              id, title, slug, short_description, full_description, cover_image,
              highlights, options, faqs, is_published, created_at, updated_at
            ) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9::jsonb,$10,$11,$12)
            ON CONFLICT (id) DO NOTHING`,
            [
              s.id,
              s.title,
              s.slug,
              s.shortDescription,
              s.fullDescription,
              s.coverImage,
              JSON.stringify(s.highlights),
              JSON.stringify(s.options),
              JSON.stringify(s.faqs),
              s.isPublished,
              s.createdAt,
              s.updatedAt,
            ]
          );
        }
      }

      const galCountRes = await pool.query<{ count: string }>('SELECT COUNT(*) AS count FROM gallery_images');
      if (Number(galCountRes.rows[0]?.count ?? 0) === 0) {
        for (const g of seed.gallery) {
          await pool.query(
            `INSERT INTO gallery_images (
              id, title, image_url, category, description, is_featured, is_illustrative, created_at
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
            ON CONFLICT (id) DO NOTHING`,
            [
              g.id,
              g.title,
              g.imageUrl,
              g.category,
              g.description,
              g.isFeatured,
              g.isIllustrative,
              g.createdAt,
            ]
          );
        }
      }

      const evtCountRes = await pool.query<{ count: string }>('SELECT COUNT(*) AS count FROM events');
      if (Number(evtCountRes.rows[0]?.count ?? 0) === 0) {
        for (const ev of seed.events) {
          await pool.query(
            `INSERT INTO events (
              id, title, slug, category, description, cover_image, gallery_images,
              event_date, is_published, is_featured, is_illustrative, created_at, updated_at
            ) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9,$10,$11,$12,$13)
            ON CONFLICT (id) DO NOTHING`,
            [
              ev.id,
              ev.title,
              ev.slug,
              ev.category,
              ev.description,
              ev.coverImage,
              JSON.stringify(ev.galleryImages),
              ev.eventDate,
              ev.isPublished,
              ev.isFeatured,
              ev.isIllustrative,
              ev.createdAt,
              ev.updatedAt,
            ]
          );
        }
      }

      await pool.query(
        `INSERT INTO business_history (
          id, founding_year, owner_name, years_experience, team_size, completed_events_count, about_story_override
        ) VALUES ('default', $1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO NOTHING`,
        [
          seed.history.foundingYear,
          seed.history.ownerName,
          seed.history.yearsExperience,
          seed.history.teamSize,
          seed.history.completedEventsCount,
          seed.history.aboutStoryOverride,
        ]
      );
    })().catch((err) => {
      global._mmPgInitPromise = undefined;
      throw err;
    });
  }
  await global._mmPgInitPromise;
}

export async function getPublicSiteData(): Promise<SiteDataSnapshot> {
  const pool = getPool();
  if (!pool) {
    const db = await readDb();
    return {
      services: db.services.filter((s) => s.isPublished),
      gallery: db.gallery,
      events: db.events.filter((e) => e.isPublished),
      testimonials: db.testimonials.filter((t) => t.isPublished),
      history: db.history,
    };
  }

  await ensureSchemaAndSeed(pool);

  const [servicesRes, galleryRes, eventsRes, testimonialsRes, historyRes] = await Promise.all([
    pool.query('SELECT * FROM services WHERE is_published = TRUE ORDER BY created_at ASC'),
    pool.query('SELECT * FROM gallery_images ORDER BY created_at DESC'),
    pool.query('SELECT * FROM events WHERE is_published = TRUE ORDER BY created_at DESC'),
    pool.query('SELECT * FROM testimonials WHERE is_published = TRUE ORDER BY created_at DESC'),
    pool.query("SELECT * FROM business_history WHERE id = 'default' LIMIT 1"),
  ]);

  const services: ServiceItem[] = servicesRes.rows.map((r) => ({
    id: r.id as string,
    title: r.title as string,
    slug: r.slug as string,
    shortDescription: r.short_description as string,
    fullDescription: r.full_description as string,
    coverImage: r.cover_image as string,
    highlights: (r.highlights as string[]) || [],
    options: (r.options as string[]) || [],
    faqs: (r.faqs as ServiceFAQ[]) || [],
    isPublished: Boolean(r.is_published),
    createdAt: new Date(r.created_at as string).toISOString(),
    updatedAt: new Date(r.updated_at as string).toISOString(),
  }));

  const gallery: GalleryImageItem[] = galleryRes.rows.map((r) => ({
    id: r.id as string,
    title: r.title as string,
    imageUrl: r.image_url as string,
    category: r.category as GalleryCategory,
    description: (r.description as string) || '',
    isFeatured: Boolean(r.is_featured),
    isIllustrative: Boolean(r.is_illustrative),
    createdAt: new Date(r.created_at as string).toISOString(),
  }));

  const events: EventShowcaseItem[] = eventsRes.rows.map((r) => ({
    id: r.id as string,
    title: r.title as string,
    slug: r.slug as string,
    category: r.category as string,
    description: r.description as string,
    coverImage: r.cover_image as string,
    galleryImages: (r.gallery_images as string[]) || [],
    eventDate: (r.event_date as string | null) ?? null,
    isPublished: Boolean(r.is_published),
    isFeatured: Boolean(r.is_featured),
    isIllustrative: Boolean(r.is_illustrative),
    createdAt: new Date(r.created_at as string).toISOString(),
    updatedAt: new Date(r.updated_at as string).toISOString(),
  }));

  const testimonials: TestimonialItem[] = testimonialsRes.rows.map((r) => ({
    id: r.id as string,
    customerName: r.customer_name as string,
    eventLabel: r.event_label as string,
    review: r.review as string,
    rating: Number(r.rating ?? 5),
    reviewDate: r.review_date as string,
    isPublished: Boolean(r.is_published),
    isVerifiedGoogle: Boolean(r.is_verified_google),
    createdAt: new Date(r.created_at as string).toISOString(),
  }));

  const hRow = historyRes.rows[0];
  const history: BusinessHistoryFields = {
    foundingYear: (hRow?.founding_year as string) || '',
    ownerName: (hRow?.owner_name as string) || '',
    yearsExperience: (hRow?.years_experience as string) || '',
    teamSize: (hRow?.team_size as string) || '',
    completedEventsCount: (hRow?.completed_events_count as string) || '',
    aboutStoryOverride: (hRow?.about_story_override as string) || '',
  };

  return { services, gallery, events, testimonials, history };
}

export async function getPublishedEventBySlug(slug: string): Promise<EventShowcaseItem | null> {
  const pool = getPool();
  if (!pool) {
    const db = await readDb();
    return db.events.find((e) => e.slug === slug && e.isPublished) ?? null;
  }

  await ensureSchemaAndSeed(pool);
  const res = await pool.query(
    'SELECT * FROM events WHERE slug = $1 AND is_published = TRUE LIMIT 1',
    [slug]
  );
  const r = res.rows[0];
  if (!r) return null;

  return {
    id: r.id as string,
    title: r.title as string,
    slug: r.slug as string,
    category: r.category as string,
    description: r.description as string,
    coverImage: r.cover_image as string,
    galleryImages: (r.gallery_images as string[]) || [],
    eventDate: (r.event_date as string | null) ?? null,
    isPublished: Boolean(r.is_published),
    isFeatured: Boolean(r.is_featured),
    isIllustrative: Boolean(r.is_illustrative),
    createdAt: new Date(r.created_at as string).toISOString(),
    updatedAt: new Date(r.updated_at as string).toISOString(),
  };
}

export async function createEventInquiry(
  data: ValidatedInquiryInput
): Promise<{ duplicate: true } | { duplicate: false; id: string }> {
  const pool = getPool();
  const normalizedIncoming = normalizePhone(data.phone);

  if (!pool) {
    return updateDb((db) => {
      const now = Date.now();
      const recentDuplicate = db.inquiries.find((existing) => {
        const samePhone = normalizePhone(existing.phone) === normalizedIncoming;
        const sameType = existing.eventType === data.eventType;
        const ageMs = now - new Date(existing.createdAt).getTime();
        return samePhone && sameType && ageMs < 60_000;
      });
      if (recentDuplicate) return { duplicate: true as const };

      const ts = new Date().toISOString();
      const id = `inq-${crypto.randomUUID()}`;
      db.inquiries.unshift({
        id,
        ...data,
        status: 'NEW',
        createdAt: ts,
        updatedAt: ts,
      });
      return { duplicate: false as const, id };
    });
  }

  await ensureSchemaAndSeed(pool);

  const dupRes = await pool.query<{ id: string }>(
    `SELECT id FROM event_inquiries
     WHERE regexp_replace(phone, '[^0-9+]', '', 'g') = $1
       AND event_type = $2
       AND created_at > NOW() - INTERVAL '60 seconds'
     LIMIT 1`,
    [normalizedIncoming, data.eventType]
  );

  if (dupRes.rows.length > 0) {
    return { duplicate: true };
  }

  const id = `inq-${crypto.randomUUID()}`;
  await pool.query(
    `INSERT INTO event_inquiries (
      id, full_name, phone, email, event_type, event_date, guest_count,
      event_location, required_services, estimated_budget, additional_requirements, status
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10,$11,'NEW')`,
    [
      id,
      data.fullName,
      data.phone,
      data.email,
      data.eventType,
      data.eventDate,
      data.guestCount,
      data.eventLocation,
      JSON.stringify(data.requiredServices),
      data.estimatedBudget,
      data.additionalRequirements,
    ]
  );

  return { duplicate: false, id };
}
