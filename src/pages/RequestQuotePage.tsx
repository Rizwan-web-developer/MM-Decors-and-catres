import { MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { QuoteForm } from '../components/QuoteForm.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { BUSINESS_INFO } from '../lib/business.ts';

export function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || undefined;

  return (
    <>
      <SeoHead
        title="Request a Quote | MM Caterers & Decorators Karachi"
        description="Submit your event date, guest count, location, and catering or decoration requirements to receive a tailored consultation from MM Caterers & Decorators."
        canonicalPath="/request-quote"
      />

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
            Event Inquiry
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#252222]">
            Let&rsquo;s Create Something Memorable.
          </h1>
          <p className="text-base text-[#252222]/80 max-w-2xl leading-relaxed">
            Tell us about your upcoming celebration and our team will get in touch to discuss your
            requirements.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <QuoteForm preselectedService={preselectedService} />
          </div>

          <aside className="lg:col-span-4 space-y-6 rounded-xl bg-[#EAE0D4]/75 border border-[#252222]/12 p-7 sm:p-8">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                Direct Consultation
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#252222]">
                Prefer Speaking Directly?
              </h2>
              <p className="text-sm text-[#252222]/75 leading-relaxed">
                Our office in Gulshan-e-Iqbal welcomes calls, WhatsApp messages, and scheduled
                in-person consultations.
              </p>
            </div>

            <div className="pt-4 border-t border-[#252222]/12 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#571D2B] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#252222]/60">Official Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-[#252222] hover:text-[#571D2B] tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#571D2B] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#252222]/60">Karachi Office</p>
                  <p className="text-[#252222]/85 leading-relaxed">{BUSINESS_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#252222]/12">
              <WhatsAppCta label="Message on WhatsApp" variant="dark" className="w-full" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
