import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import {
  CLINIC_INFO,
  FACILITY_SPACES,
  VETERINARY_DOCTORS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import { AppointmentDraft, RouteView, VeterinaryService } from '../types/clinic';
import { CarePhilosophyIllustration } from '../components/artwork/HeroAndCareArtwork';
import {
  DoctorEditorialPortrait,
  FacilityArchitecturalArt,
  ServiceIllustration,
} from '../components/artwork/ServiceAndMedicalArt';

interface InnerProps {
  onNavigate: (route: RouteView, id?: string) => void;
  onBookWithDraft: (draft: AppointmentDraft) => void;
}

export const AboutPage: React.FC<InnerProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#123F46]/75">About Linden Veterinary</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
              Where Clinical Rigor Meets Gentle Hospitality.
            </h1>
            <p className="text-base text-[#253135]/80 leading-relaxed">
              Founded in Portland by a multidisciplinary team of veterinary internists, surgeons, and preventive-care clinicians, Linden Veterinary was built to replace rushed clinical waiting rooms with calm, evidence-led animal healthcare.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="px-6 py-3 rounded-full bg-[#D6E98B] text-[#123F46] font-semibold text-sm hover:bg-[#cae078] transition-colors"
              >
                Schedule a Visit
              </button>
              <button
                type="button"
                onClick={() => onNavigate('facilities')}
                className="px-6 py-3 rounded-full border border-[#123F46]/20 text-[#123F46] font-semibold text-sm hover:bg-[#DCEFEB] transition-colors"
              >
                Explore Facilities
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <CarePhilosophyIllustration />
          </div>
        </div>

        {/* Mission, Vision, Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Our Mission',
              body: 'Deliver transparent, evidence-based veterinary medicine in a calm architectural environment that respects both animal emotion and family trust.',
              surface: 'bg-[#DCEFEB]',
            },
            {
              title: 'Our Vision',
              body: 'Set a higher benchmark for urban companion healthcare where preventive diagnostics and Fear-Free handling extend healthy years together.',
              surface: 'bg-[#E9E6F9]',
            },
            {
              title: 'Clinical Standards',
              body: 'Every protocol aligns with AAHA-level sanitation, dedicated multiparameter anesthesia monitoring, and peer-reviewed diagnostic pathways.',
              surface: 'bg-[#EEF1EF]',
            },
          ].map((block) => (
            <div
              key={block.title}
              className={`${block.surface} rounded-[1.75rem] p-8 border border-[#123F46]/10 space-y-3`}
            >
              <h2 className="font-display text-xl font-bold text-[#123F46]">{block.title}</h2>
              <p className="text-sm text-[#253135]/85 leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>

        {/* Team & Facilities Summary */}
        <div className="bg-[#123F46] text-[#FAFAF6] rounded-[2rem] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Multidisciplinary Doctors &amp; Dedicated Wings
            </h2>
            <p className="text-sm text-[#DCEFEB]/85 leading-relaxed">
              With separate canine and feline entrances, an on-site laboratory, and residency-trained leadership, your pet receives coordinated care under one roof.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="px-6 py-3 rounded-full bg-[#D6E98B] text-[#123F46] text-sm font-semibold hover:bg-[#cae078] transition-colors"
            >
              Meet Our Doctors
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ServicesDirectoryPage: React.FC<InnerProps> = ({ onNavigate, onBookWithDraft }) => {
  const categories: ('All' | VeterinaryService['category'])[] = [
    'All',
    'Preventive',
    'Diagnostics & Medicine',
    'Surgery & Urgent',
    'Life Stage',
  ];
  const [selectedCategory, setSelectedCategory] = useState<'All' | VeterinaryService['category']>('All');

  const filtered =
    selectedCategory === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <p className="text-sm font-medium text-[#123F46]/75">Veterinary Directory</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Comprehensive Care Across Every Life Stage.
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">
            Explore our ten core clinical departments. Select any service to inspect preparation steps, diagnostic expectations, and tailored FAQs.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EEF1EF] rounded-2xl w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#123F46] text-[#FAFAF6]'
                  : 'text-[#253135]/75 hover:text-[#123F46]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((service) => (
            <article
              key={service.id}
              className="bg-[#EEF1EF]/65 rounded-[1.75rem] border border-[#123F46]/10 p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <ServiceIllustration variant={service.artwork} className="w-16 h-16" />
                  <span className="font-mono text-xs text-[#123F46]/70 tabular-nums">
                    {service.number} · {service.category}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#123F46]">{service.title}</h2>
                <p className="text-sm text-[#253135]/80 leading-relaxed">{service.overview}</p>
              </div>

              <div className="pt-4 border-t border-[#123F46]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('service-detail', service.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123F46] hover:underline"
                >
                  Full Service Guide
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onBookWithDraft({ serviceId: service.id })}
                  className="px-4 py-2 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-xs font-semibold transition-colors"
                >
                  Book This Service
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ServiceDetailPage: React.FC<InnerProps & { serviceId: string }> = ({
  serviceId,
  onNavigate,
  onBookWithDraft,
}) => {
  const service =
    VETERINARY_SERVICES.find((s) => s.id === serviceId) || VETERINARY_SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Services
        </button>

        <div className="bg-[#DCEFEB] rounded-[2rem] p-8 sm:p-12 border border-[#123F46]/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#123F46]/75 tabular-nums">
              Department {service.number} · {service.category}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#123F46]">
              {service.title}
            </h1>
            <p className="text-base text-[#253135]/85 leading-relaxed">{service.overview}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onBookWithDraft({ serviceId: service.id })}
                className="px-7 py-3.5 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-sm font-semibold transition-colors"
              >
                Book {service.title}
              </button>
            </div>
          </div>
          <ServiceIllustration variant={service.artwork} className="w-28 h-28 shrink-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#EEF1EF]/70 rounded-[1.75rem] p-7 border border-[#123F46]/10 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              When This Service Is Needed
            </h2>
            <ul className="space-y-3 text-sm text-[#253135]/85">
              {service.whenNeeded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#123F46] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#E9E6F9]/60 rounded-[1.75rem] p-7 border border-[#123F46]/10 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              What Pet Parents Can Expect
            </h2>
            <ul className="space-y-3 text-sm text-[#253135]/85">
              {service.whatToExpect.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#123F46] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clinical Process Steps */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#123F46]">
            Our Clinical Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.processSteps.map((st) => (
              <div
                key={st.step}
                className="bg-[#FAFAF6] rounded-[1.5rem] p-6 border border-[#123F46]/12 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-[#123F46]/65 tabular-nums">
                  Step {st.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#123F46]">{st.title}</h3>
                <p className="text-sm text-[#253135]/80 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Medical Guidance Note */}
        <div className="bg-[#123F46] text-[#FAFAF6] rounded-[1.75rem] p-7 flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-[#D6E98B] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-[#D6E98B]">
              Clinical Guidance Note
            </h3>
            <p className="text-sm text-[#DCEFEB]/90 leading-relaxed">{service.medicalNote}</p>
          </div>
        </div>

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#123F46]">
              Common Questions
            </h2>
            <div className="divide-y divide-[#123F46]/12 border-y border-[#123F46]/12">
              {service.faqs.map((faq, idx) => (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-display text-base font-semibold text-[#123F46]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2.5 text-sm text-[#253135]/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const DoctorsPage: React.FC<InnerProps & { highlightId?: string }> = ({
  highlightId,
  onBookWithDraft,
}) => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-4 max-w-3xl">
          <p className="text-sm font-medium text-[#123F46]/75">Veterinary Clinicians</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Meet Our Medical Team
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">
            Our doctors bring board-certified internal medicine, soft-tissue surgery, dentistry, and Fear-Free preventive expertise together for collaborative patient care.
          </p>
        </div>

        <div className="space-y-8">
          {VETERINARY_DOCTORS.map((doc) => {
            const isHighlighted = highlightId === doc.id;
            return (
              <article
                key={doc.id}
                className={`rounded-[2rem] border overflow-hidden grid grid-cols-1 lg:grid-cols-12 ${
                  isHighlighted
                    ? 'bg-[#DCEFEB]/55 border-[#123F46]/35'
                    : 'bg-[#EEF1EF]/60 border-[#123F46]/10'
                }`}
              >
                <div className="lg:col-span-4 aspect-[4/4.2] lg:aspect-auto">
                  <DoctorEditorialPortrait variant={doc.portraitVariant} tone={doc.backdropTone} />
                </div>

                <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#123F46]/75">
                        {doc.credentials} · {doc.experienceNote}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
                        {doc.name}
                      </h2>
                      <p className="text-sm font-semibold text-[#253135]/80">{doc.role}</p>
                    </div>

                    <p className="text-sm sm:text-base text-[#253135]/85 leading-relaxed">
                      {doc.bio}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                      <div>
                        <p className="text-xs font-semibold text-[#123F46]/70 mb-1">
                          Education &amp; Training
                        </p>
                        <p className="text-[#253135]/85">{doc.education}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#123F46]/70 mb-1">
                          Clinical Focus
                        </p>
                        <p className="text-[#253135]/85">{doc.clinicalFocus.join(' · ')}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#123F46]/12 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#253135]/70">
                      Languages: {doc.languages.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookWithDraft({ doctorId: doc.id })}
                      className="px-6 py-3 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-sm font-semibold transition-colors"
                    >
                      Book with {doc.name}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const FacilitiesPage: React.FC<InnerProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="text-sm font-medium text-[#123F46]/75">Hospital Architecture</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
              Designed for Calm, Cleanliness, and Clinical Precision.
            </h1>
            <p className="text-base text-[#253135]/80 leading-relaxed">
              Every room at {CLINIC_INFO.addressLine1} was engineered around species separation, acoustic warmth, and rapid diagnostic access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="px-6 py-3.5 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Schedule a Visit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FACILITY_SPACES.map((space) => (
            <article
              key={space.id}
              className="bg-[#EEF1EF]/70 rounded-[1.75rem] border border-[#123F46]/10 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9]">
                <FacilityArchitecturalArt variant={space.visualVariant} />
              </div>
              <div className="p-7 space-y-3">
                <p className="text-xs font-medium text-[#123F46]/70">
                  {space.wing} · {space.standards.join(' · ')}
                </p>
                <h2 className="font-display text-xl font-bold text-[#123F46]">{space.name}</h2>
                <p className="text-sm text-[#253135]/85 leading-relaxed">{space.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
