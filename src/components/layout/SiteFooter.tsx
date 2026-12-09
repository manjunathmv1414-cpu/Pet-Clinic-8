import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../artwork/BrandLogo';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../../data/clinicData';
import { RouteView } from '../../types/clinic';

interface SiteFooterProps {
  onNavigate: (route: RouteView, id?: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const featuredServices = VETERINARY_SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#123F46] text-[#FAFAF6] relative overflow-hidden">
      {/* Subtle branded abstract animal silhouette motif in corner */}
      <svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 w-64 h-64 opacity-[0.07]"
      >
        <ellipse cx="140" cy="176" rx="58" ry="48" fill="#DCEFEB" />
        <circle cx="80" cy="108" r="22" fill="#DCEFEB" />
        <circle cx="118" cy="72" r="22" fill="#DCEFEB" />
        <circle cx="164" cy="72" r="22" fill="#DCEFEB" />
        <circle cx="202" cy="108" r="22" fill="#DCEFEB" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAFAF6]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#DCEFEB]/85 leading-relaxed max-w-sm">
              Modern veterinary medicine, gentle Fear-Free clinical handling, and lifelong preventive wellness for dogs and cats in Portland.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAFAF6]/10 hover:bg-[#FAFAF6]/20 text-xs font-medium text-[#FAFAF6] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6E98B]" />
                <span className="tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-xs font-semibold transition-colors"
              >
                WhatsApp Clinic
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#D6E98B]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#DCEFEB]/85">
              {[
                { label: 'Home', route: 'home' as RouteView },
                { label: 'About Us', route: 'about' as RouteView },
                { label: 'Our Doctors', route: 'doctors' as RouteView },
                { label: 'Facilities', route: 'facilities' as RouteView },
                { label: 'Pet Health Library', route: 'library' as RouteView },
                { label: 'FAQs', route: 'faqs' as RouteView },
                { label: 'Contact', route: 'contact' as RouteView },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#D6E98B] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#D6E98B]">Clinical Services</h3>
            <ul className="space-y-2.5 text-sm text-[#DCEFEB]/85">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('service-detail', srv.id)}
                    className="hover:text-[#D6E98B] transition-colors text-left"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-[#D6E98B] font-medium hover:underline text-left"
                >
                  View all 10 services
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-[#D6E98B]">Hospital &amp; Hours</h3>
            <div className="space-y-3 text-sm text-[#DCEFEB]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B9B2E8] shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B9B2E8] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#D6E98B] transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="pt-2 space-y-1.5 text-xs text-[#DCEFEB]/80 tabular-nums border-t border-[#FAFAF6]/10">
                {CLINIC_INFO.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-3">
                    <span>{h.days}</span>
                    <span className="text-[#FAFAF6]">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DCEFEB]/75">
          <p>© 2026 {CLINIC_INFO.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#FAFAF6] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#FAFAF6] transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="text-[#D6E98B] font-medium hover:underline"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
