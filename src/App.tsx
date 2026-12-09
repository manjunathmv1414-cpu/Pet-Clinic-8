import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  DoctorsPage,
  FacilitiesPage,
  ServiceDetailPage,
  ServicesDirectoryPage,
} from './pages/InnerPages';
import {
  ArticleDetailPage,
  BookingPage,
  ContactPage,
  FaqsPage,
  LegalPage,
  LibraryPage,
} from './pages/ContentAndUtilityPages';
import { AppointmentDraft, RouteView } from './types/clinic';

export default function App() {
  const [route, setRoute] = useState<RouteView>('home');
  const [selectedId, setSelectedId] = useState<string>('');
  const [bookingDraft, setBookingDraft] = useState<AppointmentDraft>({});

  const navigate = (nextRoute: RouteView, id?: string) => {
    setRoute(nextRoute);
    setSelectedId(id || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookWithDraft = (draft: AppointmentDraft) => {
    setBookingDraft(draft);
    navigate('book');
  };

  useEffect(() => {
    const titleMap: Record<RouteView, string> = {
      home: 'Linden Veterinary – Modern Pet Hospital & Wellness Care',
      about: 'About Us – Linden Veterinary Hospital',
      services: 'Veterinary Services – Linden Veterinary Hospital',
      'service-detail': 'Service Guide – Linden Veterinary Hospital',
      doctors: 'Our Veterinary Doctors – Linden Veterinary Hospital',
      facilities: 'Facilities & Clinical Spaces – Linden Veterinary Hospital',
      library: 'Pet Health Library – Linden Veterinary Hospital',
      'article-detail': 'Pet Health Guide – Linden Veterinary Hospital',
      book: 'Book an Appointment – Linden Veterinary Hospital',
      contact: 'Contact & Directions – Linden Veterinary Hospital',
      faqs: 'Frequently Asked Questions – Linden Veterinary Hospital',
      privacy: 'Privacy Policy – Linden Veterinary Hospital',
      terms: 'Terms & Conditions – Linden Veterinary Hospital',
    };
    document.title = titleMap[route];
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF6] text-[#253135]">
      <SiteHeader currentRoute={route} onNavigate={(r) => navigate(r)} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage onNavigate={navigate} onBookWithDraft={handleBookWithDraft} />
        )}
        {route === 'about' && (
          <AboutPage onNavigate={navigate} onBookWithDraft={handleBookWithDraft} />
        )}
        {route === 'services' && (
          <ServicesDirectoryPage onNavigate={navigate} onBookWithDraft={handleBookWithDraft} />
        )}
        {route === 'service-detail' && (
          <ServiceDetailPage
            serviceId={selectedId}
            onNavigate={navigate}
            onBookWithDraft={handleBookWithDraft}
          />
        )}
        {route === 'doctors' && (
          <DoctorsPage
            highlightId={selectedId}
            onNavigate={navigate}
            onBookWithDraft={handleBookWithDraft}
          />
        )}
        {route === 'facilities' && (
          <FacilitiesPage onNavigate={navigate} onBookWithDraft={handleBookWithDraft} />
        )}
        {route === 'library' && <LibraryPage onNavigate={navigate} />}
        {route === 'article-detail' && (
          <ArticleDetailPage articleId={selectedId} onNavigate={navigate} />
        )}
        {route === 'book' && <BookingPage draft={bookingDraft} onNavigate={navigate} />}
        {route === 'contact' && <ContactPage onNavigate={navigate} />}
        {route === 'faqs' && <FaqsPage onNavigate={navigate} />}
        {route === 'privacy' && <LegalPage mode="privacy" />}
        {route === 'terms' && <LegalPage mode="terms" />}
      </main>

      <SiteFooter onNavigate={navigate} />

      {/* Compact Sticky Appointment Button (Mobile only, well within 15% sticky height cap) */}
      {route !== 'book' && (
        <div className="sm:hidden fixed bottom-4 right-4 z-30">
          <button
            type="button"
            onClick={() => navigate('book')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#123F46] text-[#D6E98B] shadow-lg text-xs font-semibold border border-[#D6E98B]/30"
          >
            <Calendar className="w-4 h-4" />
            Book Visit
          </button>
        </div>
      )}
    </div>
  );
}
