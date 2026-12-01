import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';
import { GALLERY_CATEGORIES } from '../lib/business.ts';

export function GalleryPage() {
  const { data, loading } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allImages = data?.gallery ?? [];
  const filteredImages =
    selectedCategory === 'All'
      ? allImages
      : allImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, showPrev, showNext]);

  const activeImage = lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title="Gallery | MM Caterers & Decorators Karachi"
        description="Browse catering presentation, wedding stage decoration, venue styling, private mehndi setups, and corporate event imagery from MM Caterers & Decorators."
        canonicalPath="/gallery"
      />

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              Visual Archive
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
              Catering &amp; Decor Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#252222]/75 leading-relaxed">
              Explore styling directions across catering, bridal stages, banquet halls, private
              gatherings, and corporate setups. Items labeled as Illustrative Showcase represent
              curated visual references.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#571D2B] text-[#F7F1E8]'
                      : 'bg-[#EAE0D4] text-[#252222] hover:bg-[#D5B88A]/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {loading && allImages.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-72 rounded-xl bg-[#EAE0D4] animate-pulse" />
              ))}
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="py-16 rounded-xl text-center border border-[#252222]/10 bg-[#FAF6F0] space-y-3">
              <p className="font-serif text-2xl text-[#252222]">
                No images in {selectedCategory} yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="px-5 py-2.5 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-medium cursor-pointer"
              >
                Show All Categories
              </button>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredImages.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid rounded-xl bg-[#FAF6F0] border border-[#252222]/12 overflow-hidden group"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    className="w-full text-left block cursor-pointer focus-visible:outline-2"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <div className="overflow-hidden">
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.title}
                        className={idx % 3 === 1 ? 'aspect-[3/4] w-full' : 'aspect-[4/3] w-full'}
                        imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-4 sm:p-5 space-y-1.5">
                      <div className="text-[11px] font-medium tracking-wider uppercase text-[#742B3D]">
                        <span>{item.category}</span>
                        {item.isIllustrative && <span> · Illustrative Showcase</span>}
                      </div>
                      <h2 className="font-serif text-xl font-medium text-[#252222] group-hover:text-[#571D2B] transition-colors">
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="text-xs leading-relaxed text-[#252222]/70">
                          {item.description}
                        </p>
                      )}
                    </figcaption>
                  </button>
                </motion.figure>
              ))}
            </div>
          )}

          <div className="mt-16 pt-10 border-t border-[#252222]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl text-[#252222]">
                Have a Specific Stage or Table Concept in Mind?
              </h2>
              <p className="text-sm text-[#252222]/75">
                Share your inspiration directly with our consultation team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/request-quote"
                className="px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold hover:bg-[#742B3D] transition-colors"
              >
                Request a Quote
              </Link>
              <WhatsAppCta label="Share Ideas on WhatsApp" variant="outline" />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#181314]/95 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            onClick={closeLightbox}
          >
            <div
              className="relative max-w-5xl w-full rounded-xl bg-[#252222] border border-[#D5B88A]/25 p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-[#252222]/90 text-[#F7F1E8] hover:text-[#D5B88A] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] rounded-lg bg-black overflow-hidden">
                <EditorialImage
                  src={activeImage.imageUrl}
                  alt={activeImage.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-contain"
                />

                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#252222]/85 text-[#F7F1E8] hover:bg-[#571D2B] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#252222]/85 text-[#F7F1E8] hover:bg-[#571D2B] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[#F7F1E8]">
                <div>
                  <p className="text-xs text-[#D5B88A]">
                    {activeImage.category}
                    {activeImage.isIllustrative ? ' · Illustrative Showcase' : ''}
                  </p>
                  <h3 className="font-serif text-2xl font-medium">{activeImage.title}</h3>
                  {activeImage.description && (
                    <p className="text-xs text-[#F7F1E8]/75 mt-1">{activeImage.description}</p>
                  )}
                </div>
                <span className="text-xs text-[#D5B88A] tabular-nums shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredImages.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
