import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { WhatsAppCta } from '../components/WhatsAppButton.tsx';
import { useSiteData } from '../context/SiteDataContext.tsx';
import { BUSINESS_INFO } from '../lib/business.ts';

const WEDDING_IMG = '/src/assets/images/service_wedding_decoration_1796122909560.jpg';
const CATERING_IMG = '/src/assets/images/service_signature_catering_1796122908156.jpg';

export function AboutPage() {
  const { data } = useSiteData();
  const history = data?.history;

  const historyItems = [
    history?.foundingYear ? { label: 'Established', value: history.foundingYear } : null,
    history?.ownerName ? { label: 'Leadership', value: history.ownerName } : null,
    history?.yearsExperience ? { label: 'Experience', value: history.yearsExperience } : null,
    history?.teamSize ? { label: 'Team', value: history.teamSize } : null,
    history?.completedEventsCount
      ? { label: 'Celebrations Hosted', value: history.completedEventsCount }
      : null,
  ].filter((x): x is { label: string; value: string } => Boolean(x));

  return (
    <>
      <SeoHead
        title="About Us | MM Caterers & Decorators Karachi"
        description="Learn about MM Caterers & Decorators in Gulshan-e-Iqbal, Karachi—our catering philosophy, event decoration standards, and commitment to attentive hospitality."
        canonicalPath="/about"
      />

      <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 bg-[#F7F1E8] border-b border-[#252222]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
              About MM Caterers &amp; Decorators
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#252222]">
              Creating Experiences Worth Remembering.
            </h1>
            <p className="text-base leading-relaxed text-[#252222]/80">
              {history?.aboutStoryOverride ||
                'Based in Gulshan-e-Iqbal, Karachi, MM Caterers & Decorators provides integrated event catering, architectural wedding stage styling, and venue decoration for family celebrations and corporate gatherings.'}
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#252222]/75">
              Our focus rests on the essentials that define memorable hospitality: dependable
              preparation, balanced flavor, clean visual composition, and calm coordination on the
              day of your celebration.
            </p>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={WEDDING_IMG}
              alt="Sculpted floral wedding stage with warm ambient candlelight"
              className="aspect-[4/3] w-full rounded-xl"
              priority
            />
          </div>
        </div>
      </section>

      {historyItems.length > 0 && (
        <section className="py-12 bg-[#EAE0D4]/65 border-b border-[#252222]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {historyItems.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-[#742B3D]">{item.label}</p>
                <p className="font-serif text-2xl text-[#252222] tabular-nums">{item.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-20 sm:py-24 bg-[#F7F1E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <EditorialImage
              src={CATERING_IMG}
              alt="Artisanal buffet setup with hammered brass chafing vessels"
              className="aspect-[4/3] w-full rounded-xl"
            />
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                01. Event Planning Philosophy
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#252222]">
                Coordinated Catering &amp; Decoration Under One Roof
              </h2>
              <p className="text-[15px] leading-relaxed text-[#252222]/80">
                When catering and venue styling are managed independently, timelines and visual
                details can feel disconnected. At MM Caterers &amp; Decorators, we align table
                spacing, buffet presentation, floral color palettes, and stage sightlines into one
                deliberate plan.
              </p>
            </div>

            <div className="pt-8 border-t border-[#252222]/12 space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                02. Quality &amp; Presentation
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#252222]">
                Respect for Ingredients, Linens, and Guest Comfort
              </h2>
              <p className="text-[15px] leading-relaxed text-[#252222]/80">
                From crisp table linens and clean chafing serveware to fresh floral proportions and
                warm lighting temperatures, every visible element is inspected before guests arrive.
              </p>
            </div>

            <div className="pt-8 border-t border-[#252222]/12 space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#742B3D]">
                03. Customer Experience
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#252222]">
                Direct Communication from Gulshan-e-Iqbal Across Karachi
              </h2>
              <p className="text-[15px] leading-relaxed text-[#252222]/80">
                Clients work directly with our office at {BUSINESS_INFO.address}. Every quote,
                menu selection, and stage layout is tailored around your actual event date, venue,
                and guest count.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#571D2B] text-[#F7F1E8]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              Ready to Discuss Your Upcoming Celebration?
            </h2>
            <p className="text-sm text-[#F7F1E8]/80">
              Submit an inquiry or speak directly with our Karachi consultation team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D5B88A] text-[#252222] text-sm font-semibold hover:bg-[#F7F1E8] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <WhatsAppCta label="WhatsApp Us" variant="light" />
          </div>
        </div>
      </section>
    </>
  );
}
