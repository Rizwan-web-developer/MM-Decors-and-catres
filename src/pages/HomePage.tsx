import { ArrowDown, ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';
import { BUSINESS_INFO } from '../lib/business.ts';

const HERO_IMAGE = '/src/assets/images/hero_luxury_wedding_stage_1796122908919.jpg';
const CATERING_IMAGE = '/src/assets/images/service_signature_catering_1796122908156.jpg';
const WEDDING_DECOR_IMAGE = '/src/assets/images/service_wedding_decoration_1796122909560.jpg';
const EVENT_DECOR_IMAGE = '/src/assets/images/service_event_decoration_1796122910549.jpg';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Unified Catering & Decor',
    text: 'Culinary presentation and architectural stage styling planned together by one coordinated Karachi team so every table and backdrop feels cohesive.',
  },
  {
    index: '02',
    title: 'Tailored Celebration Menus',
    text: 'Every menu and dining layout is shaped around your guest list, venue format, and family traditions through personal consultation.',
  },
  {
    index: '03',
    title: 'Thoughtful Spatial Styling',
    text: 'Measured lighting, balanced floral proportions, and clean table geometry designed to honour both intimate homes and grand banquet halls.',
  },
  {
    index: '04',
    title: 'Attentive Karachi Hospitality',
    text: 'Based at Haroon Center in Gulshan-e-Iqbal, our team remains directly accessible by phone and WhatsApp from initial inquiry through event day.',
  },
];

export function HomePage() {
  const { data } = useSiteData();
  const services = data?.services ?? [];
  const featuredGallery = (data?.gallery ?? []).filter((g) => g.isFeatured).slice(0, 4);
  const featuredEvents = (data?.events ?? []).filter((e) => e.isFeatured).slice(0, 3);
  const testimonials = data?.testimonials ?? [];

  return (
    <>
      <SeoHead
        title="MM Caterers & Decorators | Catering & Event Decoration in Karachi"
        description="MM Caterers & Decorators in Gulshan-e-Iqbal, Karachi. Contact our team for catering, event decoration and celebration arrangements."
        keywords="MM Caterers & Decorators, Karachi wedding catering, wedding stage decoration Karachi, Gulshan-e-Iqbal event decorators"
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#252222]">
        <div className="absolute inset-0">
          <EditorialImage
            src={HERO_IMAGE}
            alt="Luxury wedding stage and candlelit banquet tables arranged for a celebration"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#191415]/90 via-[#252222]/55 to-[#252222]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-[#D5B88A]">
              Gulshan-e-Iqbal, Karachi · Catering &amp; Event Styling
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-medium leading-[1.06] tracking-tight text-[#F7F1E8]">
              Where Every Celebration Becomes Extraordinary.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#F7F1E8]/85 max-w-2xl">
              From beautifully prepared catering to thoughtfully designed event spaces, MM Caterers
              &amp; Decorators brings your celebrations to life with attention to every detail.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/request-quote"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold tracking-wide hover:bg-[#F7F1E8] transition-colors"
              >
                <span>Plan Your Event</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-[#F7F1E8]/45 text-[#F7F1E8] text-sm font-medium tracking-wide hover:border-[#D5B88A] hover:text-[#D5B88A] transition-colors"
              >
                Explore Our Work
              </Link>
              <WhatsAppCta label="WhatsApp Consultation" variant="light" />
            </div>
          </motion.div>

          <div className="mt-12 pt-6 border-t border-[#F7F1E8]/15 flex items-center justify-between text-xs text-[#F7F1E8]/70">
            <span>Office #5, Haroon Center, Gulshan-e-Iqbal</span>
            <a
              href="#brand-introduction"
              className="inline-flex items-center gap-2 hover:text-[#D5B88A] transition-colors"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section id="brand-introduction" className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              MM Caterers &amp; Decorators
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#252222]">
              Hospitality Rooted in Presentation, Taste, and Care.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#252222]/80">
              Every family milestone and formal gathering carries its own rhythm. Located in
              Gulshan-e-Iqbal, Karachi, MM Caterers &amp; Decorators brings together culinary
              preparation and bespoke venue decoration under one roof—ensuring your dining tables,
              bridal stage, lighting, and guest flow belong to one harmonious vision.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#571D2B] border-b border-[#571D2B] pb-1 hover:text-[#742B3D] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#252222]/80 hover:text-[#571D2B] tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#571D2B]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <EditorialImage
                  src={WEDDING_DECOR_IMAGE}
                  alt="Bridal stage floral backdrop with champagne drapery"
                  className="aspect-[3/4] w-full rounded-xl"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <EditorialImage
                  src={CATERING_IMAGE}
                  alt="Refined wedding buffet setup with hammered brass chafing vessels"
                  className="aspect-square w-full rounded-xl"
                />
                <div className="p-5 rounded-xl bg-[#EAE0D4] border border-[#252222]/10">
                  <p className="font-serif text-xl text-[#571D2B]">Curated for Karachi</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#252222]/75">
                    Weddings, receptions, mehndi nights, family milestones, and corporate dinners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="py-20 sm:py-28 bg-[#EAE0D4]/65 border-y border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Capabilities
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252222]">
                Crafted Services for Every Gathering
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#571D2B] border-b border-[#571D2B] pb-1 self-start md:self-auto hover:text-[#742B3D] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#252222]/12 border-t border-b border-[#252222]/12">
            {services.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
              >
                <div className="lg:col-span-1 font-serif text-2xl text-[#742B3D] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <div className="lg:col-span-4">
                  <Link to={`/services/${service.slug}`} className="group block">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#252222] group-hover:text-[#571D2B] transition-colors">
                      {service.title}
                    </h3>
                  </Link>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#252222]/75">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#571D2B] hover:text-[#742B3D] transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE CATERING EXPERIENCE */}
      <section className="py-20 sm:py-28 bg-[#571D2B] text-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              src={CATERING_IMAGE}
              alt="Signature wedding catering buffet setup with brass vessels"
              className="aspect-[4/3] w-full rounded-xl border border-[#D5B88A]/30"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D5B88A]">
              Signature Catering Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F7F1E8]">
              Hospitality Remembered Long After the Last Course.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#F7F1E8]/85">
              Our catering setups combine disciplined kitchen preparation with refined table and
              buffet presentation. Whether arranging a grand reception dinner or a focused family
              gathering, every menu is discussed and customized directly with you.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-[#D5B88A]">
              <li>· Wedding &amp; Walima Catering</li>
              <li>· Custom Consultation Menus</li>
              <li>· Refined Buffet Presentation</li>
              <li>· Attentive Service Coordination</li>
            </ul>
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/services/catering"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors"
              >
                <span>Explore Catering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppCta label="Discuss Menu Options" variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. EVENT DECORATION SHOWCASE */}
      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Event &amp; Stage Decoration
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#252222]">
              Spaces Styled with Proportion, Light, and Floral Craft.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#252222]/80">
              From intimate bridal stages and Nikah canopies to full banquet hall dining lines, our
              decorations are composed to elevate photography, guide guest comfort, and honor the
              tone of your celebration.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/services/wedding-decoration"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-sm font-medium hover:bg-[#742B3D] transition-colors"
              >
                <span>Wedding Decoration</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services/event-decoration"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#252222]/25 text-[#252222] text-sm font-medium hover:border-[#571D2B] hover:text-[#571D2B] transition-colors"
              >
                <span>Event Decoration</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              <EditorialImage
                src={EVENT_DECOR_IMAGE}
                alt="Imperial dining table decorated with wine red and ivory florals and candles"
                className="aspect-[4/3] sm:aspect-auto sm:h-full rounded-xl"
              />
              <EditorialImage
                src={WEDDING_DECOR_IMAGE}
                alt="Sculpted bridal stage with soft silk drapery and warm candelabra lighting"
                className="aspect-[3/4] rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED GALLERY */}
      <section className="py-20 sm:py-24 bg-[#EAE0D4]/60 border-t border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Visual Archive
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222] mt-2">
                Illustrative Style &amp; Setting Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#571D2B] border-b border-[#571D2B] pb-1 self-start sm:self-auto"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group block rounded-xl bg-[#F7F1E8] border border-[#252222]/10 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <EditorialImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] font-medium tracking-wider uppercase text-[#742B3D]">
                    {item.category}
                    {item.isIllustrative ? ' · Illustrative' : ''}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-[#252222] group-hover:text-[#571D2B] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE MM */}
      <section className="py-20 sm:py-28 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Why Choose MM
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252222]">
              Composed Execution Without Guesswork.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-[#571D2B]/35 space-y-3"
              >
                <span className="font-serif text-2xl text-[#742B3D] tabular-nums block">
                  {item.index}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#252222]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#252222]/75">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED EVENTS */}
      {featuredEvents.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#EAE0D4]/55 border-t border-[#252222]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                  Event Concepts &amp; Showcases
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222] mt-2">
                  Curated Celebration Directions
                </h2>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#571D2B] border-b border-[#571D2B] pb-1 self-start sm:self-auto"
              >
                <span>View All Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {featuredEvents.map((ev) => (
                <Link
                  key={ev.id}
                  to={`/events/${ev.slug}`}
                  className="group rounded-xl bg-[#F7F1E8] border border-[#252222]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <EditorialImage
                      src={ev.coverImage}
                      alt={ev.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-[#742B3D] font-medium">
                        {ev.category}
                        {ev.isIllustrative ? ' · Illustrative Concept' : ''}
                      </p>
                      <h3 className="font-serif text-2xl font-medium text-[#252222] group-hover:text-[#571D2B] transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#252222]/75 line-clamp-3">
                        {ev.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#571D2B]">
                      <span>View Showcase</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. CUSTOMER TESTIMONIALS (HONEST GOOGLE LISTING + VERIFIED REVIEWS) */}
      <section className="py-20 sm:py-24 bg-[#F7F1E8] border-t border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Client Trust
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222]">
                Recognized on Google in Karachi
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#252222]/75">
                MM Caterers &amp; Decorators maintains a publicly listed{' '}
                <strong className="font-semibold text-[#252222]">
                  {BUSINESS_INFO.googleRating} rating from {BUSINESS_INFO.googleReviewCount} Google
                  reviews
                </strong>
                . Read verified client feedback or view our Google Business profile directly.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/testimonials"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#571D2B] border-b border-[#571D2B] pb-1"
                >
                  <span>Visit Testimonials Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {testimonials.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {testimonials.slice(0, 2).map((rev) => (
                    <article
                      key={rev.id}
                      className="p-7 rounded-xl bg-[#FAF6F0] border border-[#252222]/12 space-y-4"
                    >
                      <div className="flex items-center gap-1 text-[#571D2B]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-[#252222]/85">
                        &ldquo;{rev.review}&rdquo;
                      </p>
                      <div className="pt-2 border-t border-[#252222]/10 text-xs text-[#252222]/70">
                        <span className="font-semibold text-[#252222]">{rev.customerName}</span>
                        <span> · </span>
                        <span>{rev.eventLabel}</span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="p-8 sm:p-10 rounded-xl bg-[#FAF6F0] border border-[#252222]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[#571D2B]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <p className="font-serif text-3xl text-[#252222] tabular-nums">
                      5.0 / 5.0 Google Business Rating
                    </p>
                    <p className="text-sm text-[#252222]/70 tabular-nums">
                      Based on 7 public Google reviews for MM Caterers &amp; Decorators, Karachi.
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#571D2B] text-xs font-semibold tracking-wide text-[#571D2B] hover:bg-[#571D2B] hover:text-[#F7F1E8] whitespace-nowrap transition-colors"
                  >
                    View on Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. REQUEST A QUOTE CTA */}
      <section className="py-20 sm:py-24 bg-[#252222] text-[#F7F1E8]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D5B88A]">
            Begin Planning
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F7F1E8]">
            Let&rsquo;s Create Something Memorable.
          </h2>
          <p className="text-sm sm:text-base text-[#F7F1E8]/80 max-w-2xl mx-auto leading-relaxed">
            Share your upcoming celebration date, guest estimate, and preferred services. Our team
            in Gulshan-e-Iqbal will respond promptly to arrange a tailored consultation.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppCta label="Message on WhatsApp" variant="light" />
          </div>
        </div>
      </section>

      {/* 11. CONTACT INFORMATION */}
      <section className="py-16 sm:py-20 bg-[#EAE0D4]/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Office Location
            </p>
            <p className="font-serif text-2xl text-[#252222]">Gulshan-e-Iqbal, Karachi</p>
            <p className="text-sm text-[#252222]/80 leading-relaxed flex items-start gap-2 pt-1">
              <MapPin className="w-4 h-4 text-[#571D2B] shrink-0 mt-1" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Direct Telephone &amp; WhatsApp
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-serif text-2xl text-[#252222] hover:text-[#571D2B] tabular-nums block transition-colors"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <p className="text-sm text-[#252222]/75">
              Call directly or reach us via WhatsApp for availability and consultation appointments.
            </p>
          </div>

          <div className="md:text-right flex flex-col md:items-end justify-center gap-3">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold tracking-wide hover:bg-[#742B3D] transition-colors"
            >
              Get Directions on Google Maps
            </a>
            <Link
              to="/contact"
              className="text-xs font-semibold text-[#571D2B] border-b border-[#571D2B] pb-0.5"
            >
              Full Contact Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
