export type InquiryStatus = 'NEW' | 'CONTACTED' | 'CONFIRMED' | 'ARCHIVED';

export type GalleryCategory =
  | 'Catering'
  | 'Wedding Decoration'
  | 'Event Decoration'
  | 'Private Events'
  | 'Corporate Events';

export interface EventInquiry {
  id: string;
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
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  highlights: string[];
  options: string[];
  faqs: ServiceFAQ[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryImageItem {
  id: string;
  title: string;
  imageUrl: string;
  category: GalleryCategory;
  description: string;
  isFeatured: boolean;
  isIllustrative: boolean;
  createdAt: string;
}

export interface EventShowcaseItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  eventDate: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  isIllustrative: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  eventLabel: string;
  review: string;
  rating: number;
  reviewDate: string;
  isPublished: boolean;
  isVerifiedGoogle: boolean;
  createdAt: string;
}

export interface BusinessHistoryFields {
  foundingYear: string;
  ownerName: string;
  yearsExperience: string;
  teamSize: string;
  completedEventsCount: string;
  aboutStoryOverride: string;
}

export interface SiteDataSnapshot {
  services: ServiceItem[];
  gallery: GalleryImageItem[];
  events: EventShowcaseItem[];
  testimonials: TestimonialItem[];
  history: BusinessHistoryFields;
}
