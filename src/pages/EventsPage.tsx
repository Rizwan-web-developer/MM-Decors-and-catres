import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';

export function EventsPage() {
  const { data, loading } = useSiteData();
  const events = data?.events ?? [];

  return (
    <>
      <SeoHead
        title="Our Events | Event Showcases — MM Caterers & Decorators"
        description="Explore wedding concepts, private celebrations, and corporate event showcases curated by MM Caterers & Decorators in Karachi."
        canonicalPath="/events"
      />

      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
            Event Showcases
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
            Our Events &amp; Celebration Directions
          </h1>
          <p className="text-sm sm:text-base text-[#252222]/75 max-w-2xl leading-relaxed">
            Browse curated celebration setups and event showcases. Illustrative concepts are clearly
            labeled to distinguish visual styling inspiration from documented client events.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {loading && events.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-96 rounded-xl bg-[#EAE0D4] animate-pulse" />
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="p-12 rounded-xl text-center border border-[#252222]/12 bg-[#FAF6F0] space-y-4">
              <h2 className="font-serif text-3xl text-[#252222]">
                Event Showcases Coming Soon
              </h2>
              <p className="text-sm text-[#252222]/75">
                Contact us to view portfolios and discuss concepts tailored to your venue.
              </p>
              <Link
                to="/request-quote"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold"
              >
                Request a Consultation
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((ev) => (
                <article
                  key={ev.id}
                  className="rounded-xl bg-[#FAF6F0] border border-[#252222]/12 flex flex-col overflow-hidden group"
                >
                  <Link to={`/events/${ev.slug}`} className="block aspect-[4/3] overflow-hidden">
                    <EditorialImage
                      src={ev.coverImage}
                      alt={ev.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#742B3D] font-medium">
                        <span>{ev.category}</span>
                        {ev.isIllustrative && <span>· Illustrative Concept</span>}
                        {ev.eventDate && (
                          <span className="inline-flex items-center gap-1 tabular-nums text-[#252222]/60">
                            · <Calendar className="w-3 h-3" /> {ev.eventDate}
                          </span>
                        )}
                      </div>
                      <Link to={`/events/${ev.slug}`}>
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#252222] group-hover:text-[#571D2B] transition-colors">
                          {ev.title}
                        </h2>
                      </Link>
                      <p className="text-sm leading-relaxed text-[#252222]/75">
                        {ev.description}
                      </p>
                    </div>

                    <Link
                      to={`/events/${ev.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#571D2B] hover:text-[#742B3D]"
                    >
                      <span>View Event Showcase</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 pt-10 border-t border-[#252222]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl text-[#252222]">
              Planning a celebration in Karachi? Let&rsquo;s design your layout.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/request-quote"
                className="px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold hover:bg-[#742B3D] transition-colors"
              >
                Plan Your Event
              </Link>
              <WhatsAppCta label="Chat on WhatsApp" variant="outline" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
