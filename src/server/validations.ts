import { EVENT_TYPE_OPTIONS, SERVICE_SELECTION_OPTIONS, isValidSafeUrl } from '../lib/business.ts';

export interface ValidatedInquiryInput {
  fullName: string;
  phone: string;
  email: string | null;
  eventType: string;
  eventDate: string | null;
  guestCount: number | null;
  eventLocation: string;
  requiredServices: string[];
  estimatedBudget: string | null;
  additionalRequirements: string | null;
}

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s()-]/g, '').trim();
}

export function isValidPhoneNumber(raw: string): boolean {
  const normalized = normalizePhone(raw);
  // Accepts Pakistani local/international formats & general international E.164 (7 to 16 digits)
  return /^\+?[0-9]{7,16}$/.test(normalized);
}

export function validateInquiryPayload(body: unknown): {
  ok: true;
  data: ValidatedInquiryInput;
} | {
  ok: false;
  error: string;
} {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid inquiry payload.' };
  }
  const input = body as Record<string, unknown>;

  const fullName = typeof input.fullName === 'string' ? input.fullName.trim() : '';
  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: 'Please enter your full name (2–120 characters).' };
  }

  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
  if (!isValidPhoneNumber(phone)) {
    return {
      ok: false,
      error: 'Please enter a valid phone number (e.g., +92 308 2879790 or 0308 2879790).',
    };
  }

  const rawEmail = typeof input.email === 'string' ? input.email.trim() : '';
  if (rawEmail) {
    if (rawEmail.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
      return { ok: false, error: 'Please provide a valid email address or leave it blank.' };
    }
  }

  const eventType = typeof input.eventType === 'string' ? input.eventType.trim() : '';
  if (!eventType || !(EVENT_TYPE_OPTIONS as readonly string[]).includes(eventType)) {
    return { ok: false, error: 'Please select a valid event type.' };
  }

  const eventLocation =
    typeof input.eventLocation === 'string' ? input.eventLocation.trim() : '';
  if (eventLocation.length < 2 || eventLocation.length > 200) {
    return { ok: false, error: 'Please enter the event location or area in Karachi.' };
  }

  const rawDate = typeof input.eventDate === 'string' ? input.eventDate.trim() : '';
  let eventDate: string | null = null;
  if (rawDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      return { ok: false, error: 'Event date must be in YYYY-MM-DD format.' };
    }
    eventDate = rawDate;
  }

  let guestCount: number | null = null;
  if (input.guestCount !== undefined && input.guestCount !== null && input.guestCount !== '') {
    const num = Number(input.guestCount);
    if (!Number.isFinite(num) || num < 1 || num > 100000) {
      return { ok: false, error: 'Number of guests must be between 1 and 100,000.' };
    }
    guestCount = Math.round(num);
  }

  const rawServices = Array.isArray(input.requiredServices) ? input.requiredServices : [];
  const requiredServices = rawServices
    .filter((s): s is string => typeof s === 'string')
    .map((s) => s.trim())
    .filter((s) => (SERVICE_SELECTION_OPTIONS as readonly string[]).includes(s));

  if (requiredServices.length === 0) {
    return { ok: false, error: 'Please select at least one required service.' };
  }

  const estimatedBudget =
    typeof input.estimatedBudget === 'string' && input.estimatedBudget.trim()
      ? input.estimatedBudget.trim().slice(0, 100)
      : null;

  const additionalRequirements =
    typeof input.additionalRequirements === 'string' && input.additionalRequirements.trim()
      ? input.additionalRequirements.trim().slice(0, 2000)
      : null;

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email: rawEmail || null,
      eventType,
      eventDate,
      guestCount,
      eventLocation,
      requiredServices,
      estimatedBudget,
      additionalRequirements,
    },
  };
}

export function sanitizeImageUrl(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!isValidSafeUrl(trimmed)) return null;
  return trimmed;
}
