import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';

const SLUG_TO_GALLERY_CATEGORY: Record<string, string> = {
  catering: 'Catering',
  'wedding-decoration': 'Wedding Decoration',
  'event-decoration': 'Event Decoration',
  'private-events': 'Private Events',
  'corporate-events': 'Corporate Events',
};

const SLUG_TO_QUOTE_PRESELECT: Record<string, string> = {
  catering: 'Catering',
  'wedding-decoration': 'Wedding Decoration',
  'event-decoration': 'Event Decoration',
  'private-events': 'Complete Event Arrangement',
  'corporate-events': 'Complete Event Arrangement',
};

export function ServiceDetailPage({ forcedSlug }: { forcedSlug?: string }) {
  const params = useParams();
  const slug = forcedSlug || params.slug || '';
  const { data, loading } = useSiteData();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = data?.services.find((s) => s.slug === slug);

  if (loading && !service) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="h-96 rounded-xl bg-[#EAE0D4] animate-pulse" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-28 text-center space-y-6">
        <SeoHead
          title="Service Not Found | MM Caterers & Decorators"
          description="The requested service page could not be found."
          noIndex
        />
        <h1 className="font-serif text-4xl text-[#252222]">Service Not Found</h1>
        <p className="text-sm text-[#252222]/75">
          Explore our available catering and decoration services below.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>
    );
  }

  const galleryCategory = SLUG_TO_GALLERY_CATEGORY[service.slug];
  const relatedImages = (data?.gallery ?? []).filter(
    (img) => !galleryCategory || img.category === galleryCategory
  );
  const preselect = SLUG_TO_QUOTE_PRESELECT[service.slug];

  const faqSchema =
    service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : undefined;

  return (
    <>
      <SeoHead
        title={`${service.title} in Karachi | MM Caterers & Decorators`}
        description={service.shortDescription}
        canonicalPath={`/services/${service.slug}`}
        structuredData={faqSchema}
      />

      {/* Hero Header */}
      <section className="relative bg-[#252222] text-[#F7F1E8] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[520px]">
          <div className="lg:col-span-6 px-5 sm:px-10 lg:px-14 py-16 sm:py-24 flex flex-col justify-center space-y-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#D5B88A] hover:text-[#F7F1E8] transition-colors self-start"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Services</span>
            </Link>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]">
              {service.title}
            </h1>
            <p className="text-base leading-relaxed text-[#F7F1E8]/85 max-w-xl">
              {service.shortDescription}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to={preselect ? `/request-quote?service=${encodeURIComponent(preselect)}` : '/request-quote'}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppCta
                label="Discuss on WhatsApp"
                message={`Hello MM Caterers & Decorators! I am inquiring about your ${service.title} in Karachi.`}
                variant="light"
              />
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[340px]">
            <EditorialImage
              src={service.coverImage}
              alt={service.title}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Detailed Description & Available Options */}
      <section className="py-20 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Overview &amp; Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222]">
              Tailored Arrangements for Your Celebration
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#252222]/80">
              {service.fullDescription}
            </p>
            <p className="text-xs text-[#252222]/60 pt-2">
              Note: Specific menus, floral density, and service inclusions are customized during
              your direct consultation based on guest count, venue, and preferences.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#EAE0D4]/75 border border-[#252222]/12 p-7 sm:p-8 space-y-6">
            <h3 className="font-serif text-2xl font-medium text-[#252222]">
              Suggested Service Focus Areas
            </h3>
            <ul className="space-y-3 text-sm text-[#252222]/85">
              {(service.options.length > 0 ? service.options : service.highlights).map((opt) => (
                <li key={opt} className="pb-3 border-b border-[#252222]/10 last:border-b-0 last:pb-0">
                  {opt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Relevant Visual Gallery */}
      {relatedImages.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#EAE0D4]/55 border-t border-[#252222]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                  Visual Inspiration
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#252222] mt-1">
                  {service.title} Gallery
                </h2>
              </div>
              <Link
                to="/gallery"
                className="text-xs font-semibold uppercase tracking-wider text-[#571D2B] border-b border-[#571D2B] pb-0.5 self-start sm:self-auto"
              >
                Explore Full Gallery
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedImages.map((img) => (
                <div key={img.id} className="rounded-xl bg-[#F7F1E8] border border-[#252222]/10 overflow-hidden">
                  <EditorialImage
                    src={img.imageUrl}
                    alt={img.title}
                    className="aspect-[4/3] w-full"
                  />
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-[#742B3D]">
                      {img.isIllustrative ? 'Illustrative Showcase' : img.category}
                    </p>
                    <p className="font-serif text-lg text-[#252222]">{img.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions */}
      {service.faqs.length > 0 && (
        <section className="py-20 bg-[#F7F1E8] border-t border-[#252222]/10">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Frequently Asked Questions
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222]">
                Planning Details
              </h2>
            </div>

            <div className="divide-y divide-[#252222]/12 border-y border-[#252222]/12">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-medium text-[#252222]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#571D2B] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#252222]/75 pr-8">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Conversion Strip */}
      <section className="py-16 bg-[#571D2B] text-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-medium">
              Book a Consultation for {service.title}
            </h2>
            <p className="text-sm text-[#F7F1E8]/80">
              Share your event date and guest count to receive a personalized proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to={preselect ? `/request-quote?service=${encodeURIComponent(preselect)}` : '/request-quote'}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppCta
              label="WhatsApp Inquiry"
              message={`Hello MM Caterers & Decorators! I would like to discuss ${service.title} for my upcoming event.`}
              variant="light"
            />
          </div>
        </div>
      </section>
    </>
  );
}
