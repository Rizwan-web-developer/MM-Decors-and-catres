import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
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

const HERO_IMG = '/src/assets/images/hero_luxury_wedding_stage_1796122908919.jpg';
const CATERING_IMG = '/src/assets/images/service_signature_catering_1796122908156.jpg';
const WEDDING_IMG = '/src/assets/images/service_wedding_decoration_1796122909560.jpg';
const EVENT_DECOR_IMG = '/src/assets/images/service_event_decoration_1796122910549.jpg';
const PRIVATE_IMG = '/src/assets/images/service_private_mehndi_1796122911256.jpg';
const CORPORATE_IMG = '/src/assets/images/service_corporate_gala_1796122911330.jpg';

function nowIso(): string {
  return new Date().toISOString();
}

function createInitialData(): PersistedDatabase {
  const ts = nowIso();
  return {
    inquiries: [],
    services: [
      {
        id: 'svc-catering',
        title: 'Catering Services',
        slug: 'catering',
        shortDescription:
          'Thoughtfully prepared celebratory menus, refined buffet styling, and attentive hospitality tailored to weddings, family gatherings, and corporate occasions.',
        fullDescription:
          'At MM Caterers & Decorators, hospitality begins at the table. Whether hosting a multi-day wedding celebration, an intimate family dinner, or an executive luncheon in Karachi, our catering service focuses on balanced flavor, warm presentation, and coordinated service flow. Every menu and service setup is planned directly with you during consultation to reflect your guest list, venue format, and preferences.',
        coverImage: CATERING_IMG,
        highlights: [
          'Wedding catering arrangements',
          'Family celebrations and milestone dinners',
          'Private event catering',
          'Refined food presentation and buffet styling',
          'Customized event menus planned per occasion',
        ],
        options: [
          'Buffet & Live Counter Layouts',
          'Seated Plated & Family-Style Service',
          'Chafing & Serveware Styling',
          'Coordinated Hospitality Staff',
        ],
        faqs: [
          {
            question: 'Are menus customized for each celebration?',
            answer:
              'Yes. We do not lock clients into rigid templates. Dish selections, service format, and presentation details are discussed and finalized directly with our team.',
          },
          {
            question: 'Can catering be combined with stage and venue decoration?',
            answer:
              'Yes. Many clients book complete catering and decoration arrangements together so dining presentation and floral styling share a unified look.',
          },
          {
            question: 'How early should we reach out to discuss dates?',
            answer:
              'We recommend contacting us as soon as your event date and venue area in Karachi are decided so our team can confirm availability and prepare a tailored proposal.',
          },
        ],
        isPublished: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'svc-wedding-decoration',
        title: 'Wedding Decoration',
        slug: 'wedding-decoration',
        shortDescription:
          'Architectural bridal stages, floral focal points, and refined reception styling crafted to set an unforgettable atmosphere.',
        fullDescription:
          'From serene Nikah backdrops to grand Barat and Walima receptions, our wedding decoration service pairs sculptural floral work, bespoke fabric draping, and warm ambient lighting. Each bridal stage and reception hall layout is tailored to complement your chosen venue proportions and color palette.',
        coverImage: WEDDING_IMG,
        highlights: [
          'Wedding stage styling',
          'Fresh and sculpted floral arrangements',
          'Reception decoration and walkways',
          'Bridal stage concepts',
          'Cohesive entrance and seating setups',
        ],
        options: [
          'Bespoke Bridal Stage Backdrops',
          'Floral Walkway & Entrance Arches',
          'Reception Table & Candle Styling',
          'Drapery & Chandelier Accents',
        ],
        faqs: [
          {
            question: 'Can we customize the color palette and floral style?',
            answer:
              'Yes. Every stage concept and reception styling plan can be tailored around your preferred color palette, floral density, and venue layout.',
          },
          {
            question: 'Do you coordinate decor installation directly with Karachi venues?',
            answer:
              'Yes. Our team manages setup timelines and on-site styling coordination so everything is ready well before guests arrive.',
          },
        ],
        isPublished: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'svc-event-decoration',
        title: 'Event Decoration',
        slug: 'event-decoration',
        shortDescription:
          'Cohesive venue transformations featuring stage design, atmospheric lighting, and custom table styling for memorable gatherings.',
        fullDescription:
          'Thoughtful event decoration shapes how guests experience a space from the moment they step inside. Our event decoration services encompass stage design, spatial styling, themed layouts, and warm architectural lighting tailored to halls, marquees, lawns, and private residences across Karachi.',
        coverImage: EVENT_DECOR_IMG,
        highlights: [
          'Stage decoration',
          'Full venue styling',
          'Themed event setups',
          'Ambient lighting and decorative arrangements',
        ],
        options: [
          'Custom Stage & Focal Walls',
          'Tableware, Linens & Centerpieces',
          'Ambient & Warm Architectural Lighting',
          'Lawn, Marquee & Hall Transformation',
        ],
        faqs: [
          {
            question: 'Do you decorate both indoor banquet halls and outdoor lawns?',
            answer:
              'Yes. We adapt staging, lighting, and seating layouts to suit indoor halls, marquees, rooftops, and private lawns.',
          },
          {
            question: 'Can we request a custom theme or mood board?',
            answer:
              'Certainly. Share your inspiration or preferred theme via our quote form or WhatsApp, and our team will review options with you.',
          },
        ],
        isPublished: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'svc-private-events',
        title: 'Private Events',
        slug: 'private-events',
        shortDescription:
          'Warm, attentive arrangements for Mehndi nights, engagements, milestone birthdays, and intimate family celebrations.',
        fullDescription:
          'Personal milestones deserve the same care and polish as grand receptions. Whether planning a vibrant Mehndi courtyard gathering, an engagement evening, a milestone birthday, or a close family dinner, MM Caterers & Decorators coordinates decor and catering with seamless hospitality.',
        coverImage: PRIVATE_IMG,
        highlights: [
          'Birthday celebrations',
          'Engagement functions',
          'Mehndi celebrations',
          'Intimate family gatherings',
        ],
        options: [
          'Courtyard & Home Lounge Setups',
          'Mehndi & Dholki Floral Styling',
          'Engagement Backdrop & Seating',
          'Tailored Family Gathering Catering',
        ],
        faqs: [
          {
            question: 'Do you handle smaller home or courtyard gatherings?',
            answer:
              'Yes. We design scaled setups suited for private residences and courtyards as well as larger community halls.',
          },
          {
            question: 'Can we book decor only or catering only for a private event?',
            answer:
              'Yes. You can select catering, decoration, or complete event arrangement depending on what your gathering requires.',
          },
        ],
        isPublished: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'svc-corporate-events',
        title: 'Corporate Events',
        slug: 'corporate-events',
        shortDescription:
          'Composed, punctual setups and formal hospitality for executive dinners, launches, annual gatherings, and business functions.',
        fullDescription:
          'Corporate occasions require punctuality, understated refinement, and reliable execution. Our corporate events team provides structured venue styling, crisp formal dining presentation, and attentive service tailored for corporate gatherings, conferences, and executive dinners in Karachi.',
        coverImage: CORPORATE_IMG,
        highlights: [
          'Corporate gatherings',
          'Formal business functions',
          'Professional event setups',
          'Corporate catering and hospitality service',
        ],
        options: [
          'Formal Gala & Executive Dining',
          'Conference & Seminar Hospitality',
          'Podium & Stage Backdrop Styling',
          'Punctual Team & Buffet Execution',
        ],
        faqs: [
          {
            question: 'Can you accommodate formal corporate schedules and timing?',
            answer:
              'Yes. Punctual setup and coordinated meal service windows are central to our corporate event planning.',
          },
          {
            question: 'How do we request a corporate event proposal?',
            answer:
              'Submit your event date, expected guest count, and venue location on our Request a Quote page or contact us directly on +92 308 2879790.',
          },
        ],
        isPublished: true,
        createdAt: ts,
        updatedAt: ts,
      },
    ],
    gallery: [
      {
        id: 'gal-1',
        title: 'Grand Floral Reception Stage',
        imageUrl: HERO_IMG,
        category: 'Wedding Decoration',
        description:
          'Illustrative showcase: Ivory floral arch with burgundy accents, crystal chandeliers, and candlelit round table dining.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
      {
        id: 'gal-2',
        title: 'Hammered Brass Buffet Presentation',
        imageUrl: CATERING_IMG,
        category: 'Catering',
        description:
          'Illustrative showcase: Marble-top buffet presentation with hammered brass chafing vessels and warm candlelight.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
      {
        id: 'gal-3',
        title: 'Champagne Drape Bridal Stage',
        imageUrl: WEDDING_IMG,
        category: 'Wedding Decoration',
        description:
          'Illustrative showcase: Sculpted floral garlands with champagne silk drapery and warm ambient uplighting.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
      {
        id: 'gal-4',
        title: 'Imperial Banquet Table Styling',
        imageUrl: EVENT_DECOR_IMG,
        category: 'Event Decoration',
        description:
          'Illustrative showcase: Long dining arrangement featuring wine-red and cream floral runners with pillar candles.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
      {
        id: 'gal-5',
        title: 'Evening Courtyard Mehndi Lounge',
        imageUrl: PRIVATE_IMG,
        category: 'Private Events',
        description:
          'Illustrative showcase: Marigold and crimson floral canopy illuminated by brass lanterns for private family celebrations.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
      {
        id: 'gal-6',
        title: 'Executive Charcoal & Gold Gala Setup',
        imageUrl: CORPORATE_IMG,
        category: 'Corporate Events',
        description:
          'Illustrative showcase: Formal corporate dinner setting with charcoal linens, minimalist florals, and warm architectural light.',
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
      },
    ],
    events: [
      {
        id: 'evt-1',
        title: 'Grand Ivory & Burgundy Reception Concept',
        slug: 'grand-ivory-burgundy-reception-concept',
        category: 'Wedding Decoration',
        description:
          'Illustrative Event Concept: An evening reception arrangement pairing a sculptural ivory-and-burgundy floral stage with candlelit round banquet tables and coordinated buffet hospitality.',
        coverImage: HERO_IMG,
        galleryImages: [HERO_IMG, WEDDING_IMG, CATERING_IMG],
        eventDate: null,
        isPublished: true,
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'evt-2',
        title: 'Courtyard Mehndi & Family Celebration Concept',
        slug: 'courtyard-mehndi-family-celebration-concept',
        category: 'Private Events',
        description:
          'Illustrative Event Concept: A warm dusk courtyard arrangement with marigold and deep crimson floral garlands, hanging brass lanterns, and comfortable lounge seating for family gatherings.',
        coverImage: PRIVATE_IMG,
        galleryImages: [PRIVATE_IMG, CATERING_IMG],
        eventDate: null,
        isPublished: true,
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
        updatedAt: ts,
      },
      {
        id: 'evt-3',
        title: 'Executive Corporate Gala Dinner Concept',
        slug: 'executive-corporate-gala-dinner-concept',
        category: 'Corporate Events',
        description:
          'Illustrative Event Concept: Formal business dinner styling featuring tailored charcoal linens, warm ambient perimeter lighting, and structured banquet service.',
        coverImage: CORPORATE_IMG,
        galleryImages: [CORPORATE_IMG, EVENT_DECOR_IMG],
        eventDate: null,
        isPublished: true,
        isFeatured: true,
        isIllustrative: true,
        createdAt: ts,
        updatedAt: ts,
      },
    ],
    testimonials: [],
    history: {
      foundingYear: '',
      ownerName: '',
      yearsExperience: '',
      teamSize: '',
      completedEventsCount: '',
      aboutStoryOverride: '',
    },
    admin: null,
  };
}

let writeChain: Promise<void> = Promise.resolve();
let memoryCache: PersistedDatabase | null = null;

async function ensureStore(): Promise<PersistedDatabase> {
  if (memoryCache) return memoryCache;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as PersistedDatabase;
    memoryCache = parsed;
    return parsed;
  } catch {
    const initial = createInitialData();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
    memoryCache = initial;
    return initial;
  }
}

async function persistStore(data: PersistedDatabase): Promise<void> {
  memoryCache = data;
  writeChain = writeChain.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tempFile = `${DATA_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf8');
    await fs.rename(tempFile, DATA_FILE);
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
