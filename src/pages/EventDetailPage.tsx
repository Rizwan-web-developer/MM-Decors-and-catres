import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';
import type { EventShowcaseItem } from '../types.ts';

export function EventDetailPage() {
  const { slug } = useParams();
  const { data } = useSiteData();
  const cached = data?.events.find((e) => e.slug === slug);
  const [event, setEvent] = useState<EventShowcaseItem | null>(cached ?? null);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    if (cached) {
      setEvent(cached);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    fetch(`/api/events/${encodeURIComponent(slug || '')}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as EventShowcaseItem;
      })
      .then((loaded) => {
        if (active) {
          setEvent(loaded);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, cached]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24">
        <div className="h-96 rounded-xl bg-[#EAE0D4] animate-pulse" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-28 text-center space-y-6">
        <SeoHead
          title="Event Not Found | MM Caterers & Decorators"
          description="The requested event showcase could not be found."
          noIndex
        />
        <h1 className="font-serif text-4xl text-[#252222]">Event Showcase Not Found</h1>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Our Events</span>
        </Link>
      </div>
    );
  }

  const photos =
    event.galleryImages.length > 0 ? event.galleryImages : [event.coverImage];

  return (
    <>
      <SeoHead
        title={`${event.title} | MM Caterers & Decorators`}
        description={event.description}
        canonicalPath={`/events/${event.slug}`}
      />

      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#571D2B] hover:text-[#742B3D]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Our Events</span>
          </Link>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#742B3D]">
              <span>{event.category}</span>
              {event.isIllustrative && <span>· Illustrative Event Concept</span>}
              {event.eventDate && (
                <span className="inline-flex items-center gap-1 tabular-nums text-[#252222]/65">
                  · <Calendar className="w-3.5 h-3.5" /> {event.eventDate}
                </span>
              )}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
              {event.title}
            </h1>
            <p className="text-base leading-relaxed text-[#252222]/80">{event.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {photos.map((photo, idx) => (
              <div
                key={`${photo}-${idx}`}
                className={`${idx === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'} rounded-xl overflow-hidden`}
              >
                <EditorialImage
                  src={photo}
                  alt={`${event.title} photograph ${idx + 1}`}
                  className="w-full h-full rounded-xl"
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#252222]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-serif text-3xl text-[#252222]">
                Inspired by This Celebration Direction?
              </h2>
              <p className="text-sm text-[#252222]/75">
                Request a custom arrangement tailored to your venue and guest list in Karachi.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-sm font-semibold hover:bg-[#742B3D] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppCta
                label="Inquire on WhatsApp"
                message={`Hello MM Caterers & Decorators! I would like to inquire about an arrangement similar to "${event.title}".`}
                variant="outline"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
