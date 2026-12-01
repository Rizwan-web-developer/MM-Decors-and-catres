import { MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../lib/business.ts';
import { WhatsAppIcon } from './WhatsAppButton.tsx';

export function Footer() {
  return (
    <footer className="bg-[#252222] text-[#F7F1E8] border-t border-[#D5B88A]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-md flex items-center justify-center border border-[#D5B88A] font-serif text-lg font-semibold text-[#D5B88A]"
                aria-hidden="true"
              >
                {BUSINESS_INFO.shortMark}
              </span>
              <span className="font-serif text-2xl font-medium tracking-tight text-[#F7F1E8]">
                {BUSINESS_INFO.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F1E8]/75 max-w-sm">
              Dedicated to thoughtful catering, architectural stage styling, and full event
              decoration in Gulshan-e-Iqbal, Karachi. Crafted with warmth, presentation discipline,
              and respect for every family and corporate celebration.
            </p>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-[#D5B88A]/50 text-xs font-medium tracking-wide text-[#D5B88A] hover:bg-[#D5B88A] hover:text-[#252222] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg text-[#D5B88A] tracking-wide">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F1E8]/75">
              <li>
                <Link to="/" className="hover:text-[#D5B88A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D5B88A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D5B88A] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#D5B88A] transition-colors">
                  Our Events
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-[#D5B88A] transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/request-quote" className="hover:text-[#D5B88A] transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D5B88A] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg text-[#D5B88A] tracking-wide">Services</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F1E8]/75">
              <li>
                <Link to="/services" className="hover:text-[#D5B88A] transition-colors">
                  All Services Overview
                </Link>
              </li>
              <li>
                <Link to="/services/catering" className="hover:text-[#D5B88A] transition-colors">
                  Catering Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/wedding-decoration"
                  className="hover:text-[#D5B88A] transition-colors"
                >
                  Wedding Decoration
                </Link>
              </li>
              <li>
                <Link
                  to="/services/event-decoration"
                  className="hover:text-[#D5B88A] transition-colors"
                >
                  Event Decoration
                </Link>
              </li>
              <li>
                <Link
                  to="/services/private-events"
                  className="hover:text-[#D5B88A] transition-colors"
                >
                  Private Events
                </Link>
              </li>
              <li>
                <Link
                  to="/services/corporate-events"
                  className="hover:text-[#D5B88A] transition-colors"
                >
                  Corporate Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg text-[#D5B88A] tracking-wide">Visit &amp; Connect</h3>
            <div className="space-y-3.5 text-sm text-[#F7F1E8]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D5B88A] shrink-0 mt-1" />
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[#D5B88A] transition-colors"
                >
                  {BUSINESS_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D5B88A] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums hover:text-[#D5B88A] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <WhatsAppIcon className="w-4 h-4 text-[#D5B88A] shrink-0" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums hover:text-[#D5B88A] transition-colors"
                >
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F7F1E8]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F1E8]/60">
          <p>© 2026 MM Caterers &amp; Decorators. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>Gulshan-e-Iqbal, Karachi</span>
            <span aria-hidden="true">·</span>
            <Link to="/request-quote" className="hover:text-[#D5B88A] transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
