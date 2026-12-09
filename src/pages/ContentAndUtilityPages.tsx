import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import { CLINIC_FAQS, CLINIC_INFO, HEALTH_ARTICLES } from '../data/clinicData';
import { AppointmentDraft, FAQItem, HealthArticle, RouteView } from '../types/clinic';
import { AppointmentForm } from '../components/booking/AppointmentForm';
import { InteractiveClinicMap } from '../components/contact/InteractiveClinicMap';

interface NavProps {
  onNavigate: (route: RouteView, id?: string) => void;
}

export const LibraryPage: React.FC<NavProps> = ({ onNavigate }) => {
  const categories: ('All' | HealthArticle['category'])[] = [
    'All',
    'Preventive Care',
    'Nutrition',
    'Dental Health',
    'Senior Care',
    'Urgent Signs',
  ];
  const [selectedCategory, setSelectedCategory] = useState<'All' | HealthArticle['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = HEALTH_ARTICLES.filter((a) => {
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4 max-w-3xl">
          <p className="text-sm font-medium text-[#123F46]/75">Veterinary Education Hub</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Pet Health Library
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">
            Evidence-based guides written and medically reviewed by our veterinary team to help you care confidently between clinic visits.
          </p>
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF1EF] rounded-2xl w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#123F46] text-[#FAFAF6]'
                    : 'text-[#253135]/75 hover:text-[#123F46]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#123F46]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search health topics..."
              aria-label="Search pet health articles"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#EEF1EF]/75 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-[#EEF1EF] rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#123F46]">
              No matching guides found
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="px-5 py-2 rounded-full bg-[#123F46] text-[#FAFAF6] text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-[#EEF1EF]/65 rounded-[1.75rem] border border-[#123F46]/10 p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#123F46]/70">
                    {article.category} · {article.publishedDate} · {article.readTime}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#123F46] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#253135]/80 leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#123F46]/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#253135]/70 truncate">{article.author}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123F46] hover:underline whitespace-nowrap shrink-0"
                  >
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ArticleDetailPage: React.FC<NavProps & { articleId: string }> = ({
  articleId,
  onNavigate,
}) => {
  const article = HEALTH_ARTICLES.find((a) => a.id === articleId) || HEALTH_ARTICLES[0];
  const related = HEALTH_ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pet Health Library
        </button>

        <header className="space-y-4 pb-8 border-b border-[#123F46]/12">
          <p className="text-xs font-medium text-[#123F46]/75">
            {article.category} · {article.publishedDate} · {article.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#123F46] leading-tight">
            {article.title}
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">{article.excerpt}</p>
          <p className="text-xs text-[#253135]/70 pt-1">
            Written by <span className="font-semibold text-[#123F46]">{article.author}</span> ·{' '}
            {article.reviewer}
          </p>
        </header>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#123F46]">{sec.heading}</h2>
              {sec.body.map((para) => (
                <p key={para} className="text-base text-[#253135]/85 leading-relaxed">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="bg-[#DCEFEB] rounded-[1.75rem] p-7 border border-[#123F46]/10 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#123F46]">Key Clinical Takeaways</h2>
          <ul className="space-y-2.5 text-sm text-[#253135]/85">
            {article.keyTakeaways.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#123F46] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Related Articles */}
        <div className="pt-8 border-t border-[#123F46]/12 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#123F46]">Related Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onNavigate('article-detail', rel.id)}
                className="text-left bg-[#EEF1EF]/70 rounded-2xl p-6 border border-[#123F46]/10 hover:bg-[#DCEFEB]/70 transition-colors space-y-2"
              >
                <p className="text-xs text-[#123F46]/70">
                  {rel.category} · {rel.readTime}
                </p>
                <p className="font-display text-base font-bold text-[#123F46]">{rel.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const BookingPage: React.FC<NavProps & { draft: AppointmentDraft }> = ({
  draft,
  onNavigate,
}) => {
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[#123F46]/75">Online Scheduling</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Book an Appointment
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">
            Reserve a consultation, vaccination visit, or diagnostic checkup with our Portland veterinary team. For immediate daytime urgent care, please call{' '}
            <a href={CLINIC_INFO.emergencyPhoneHref} className="font-semibold text-[#123F46] underline tabular-nums">
              {CLINIC_INFO.emergencyPhoneDisplay}
            </a>
            .
          </p>
        </div>

        <AppointmentForm initialDraft={draft} onNavigatePrivacy={() => onNavigate('privacy')} />
      </div>
    </div>
  );
};

export const ContactPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[#123F46]/75">Get in Touch</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Contact Linden Veterinary
          </h1>
          <p className="text-base text-[#253135]/80 leading-relaxed">
            Reach our client care desk by phone, WhatsApp, email, or message below. We respond to general inquiries within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#DCEFEB] rounded-[1.75rem] p-7 border border-[#123F46]/10 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#123F46] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#123F46]">{CLINIC_INFO.addressLine1}</p>
                  <p className="text-sm text-[#253135]/80">{CLINIC_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-[#123F46] shrink-0" />
                <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#123F46] tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-[#123F46] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="font-semibold text-[#123F46]">
                  {CLINIC_INFO.email}
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#123F46] text-[#FAFAF6] text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6E98B]" />
                  Message on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="px-5 py-2.5 rounded-full bg-[#D6E98B] text-[#123F46] text-xs font-semibold"
                >
                  Book Visit
                </button>
              </div>
            </div>

            {sent ? (
              <div className="bg-[#EEF1EF] rounded-[1.75rem] p-8 border border-[#123F46]/12 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#123F46]" />
                <h2 className="font-display text-xl font-bold text-[#123F46]">Message Sent</h2>
                <p className="text-sm text-[#253135]/80">
                  Thank you, {name}. Our care coordinators will reply to {email} shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleContact}
                className="bg-[#EEF1EF]/70 rounded-[1.75rem] p-7 border border-[#123F46]/10 space-y-4"
              >
                <h2 className="font-display text-xl font-bold text-[#123F46]">Send a Message</h2>
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF6] border border-[#123F46]/15 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF6] border border-[#123F46]/15 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold mb-1">
                    How can we help?
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF6] border border-[#123F46]/15 text-sm"
                  />
                </div>
                {error && <p className="text-xs text-[#B93822]">{error}</p>}
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#123F46] text-[#FAFAF6] text-sm font-semibold hover:bg-[#1a555e] transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-7">
            <InteractiveClinicMap />
          </div>
        </div>
      </div>
    </div>
  );
};

export const FaqsPage: React.FC<NavProps> = ({ onNavigate }) => {
  const categories: ('All' | FAQItem['category'])[] = [
    'All',
    'Appointments',
    'Vaccination',
    'General Consultation',
    'Pet Diagnostics',
    'Surgery',
    'Payments',
    'Emergency Care',
  ];
  const [selectedCat, setSelectedCat] = useState<'All' | FAQItem['category']>('All');
  const [openId, setOpenId] = useState<string | null>(CLINIC_FAQS[0].id);

  const visibleFaqs =
    selectedCat === 'All'
      ? CLINIC_FAQS
      : CLINIC_FAQS.filter((item) => item.category === selectedCat);

  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#123F46]/75">Helpful Answers</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#123F46]">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#253135]/80">
            Clear guidance on preparing for appointments, diagnostic workflows, vaccination standards, and urgent triage.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EEF1EF] rounded-2xl">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCat === cat
                  ? 'bg-[#123F46] text-[#FAFAF6]'
                  : 'text-[#253135]/75 hover:text-[#123F46]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[#123F46]/12 border-y border-[#123F46]/12">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#123F46]/65">{faq.category}</p>
                    <p className="font-display text-lg font-bold text-[#123F46]">{faq.question}</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#123F46] shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-[#253135]/85 leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-[#DCEFEB] rounded-[1.75rem] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#123F46]">
              Still have a question about your pet?
            </h2>
            <p className="text-sm text-[#253135]/80">
              Speak directly with our client care team or schedule a consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-full bg-[#123F46] text-[#FAFAF6] text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Contact Clinic
          </button>
        </div>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';
  return (
    <div className="pt-28 pb-20 bg-[#FAFAF6]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 pb-6 border-b border-[#123F46]/12">
          <p className="text-xs font-medium text-[#123F46]/70">Effective November 2026</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123F46]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base text-[#253135]/85 leading-relaxed">
            <p>
              {CLINIC_INFO.fullName} respects the privacy of every pet parent and safeguards contact and veterinary medical information submitted through our website and clinic intake systems.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              Information We Collect
            </h2>
            <p>
              When you request an appointment or send a care inquiry, we collect your name, phone number, email address, pet profile, and clinical notes solely to schedule veterinary services and coordinate medical records.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              How Information Is Used
            </h2>
            <p>
              We never sell or rent client information. Records are shared only with your authorization—for example, when coordinating specialist referrals, diagnostic laboratories, or pet insurance documentation.
            </p>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base text-[#253135]/85 leading-relaxed">
            <p>
              By scheduling appointments or reviewing educational materials provided by {CLINIC_INFO.fullName}, you acknowledge the following clinical service terms.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              Educational Content Disclaimer
            </h2>
            <p>
              Articles in our Pet Health Library offer general educational guidance and do not replace an in-person veterinary physical examination, diagnosis, or individualized treatment plan.
            </p>
            <h2 className="font-display text-xl font-bold text-[#123F46]">
              Appointments &amp; Cancellations
            </h2>
            <p>
              We kindly ask for at least 24 hours’ notice if you need to reschedule so another pet in need may use that consultation time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
