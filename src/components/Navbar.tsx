import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../lib/business.ts';

const SERVICE_LINKS = [
  { label: 'All Services', to: '/services' },
  { label: 'Catering', to: '/services/catering' },
  { label: 'Wedding Decoration', to: '/services/wedding-decoration' },
  { label: 'Event Decoration', to: '/services/event-decoration' },
  { label: 'Private Events', to: '/services/private-events' },
  { label: 'Corporate Events', to: '/services/corporate-events' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isTransparent
        ? isActive
          ? 'text-[#D5B88A]'
          : 'text-[#F7F1E8]/90 hover:text-[#D5B88A]'
        : isActive
          ? 'text-[#571D2B]'
          : 'text-[#252222]/80 hover:text-[#571D2B]'
    }`;

  const isServicesActive = pathname.startsWith('/services');

  return (
    <header
      className={`${isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0'} z-40 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent border-b border-white/15'
          : 'bg-[#F7F1E8]/95 backdrop-blur-md border-b border-[#252222]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span
            className={`w-9 h-9 rounded-md flex items-center justify-center border font-serif text-base font-semibold tracking-wider transition-colors ${
              isTransparent
                ? 'border-[#D5B88A]/70 text-[#D5B88A] bg-[#252222]/30'
                : 'border-[#571D2B] text-[#571D2B] bg-transparent'
            }`}
            aria-hidden="true"
          >
            {BUSINESS_INFO.shortMark}
          </span>
          <span
            className={`font-serif text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
              isTransparent ? 'text-[#F7F1E8]' : 'text-[#252222]'
            }`}
          >
            MM Caterers &amp; Decorators
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          <NavLink to="/" end className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                Home
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                About
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isTransparent
                  ? isServicesActive
                    ? 'text-[#D5B88A]'
                    : 'text-[#F7F1E8]/90 hover:text-[#D5B88A]'
                  : isServicesActive
                    ? 'text-[#571D2B]'
                    : 'text-[#252222]/80 hover:text-[#571D2B]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-60 z-50"
                >
                  <div className="bg-[#F7F1E8] border border-[#252222]/12 rounded-xl shadow-lg py-2 overflow-hidden">
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`block px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                          pathname === item.to
                            ? 'bg-[#EAE0D4] text-[#571D2B]'
                            : 'text-[#252222]/85 hover:bg-[#EAE0D4]/60 hover:text-[#571D2B]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/gallery" className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                Gallery
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/events" className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                Our Events
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/testimonials" className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                Testimonials
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            {({ isActive }) => (
              <span className="relative">
                Contact
                {isActive && (
                  <span
                    className={`absolute left-0 right-0 -bottom-1 h-[1.5px] ${
                      isTransparent ? 'bg-[#D5B88A]' : 'bg-[#571D2B]'
                    }`}
                  />
                )}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/request-quote"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isTransparent
                ? 'bg-[#D5B88A] text-[#252222] hover:bg-[#F7F1E8]'
                : 'bg-[#571D2B] text-[#F7F1E8] hover:bg-[#742B3D]'
            }`}
          >
            Request a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors ${
              isTransparent ? 'text-[#F7F1E8]' : 'text-[#252222]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#F7F1E8] border-t border-[#252222]/10 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="px-6 py-6 flex flex-col gap-1">
              <Link
                to="/"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname === '/' ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname === '/about' ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                About
              </Link>

              <div className="border-b border-[#252222]/8">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full py-3 flex items-center justify-between text-base font-medium text-[#252222]"
                >
                  <span className={isServicesActive ? 'text-[#571D2B]' : ''}>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4 pb-3 flex flex-col gap-2"
                    >
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`py-1.5 text-sm ${
                            pathname === item.to ? 'text-[#571D2B] font-semibold' : 'text-[#252222]/80'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/gallery"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname === '/gallery' ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                Gallery
              </Link>
              <Link
                to="/events"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname.startsWith('/events') ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                Our Events
              </Link>
              <Link
                to="/testimonials"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname === '/testimonials' ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                Testimonials
              </Link>
              <Link
                to="/contact"
                className={`py-3 text-base font-medium border-b border-[#252222]/8 ${
                  pathname === '/contact' ? 'text-[#571D2B]' : 'text-[#252222]'
                }`}
              >
                Contact
              </Link>

              <div className="pt-4">
                <Link
                  to="/request-quote"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-medium bg-[#571D2B] text-[#F7F1E8] hover:bg-[#742B3D] transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
