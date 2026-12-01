import { ArrowRight, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { BUSINESS_INFO } from '../lib/business.ts';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us | MM Caterers & Decorators — Gulshan-e-Iqbal, Karachi"
        description="Contact MM Caterers & Decorators at Office #5, Haroon Center, Main Abul Hasan Isphahani Road, Block 4, Gulshan-e-Iqbal, Karachi. Call or WhatsApp +92 308 2879790."
        canonicalPath="/contact"
      />

      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
            Contact &amp; Directions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
            Visit Our Office in Gulshan-e-Iqbal.
          </h1>
          <p className="text-base text-[#252222]/80 max-w-2xl leading-relaxed">
            Reach MM Caterers &amp; Decorators by telephone, WhatsApp, or visit our office at
            Haroon Center to discuss your upcoming event.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-xl bg-[#FAF6F0] border border-[#252222]/12 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[#742B3D]">
                  Business Name
                </p>
                <h2 className="font-serif text-3xl text-[#252222] mt-1">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-xs text-[#252222]/65 mt-1">{BUSINESS_INFO.category}</p>
              </div>

              <div className="pt-5 border-t border-[#252222]/10 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#571D2B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#252222]/55">
                      Official Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-lg font-semibold text-[#252222] hover:text-[#571D2B] tabular-nums block"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-block text-xs font-medium text-[#571D2B] underline underline-offset-4"
                    >
                      Tap to Call
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#571D2B] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#252222]/55">
                      Office Address
                    </p>
                    <p className="text-[#252222]/85 leading-relaxed">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#252222]/10 flex flex-col gap-3">
                <WhatsAppCta label="Chat on WhatsApp" variant="dark" className="w-full" />
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#252222]/25 text-xs font-semibold text-[#252222] hover:border-[#571D2B] hover:text-[#571D2B] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open Directions in Google Maps</span>
                </a>
                <Link
                  to="/request-quote"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#EAE0D4] text-xs font-semibold text-[#571D2B] hover:bg-[#D5B88A]/50 transition-colors"
                >
                  <span>Submit an Event Quote Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-[#252222] text-[#F7F1E8] p-8 sm:p-12 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D5B88A]">
                Google Business &amp; Location
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                Haroon Center, Block 4, Gulshan-e-Iqbal
              </h2>
              <p className="text-sm sm:text-base text-[#F7F1E8]/80 leading-relaxed">
                Located along Main Abul Hasan Isphahani Road in Block 4, Gulshan-e-Iqbal, Karachi.
                Use Google Maps directly below for live turn-by-turn directions to Office #5.
              </p>
            </div>

            <div className="aspect-[16/10] rounded-xl bg-[#1A1718] border border-[#D5B88A]/25 overflow-hidden flex flex-col items-center justify-center p-8 text-center space-y-5">
              <MapPin className="w-10 h-10 text-[#D5B88A]" />
              <div className="space-y-2 max-w-md">
                <p className="font-serif text-2xl text-[#F7F1E8]">
                  MM Caterers &amp; Decorators, Karachi
                </p>
                <p className="text-xs text-[#F7F1E8]/70 leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D5B88A] text-[#252222] text-xs font-semibold tracking-wide hover:bg-[#F7F1E8] transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-4 border-t border-[#F7F1E8]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F7F1E8]/70">
              <span>Google Business Rating: 5.0 (7 Reviews)</span>
              <span>Karachi, Pakistan</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
