import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';
import { BUSINESS_INFO } from '../lib/business.ts';

export function TestimonialsPage() {
  const { data } = useSiteData();
  const testimonials = data?.testimonials ?? [];

  return (
    <>
      <SeoHead
        title="Testimonials & Reviews | MM Caterers & Decorators Karachi"
        description="View verified client feedback and the 5.0 Google Business rating from 7 Google reviews for MM Caterers & Decorators in Gulshan-e-Iqbal, Karachi."
        canonicalPath="/testimonials"
      />

      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Client Feedback
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
              Trusted Across Celebrations in Karachi.
            </h1>
            <p className="text-base leading-relaxed text-[#252222]/80 max-w-2xl">
              We feature verified client feedback alongside our publicly listed Google Business
              profile summary for MM Caterers &amp; Decorators in Karachi.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#571D2B] text-[#F7F1E8] p-8 sm:p-10 space-y-5">
            <div className="flex items-center gap-1.5 text-[#D5B88A]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-medium tabular-nums">
                {BUSINESS_INFO.googleRating} / 5.0
              </p>
              <p className="mt-2 text-sm text-[#F7F1E8]/85 tabular-nums">
                Publicly listed Google Business rating based on {BUSINESS_INFO.googleReviewCount}{' '}
                Google reviews.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D5B88A] text-[#252222] text-xs font-semibold tracking-wide hover:bg-[#F7F1E8] transition-colors"
            >
              <span>View Google Business Listing</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-[#FAF6F0] border border-[#252222]/12 p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[#571D2B]">
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-[#252222]/55 tabular-nums">
                        {item.reviewDate}
                      </span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#252222]/85">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#252222]/10 text-xs">
                    <p className="font-semibold text-[#252222]">{item.customerName}</p>
                    <p className="text-[#742B3D] mt-0.5">
                      {item.eventLabel}
                      {item.isVerifiedGoogle ? ' · Google Review' : ''}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 rounded-xl bg-[#FAF6F0] border border-[#252222]/12 max-w-3xl space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Verified Review Policy
              </p>
              <h2 className="font-serif text-3xl text-[#252222]">
                Read Our Public Reviews Directly on Google
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#252222]/80">
                To uphold complete accuracy, we never publish unverified or fabricated quotes. You
                can inspect our 5.0 rating and 7 public reviews directly on Google Maps, or explore
                newly published client testimonials here as our team adds verified entries.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold hover:bg-[#742B3D] transition-colors"
                >
                  <span>Open Google Reviews</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/request-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#252222]/25 text-xs font-semibold text-[#252222] hover:border-[#571D2B] hover:text-[#571D2B] transition-colors"
                >
                  <span>Plan Your Celebration</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          <div className="pt-10 border-t border-[#252222]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#252222]">
                Planning a Wedding, Mehndi, or Corporate Gathering?
              </h3>
              <p className="text-sm text-[#252222]/75">
                Speak with our office in Gulshan-e-Iqbal to discuss availability and arrangements.
              </p>
            </div>
            <WhatsAppCta label="Chat on WhatsApp" variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
