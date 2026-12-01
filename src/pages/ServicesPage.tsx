import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';

export function ServicesPage() {
  const { data, loading } = useSiteData();
  const services = data?.services ?? [];

  return (
    <>
      <SeoHead
        title="Services | Catering & Event Decoration — MM Caterers & Decorators"
        description="Explore catering services, wedding stage decoration, venue styling, private event arrangements, and corporate event catering in Karachi by MM Caterers & Decorators."
        canonicalPath="/services"
      />

      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
            Services Overview
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222] max-w-3xl">
            Bespoke Catering, Stage Styling, and Event Management.
          </h1>
          <p className="text-base text-[#252222]/75 max-w-2xl leading-relaxed">
            Below are our core celebration and hospitality categories. Final menus, floral
            specifications, and service inclusions are customized directly with you upon
            consultation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {loading && services.length === 0 ? (
            <div className="space-y-8">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-64 rounded-xl bg-[#EAE0D4] animate-pulse" />
              ))}
            </div>
          ) : (
            services.map((service, idx) => (
              <article
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#252222]/12 last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <Link to={`/services/${service.slug}`} className="block group overflow-hidden rounded-xl">
                    <EditorialImage
                      src={service.coverImage}
                      alt={service.title}
                      className="aspect-[4/3] w-full rounded-xl"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="font-serif text-xl text-[#742B3D] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#252222]">
                    {service.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#252222]/80">
                    {service.shortDescription}
                  </p>

                  {service.highlights.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#252222]/80">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-[#742B3D]" aria-hidden="true">
                            ·
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold tracking-wide hover:bg-[#742B3D] transition-colors"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/request-quote"
                      className="inline-flex items-center px-5 py-3 rounded-lg border border-[#252222]/25 text-xs font-semibold text-[#252222] hover:border-[#571D2B] hover:text-[#571D2B] transition-colors"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="py-16 bg-[#EAE0D4]/70 border-t border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-[#252222]">
              Need a Combined Catering &amp; Decoration Proposal?
            </h2>
            <p className="text-sm text-[#252222]/75">
              Speak directly with our Karachi team to confirm availability and custom arrangements.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <WhatsAppCta
              label="Consult on WhatsApp"
              message="Hello MM Caterers & Decorators! I would like to discuss combined catering and event decoration options."
              variant="dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}
