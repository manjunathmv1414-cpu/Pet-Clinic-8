import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../artwork/BrandLogo';
import { RouteView } from '../../types/clinic';

interface SiteHeaderProps {
  currentRoute: RouteView;
  onNavigate: (route: RouteView) => void;
}

const PRIMARY_NAV: { label: string; route: RouteView }[] = [
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Doctors', route: 'doctors' },
  { label: 'Facilities', route: 'facilities' },
  { label: 'Library', route: 'library' },
];

const MOBILE_ALL_NAV: { label: string; route: RouteView }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Our Services', route: 'services' },
  { label: 'Our Doctors', route: 'doctors' },
  { label: 'Facilities', route: 'facilities' },
  { label: 'Pet Health Library', route: 'library' },
  { label: 'FAQs', route: 'faqs' },
  { label: 'Contact', route: 'contact' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (route: RouteView) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAFAF6]/95 backdrop-blur-md border-b border-[#123F46]/10'
          : 'bg-[#FAFAF6]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123F46] rounded-lg whitespace-nowrap shrink-0"
          aria-label="Linden Veterinary Home"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'services' && currentRoute === 'service-detail') ||
              (item.route === 'library' && currentRoute === 'article-detail');
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.route);
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#123F46] border-[#123F46]'
                    : 'text-[#253135]/75 border-transparent hover:text-[#123F46] hover:border-[#B9B2E8]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('book')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F46]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#123F46] hover:bg-[#EEF1EF] transition-colors focus-visible:outline-2 focus-visible:outline-[#123F46]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAFAF6] border-b border-[#123F46]/12 px-4 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 mb-4">
            {MOBILE_ALL_NAV.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLink(item.route)}
                  className={`text-left px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DCEFEB] text-[#123F46] font-semibold'
                      : 'text-[#253135] hover:bg-[#EEF1EF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleLink('book')}
            className="w-full py-3.5 px-5 rounded-full text-sm font-semibold bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] transition-colors"
          >
            Book an Appointment
          </button>
        </div>
      )}
    </header>
  );
};
