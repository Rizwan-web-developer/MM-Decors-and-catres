import { MotionConfig } from 'motion/react';
import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.tsx';
import { Navbar } from './components/Navbar.tsx';
import { FloatingWhatsAppButton } from './components/WhatsAppButton.tsx';
import { SiteDataProvider } from './context/SiteDataContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { EventDetailPage } from './pages/EventDetailPage.tsx';
import { EventsPage } from './pages/EventsPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { RequestQuotePage } from './pages/RequestQuotePage.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { TestimonialsPage } from './pages/TestimonialsPage.tsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-28 text-center space-y-5">
      <h1 className="font-serif text-4xl sm:text-5xl text-[#252222]">Page Not Found</h1>
      <p className="text-sm text-[#252222]/75">
        The page you requested could not be found. Return to the homepage to continue exploring MM
        Caterers &amp; Decorators.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-6 py-3 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-xs font-semibold"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F7F1E8] text-[#252222]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route
                  path="/services/catering"
                  element={<ServiceDetailPage forcedSlug="catering" />}
                />
                <Route
                  path="/services/wedding-decoration"
                  element={<ServiceDetailPage forcedSlug="wedding-decoration" />}
                />
                <Route
                  path="/services/event-decoration"
                  element={<ServiceDetailPage forcedSlug="event-decoration" />}
                />
                <Route
                  path="/services/private-events"
                  element={<ServiceDetailPage forcedSlug="private-events" />}
                />
                <Route
                  path="/services/corporate-events"
                  element={<ServiceDetailPage forcedSlug="corporate-events" />}
                />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:slug" element={<EventDetailPage />} />
                <Route path="/testimonials" element={<TestimonialsPage />} />
                <Route path="/request-quote" element={<RequestQuotePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <FloatingWhatsAppButton />
          </div>
        </BrowserRouter>
      </SiteDataProvider>
    </MotionConfig>
  );
}
