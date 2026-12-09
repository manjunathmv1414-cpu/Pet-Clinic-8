import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_INFO,
  FACILITY_SPACES,
  HEALTH_ARTICLES,
  PET_PARENT_STORIES,
  TRUST_HIGHLIGHTS,
  VETERINARY_DOCTORS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import { AppointmentDraft, RouteView } from '../types/clinic';
import {
  CarePhilosophyIllustration,
  HeroCareComposition,
} from '../components/artwork/HeroAndCareArtwork';
import {
  DoctorEditorialPortrait,
  FacilityArchitecturalArt,
  ServiceIllustration,
} from '../components/artwork/ServiceAndMedicalArt';
import { AppointmentForm } from '../components/booking/AppointmentForm';
import { InteractiveClinicMap } from '../components/contact/InteractiveClinicMap';

interface HomePageProps {
  onNavigate: (route: RouteView, id?: string) => void;
  onBookWithDraft: (draft: AppointmentDraft) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onBookWithDraft }) => {
  const [storyIndex, setStoryIndex] = useState(0);

  const visibleStory = PET_PARENT_STORIES[storyIndex];
  const nextStory = () => setStoryIndex((i) => (i + 1) % PET_PARENT_STORIES.length);
  const prevStory = () =>
    setStoryIndex((i) => (i - 1 + PET_PARENT_STORIES.length) % PET_PARENT_STORIES.length);

  return (
    <div className="pt-16">
      {/* SECTION 2: HIGH-IMPACT ASYMMETRIC HERO */}
      <section className="relative overflow-hidden bg-[#FAFAF6] pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6 space-y-8">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#123F46]/75 tracking-normal">
                  Linden Veterinary Hospital · Portland, Oregon
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#123F46] leading-[1.08]">
                  Exceptional Care for Every Little Life.
                </h1>

                <p className="text-base sm:text-lg text-[#253135]/80 leading-relaxed max-w-xl">
                  Modern veterinary expertise, compassionate treatment, and complete wellness care for the pets who make your life special.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('book')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F46]"
                  >
                    Book an Appointment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold border border-[#123F46]/25 text-[#123F46] hover:bg-[#DCEFEB]/70 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Our Services
                  </button>
                </div>
              </div>

              {/* Compact Appointment Information Card */}
              <div className="rounded-2xl bg-[#EEF1EF] border border-[#123F46]/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display text-sm font-bold text-[#123F46]">
                    Same-Day Wellness &amp; Urgent Triage
                  </p>
                  <p className="text-xs text-[#253135]/75 tabular-nums">
                    Mon–Fri 08:00 AM – 08:00 PM · Sat–Sun 09:00 AM – 06:00 PM
                  </p>
                </div>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFAF6] text-[#123F46] border border-[#123F46]/15 text-xs font-semibold hover:bg-[#DCEFEB] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <HeroCareComposition />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST & HEALTHCARE HIGHLIGHTS (Full-Width 4-Col Row) */}
      <section className="bg-[#DCEFEB]/65 border-y border-[#123F46]/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item.index} className="space-y-2">
                <p className="font-mono text-xs font-medium text-[#123F46]/70 tabular-nums">
                  {item.index}.
                </p>
                <h2 className="font-display text-base font-bold text-[#123F46]">{item.title}</h2>
                <p className="text-sm text-[#253135]/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EXPLORE OUR VETERINARY SERVICES */}
      <section className="py-20 lg:py-28 bg-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#123F46]/75">Veterinary Specialties</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#123F46]">
                Complete Healthcare, From Nose to Tail.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
            >
              View full service directory
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Asymmetric Editorial Grid for all 10 Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {VETERINARY_SERVICES.map((service, idx) => {
              const isWide = idx === 0 || idx === 3 || idx === 6 || idx === 9;
              const colSpan = isWide ? 'lg:col-span-6' : 'lg:col-span-3';
              const surfaceClasses = {
                aqua: 'bg-[#DCEFEB] text-[#253135] border-[#123F46]/10',
                lavender: 'bg-[#E9E6F9] text-[#253135] border-[#123F46]/10',
                mist: 'bg-[#EEF1EF] text-[#253135] border-[#123F46]/10',
                coral: 'bg-[#FCE5DE] text-[#253135] border-[#123F46]/10',
                ocean: 'bg-[#123F46] text-[#FAFAF6] border-[#123F46]',
              }[service.accentSurface];

              const isDark = service.accentSurface === 'ocean';

              return (
                <article
                  key={service.id}
                  className={`${colSpan} ${surfaceClasses} rounded-[1.75rem] border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <ServiceIllustration variant={service.artwork} className="w-14 h-14 shrink-0" />
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isDark ? 'text-[#D6E98B]' : 'text-[#123F46]/65'
                        }`}
                      >
                        {service.number} · {service.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3
                        className={`font-display text-lg sm:text-xl font-bold leading-snug ${
                          isDark ? 'text-[#FAFAF6]' : 'text-[#123F46]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? 'text-[#DCEFEB]/85' : 'text-[#253135]/80'
                        }`}
                      >
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('service-detail', service.id)}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                        isDark
                          ? 'text-[#D6E98B] hover:text-[#FAFAF6]'
                          : 'text-[#123F46] hover:text-[#1f626c]'
                      }`}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: MEET OUR VETERINARY EXPERTS */}
      <section className="py-20 lg:py-28 bg-[#EEF1EF]/75 border-y border-[#123F46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#123F46]/75">Medical Leadership</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#123F46]">
                Expert Hands. Compassionate Hearts.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
            >
              Meet our entire medical team
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VETERINARY_DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="bg-[#FAFAF6] rounded-[1.75rem] border border-[#123F46]/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/4.3] overflow-hidden">
                    <DoctorEditorialPortrait variant={doc.portraitVariant} tone={doc.backdropTone} />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#123F46]/70">
                        {doc.credentials} · {doc.experienceNote}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#123F46]">{doc.name}</h3>
                      <p className="text-xs font-semibold text-[#253135]/75">{doc.role}</p>
                    </div>
                    <p className="text-sm text-[#253135]/80 leading-relaxed">{doc.bio}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#123F46]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('doctors', doc.id)}
                    className="text-xs font-semibold text-[#123F46] hover:underline whitespace-nowrap"
                  >
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookWithDraft({ doctorId: doc.id })}
                    className="px-3.5 py-2 rounded-full bg-[#DCEFEB] text-[#123F46] hover:bg-[#D6E98B] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    Book Visit
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY PET PARENTS TRUST US (SPLIT SCREEN) */}
      <section className="py-20 lg:py-28 bg-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex">
              <CarePhilosophyIllustration />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#123F46]/75">Care Philosophy</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#123F46]">
                  Because Their Health Means Everything.
                </h2>
              </div>

              <div className="divide-y divide-[#123F46]/12">
                {[
                  {
                    icon: HeartHandshake,
                    title: 'Compassionate Treatment',
                    body: 'Every exam begins at your pet’s pace—using warmed mats, gentle distraction, and separate canine and feline spaces.',
                  },
                  {
                    icon: Stethoscope,
                    title: 'Experienced Veterinary Professionals',
                    body: 'Collaborative general practitioners working alongside board-certified specialists in internal medicine and surgery.',
                  },
                  {
                    icon: Microscope,
                    title: 'Modern Diagnostic Support',
                    body: 'High-resolution digital radiography, ultrasound, and in-house blood analyzers shorten the wait between concern and clarity.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Personalized Pet Care',
                    body: 'Clear written care summaries, individualized immunization schedules, and transparent estimates before every procedure.',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="py-5 first:pt-0 last:pb-0 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#DCEFEB] text-[#123F46] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display text-base font-bold text-[#123F46]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#253135]/80 leading-relaxed">{pillar.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: MODERN VETERINARY FACILITIES */}
      <section className="py-20 lg:py-28 bg-[#DCEFEB]/55 border-y border-[#123F46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#123F46]/75">Hospital Environment</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#123F46]">
                Designed Around Better Pet Healthcare.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
            >
              Tour all clinical spaces
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {FACILITY_SPACES.slice(0, 5).map((space, index) => {
              const spanClass =
                index === 0 || index === 4 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <motion.div
                  key={space.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className={`${spanClass} bg-[#FAFAF6] rounded-[1.75rem] border border-[#123F46]/10 overflow-hidden flex flex-col`}
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <FacilityArchitecturalArt variant={space.visualVariant} />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs font-medium text-[#123F46]/65">
                      {space.wing} · {space.standards.join(' · ')}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#123F46]">{space.name}</h3>
                    <p className="text-sm text-[#253135]/80 leading-relaxed">{space.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: HOW IT WORKS – A SIMPLE CARE JOURNEY */}
      <section className="py-20 lg:py-24 bg-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 max-w-xl mb-12">
            <p className="text-sm font-medium text-[#123F46]/75">Simple Care Journey</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#123F46]">
              From First Booking to Lifelong Wellness.
            </h2>
          </div>

          <div className="relative">
            {/* Subtle desktop connector curve */}
            <svg
              viewBox="0 0 1100 60"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block w-full h-12 mb-2"
            >
              <path
                d="M70 30C240 5 360 55 540 30C720 5 860 55 1030 30"
                stroke="#B9B2E8"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  title: 'Book Your Appointment',
                  body: 'Select your service, preferred veterinarian, and convenient visit window online or by phone.',
                },
                {
                  step: '02',
                  title: 'Meet Our Veterinary Team',
                  body: 'Check in through separate dog or cat lounges and settle into an unhurried exam suite.',
                },
                {
                  step: '03',
                  title: 'Get a Personalized Care Plan',
                  body: 'Receive clear diagnostic answers, treatment options, and transparent written guidance.',
                },
                {
                  step: '04',
                  title: 'Continue Your Pet’s Wellness',
                  body: 'Stay on track with digital vaccine reminders, nutrition check-ins, and follow-up support.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[#EEF1EF]/70 rounded-[1.5rem] p-6 border border-[#123F46]/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-[#123F46] text-[#D6E98B] font-mono text-xs font-bold flex items-center justify-center tabular-nums">
                    {item.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#123F46]">{item.title}</h3>
                  <p className="text-sm text-[#253135]/80 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PET HEALTH EDUCATION HUB */}
      <section className="py-20 lg:py-28 bg-[#E9E6F9]/45 border-y border-[#123F46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#123F46]/75">
                Doctor-Reviewed Library
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#123F46]">
                Smarter Pet Parenting Starts Here.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
            >
              Browse all articles
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HEALTH_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-[#FAFAF6] rounded-[1.75rem] border border-[#123F46]/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#123F46]/70">
                    {article.category} · {article.publishedDate} · {article.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#123F46] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#253135]/80 leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#123F46]/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#253135]/65 truncate">{article.reviewer}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', article.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
                  >
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: PET PARENT STORIES */}
      <section className="py-20 lg:py-24 bg-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#123F46]/75">Client Experiences</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#123F46]">
                Little Paws. Big Stories.
              </h2>
              <p className="text-sm text-[#253135]/75 leading-relaxed">
                Reflections shared directly by pet parents after recent visits to our Portland hospital, published with client permission.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={prevStory}
                  aria-label="Previous client story"
                  className="w-11 h-11 rounded-full border border-[#123F46]/20 text-[#123F46] flex items-center justify-center hover:bg-[#DCEFEB] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextStory}
                  aria-label="Next client story"
                  className="w-11 h-11 rounded-full border border-[#123F46]/20 text-[#123F46] flex items-center justify-center hover:bg-[#DCEFEB] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="text-xs font-mono text-[#253135]/65 tabular-nums ml-2">
                  0{storyIndex + 1} / 0{PET_PARENT_STORIES.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#DCEFEB] rounded-[2rem] p-8 sm:p-10 border border-[#123F46]/10 space-y-6">
                <p className="text-xs font-medium text-[#123F46]/75">
                  {visibleStory.petName} · {visibleStory.petSpecies} · {visibleStory.visitContext}
                </p>
                <blockquote className="font-display text-xl sm:text-2xl font-semibold text-[#123F46] leading-snug">
                  “{visibleStory.quote}”
                </blockquote>
                <div className="pt-4 border-t border-[#123F46]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#253135]/75">
                  <span className="font-semibold text-[#123F46]">{visibleStory.parentName}</span>
                  <span>{visibleStory.consentNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: APPOINTMENT BOOKING CTA */}
      <section className="py-20 lg:py-28 bg-[#123F46] text-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-[#D6E98B]">Schedule a Visit</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#FAFAF6]">
                Your Pet Deserves Care That Feels Like Family.
              </h2>
              <p className="text-base text-[#DCEFEB]/85 leading-relaxed">
                Book a consultation with our veterinary team and take the next step towards better pet health.
              </p>
              <div className="pt-2 space-y-3 text-sm text-[#DCEFEB]/85">
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D6E98B]" />
                  Unhurried 30–45 minute wellness appointments
                </p>
                <p className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D6E98B]" />
                  Written preventive plan &amp; transparent estimate
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm compact onNavigatePrivacy={() => onNavigate('privacy')} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: EMERGENCY CARE BANNER */}
      <section className="py-16 bg-[#FCE5DE] border-y border-[#123F46]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-[#123F46]">
                Daytime Urgent Triage &amp; Stabilization
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
                When Every Moment Matters, We’re Here to Help.
              </h2>
              <p className="text-sm text-[#253135]/85 leading-relaxed">
                Urgent veterinary stabilization is available during all hospital hours (Mon–Fri 8 AM–8 PM, Sat–Sun 9 AM–6 PM). {CLINIC_INFO.afterHoursNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CLINIC_INFO.emergencyPhoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#123F46] text-[#FAFAF6] hover:bg-[#1a555e] text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F19A83]" />
                Urgent Triage · {CLINIC_INFO.emergencyPhoneDisplay}
              </a>
              <a
                href={CLINIC_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-[#FAFAF6] text-[#123F46] border border-[#123F46]/20 hover:bg-[#DCEFEB] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Directions
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: LOCATION AND CONTACT */}
      <section className="py-20 lg:py-24 bg-[#FAFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#123F46]/75">Visit Our Hospital</p>
                <h2 className="font-display text-3xl font-bold text-[#123F46]">
                  Find Us in Portland
                </h2>
                <p className="text-sm text-[#253135]/80 leading-relaxed">
                  Step-free access, dedicated patient parking, and separate entrance pathways for anxious cats and dogs.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#123F46] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#123F46]">{CLINIC_INFO.addressLine1}</p>
                    <p className="text-[#253135]/75">{CLINIC_INFO.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#123F46] shrink-0" />
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-[#123F46] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#123F46] shrink-0" />
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="font-semibold text-[#123F46] hover:underline"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              <div className="bg-[#EEF1EF] rounded-2xl p-5 space-y-2 text-xs tabular-nums">
                {CLINIC_INFO.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <span className="font-medium text-[#253135]/75">{h.days}</span>
                    <span className="font-semibold text-[#123F46]">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="px-6 py-3 rounded-full bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Book Appointment
                </button>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#123F46]/20 text-[#123F46] hover:bg-[#DCEFEB] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InteractiveClinicMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
