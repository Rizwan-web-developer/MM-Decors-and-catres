import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { createInitialSiteData } from '../data/defaultSiteData.ts';
import type {
  BusinessHistoryFields,
  EventInquiry,
  EventShowcaseItem,
  GalleryImageItem,
  ServiceItem,
  TestimonialItem,
} from '../types.ts';

export interface AdminRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface PersistedDatabase {
  inquiries: EventInquiry[];
  services: ServiceItem[];
  gallery: GalleryImageItem[];
  events: EventShowcaseItem[];
  testimonials: TestimonialItem[];
  history: BusinessHistoryFields;
  admin: AdminRecord | null;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'mm-caterers.json');

function createInitialData(): PersistedDatabase {
  const snapshot = createInitialSiteData(new Date().toISOString());
  return {
    inquiries: [],
    services: snapshot.services,
    gallery: snapshot.gallery,
    events: snapshot.events,
    testimonials: snapshot.testimonials,
    history: snapshot.history,
    admin: null,
  };
}

let writeChain: Promise<void> = Promise.resolve();
let memoryCache: PersistedDatabase | null = null;

async function ensureStore(): Promise<PersistedDatabase> {
  if (memoryCache) return memoryCache;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as PersistedDatabase;
    memoryCache = parsed;
    return parsed;
  } catch {
    const initial = createInitialData();
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
    } catch {
      // Read-only filesystem (e.g., Vercel serverless); keep in-memory cache
    }
    memoryCache = initial;
    return initial;
  }
}

async function persistStore(data: PersistedDatabase): Promise<void> {
  memoryCache = data;
  writeChain = writeChain.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tempFile = `${DATA_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
      await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf8');
      await fs.rename(tempFile, DATA_FILE);
    } catch {
      // Ignore write failures on read-only serverless filesystems
    }
  });
  await writeChain;
}

export async function readDb(): Promise<PersistedDatabase> {
  return ensureStore();
}

export async function updateDb<T>(mutator: (db: PersistedDatabase) => Promise<T> | T): Promise<T> {
  const db = await ensureStore();
  const result = await mutator(db);
  await persistStore(db);
  return result;
}
