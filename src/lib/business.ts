export const BUSINESS_INFO = {
  name: 'MM Caterers & Decorators',
  shortMark: 'MM',
  category: 'Catering, Event Decoration & Event Management',
  phoneDisplay: '+92 308 2879790',
  phoneHref: 'tel:+923082879790',
  whatsappNumber: '923082879790',
  whatsappBaseUrl: 'https://wa.me/923082879790',
  address: 'Office #5, Haroon Center, Main Abul Hasan Isphahani Road, Block 4, Gulshan-e-Iqbal, Karachi, Pakistan',
  shortAddress: 'Office #5, Haroon Center, Gulshan-e-Iqbal, Karachi',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=MM+Caterers+Decorators+Haroon+Center+Karachi',
  googleRating: '5.0',
  googleReviewCount: 7,
  defaultWhatsAppMessage:
    'Hello MM Caterers & Decorators! I am interested in your catering and event decoration services. I would like to discuss my event requirements.',
} as const;

export const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Reception',
  'Mehndi',
  'Engagement',
  'Birthday',
  'Corporate Event',
  'Private Gathering',
  'Catering',
  'Other',
] as const;

export const SERVICE_SELECTION_OPTIONS = [
  'Catering',
  'Wedding Decoration',
  'Stage Decoration',
  'Event Decoration',
  'Complete Event Arrangement',
  'Other',
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'Catering',
  'Wedding Decoration',
  'Event Decoration',
  'Private Events',
  'Corporate Events',
] as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || BUSINESS_INFO.defaultWhatsAppMessage;
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function isValidSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
