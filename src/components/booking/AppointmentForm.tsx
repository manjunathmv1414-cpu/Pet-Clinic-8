import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { VETERINARY_DOCTORS, VETERINARY_SERVICES } from '../../data/clinicData';
import { AppointmentDraft } from '../../types/clinic';

interface AppointmentFormProps {
  initialDraft?: AppointmentDraft;
  compact?: boolean;
  onNavigatePrivacy?: () => void;
}

interface BookingFormState {
  parentName: string;
  phone: string;
  email: string;
  petName: string;
  petType: 'Dog' | 'Cat' | 'Small Companion';
  serviceId: string;
  doctorId: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consent: boolean;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  initialDraft,
  compact = false,
  onNavigatePrivacy,
}) => {
  const [form, setForm] = useState<BookingFormState>({
    parentName: '',
    phone: '',
    email: '',
    petName: '',
    petType: 'Dog',
    serviceId: initialDraft?.serviceId || VETERINARY_SERVICES[0].id,
    doctorId: initialDraft?.doctorId || 'any',
    preferredDate: '',
    preferredTime: '10:00 AM',
    message: '',
    consent: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialDraft?.serviceId || initialDraft?.doctorId) {
      setForm((prev) => ({
        ...prev,
        serviceId: initialDraft.serviceId || prev.serviceId,
        doctorId: initialDraft.doctorId || prev.doctorId,
      }));
    }
  }, [initialDraft]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (!form.parentName.trim()) nextErrors.parentName = 'Please enter your full name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.petName.trim()) nextErrors.petName = 'Please enter your pet’s name.';
    if (!form.preferredDate) nextErrors.preferredDate = 'Please select a preferred date.';
    if (!form.consent) nextErrors.consent = 'Please acknowledge our clinic privacy notice.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = `LV-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const selectedService = VETERINARY_SERVICES.find((s) => s.id === form.serviceId);
  const selectedDoctor = VETERINARY_DOCTORS.find((d) => d.id === form.doctorId);

  if (submittedRef) {
    return (
      <div className="bg-[#FAFAF6] rounded-[1.75rem] p-6 sm:p-10 border border-[#123F46]/15 space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#D6E98B] text-[#123F46]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#123F46]/70 tabular-nums">
            Request Reference · {submittedRef}
          </p>
          <h3 className="font-display text-2xl font-bold text-[#123F46]">
            Appointment Request Received for {form.petName}
          </h3>
          <p className="text-sm text-[#253135]/80 leading-relaxed">
            Thank you, {form.parentName}. Our care coordinators will confirm your exact suite time by phone or email at{' '}
            <span className="font-medium text-[#123F46]">{form.email}</span> shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#123F46]/10 text-sm">
          <div>
            <p className="text-xs text-[#253135]/60">Requested Service</p>
            <p className="font-semibold text-[#123F46]">{selectedService?.title}</p>
          </div>
          <div>
            <p className="text-xs text-[#253135]/60">Preferred Clinician</p>
            <p className="font-semibold text-[#123F46]">
              {selectedDoctor ? selectedDoctor.name : 'First Available Veterinarian'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#253135]/60">Date &amp; Time</p>
            <p className="font-semibold text-[#123F46] tabular-nums">
              {form.preferredDate} · {form.preferredTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#253135]/60">Companion</p>
            <p className="font-semibold text-[#123F46]">
              {form.petName} ({form.petType})
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setForm((prev) => ({ ...prev, petName: '', message: '' }));
            }}
            className="px-5 py-2.5 rounded-full text-sm font-semibold bg-[#123F46] text-[#FAFAF6] hover:bg-[#19535c] transition-colors"
          >
            Schedule Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#FAFAF6] rounded-[1.75rem] border border-[#123F46]/12 ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      } space-y-5`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-parent-name" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Pet Parent Name *
          </label>
          <input
            id="booking-parent-name"
            type="text"
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            placeholder="Claire Henderson"
            className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6] transition-colors"
          />
          {errors.parentName && <p className="mt-1 text-xs text-[#B93822]">{errors.parentName}</p>}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(503) 555-0142"
            className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] tabular-nums focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6] transition-colors"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#B93822]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-email" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Email Address *
          </label>
          <input
            id="booking-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="claire@example.com"
            className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6] transition-colors"
          />
          {errors.email && <p className="mt-1 text-xs text-[#B93822]">{errors.email}</p>}
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3">
            <label htmlFor="booking-pet-name" className="block text-xs font-semibold text-[#253135] mb-1.5">
              Pet Name *
            </label>
            <input
              id="booking-pet-name"
              type="text"
              value={form.petName}
              onChange={(e) => setForm({ ...form, petName: e.target.value })}
              placeholder="Barnaby"
              className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6] transition-colors"
            />
            {errors.petName && <p className="mt-1 text-xs text-[#B93822]">{errors.petName}</p>}
          </div>

          <div className="col-span-2">
            <label htmlFor="booking-pet-type" className="block text-xs font-semibold text-[#253135] mb-1.5">
              Species
            </label>
            <select
              id="booking-pet-type"
              value={form.petType}
              onChange={(e) =>
                setForm({ ...form, petType: e.target.value as BookingFormState['petType'] })
              }
              className="w-full px-3 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Small Companion">Other</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-service" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Required Service
          </label>
          <select
            id="booking-service"
            value={form.serviceId}
            onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
          >
            {VETERINARY_SERVICES.map((srv) => (
              <option key={srv.id} value={srv.id}>
                {srv.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-doctor" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Preferred Veterinarian
          </label>
          <select
            id="booking-doctor"
            value={form.doctorId}
            onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
          >
            <option value="any">First Available Veterinarian</option>
            {VETERINARY_DOCTORS.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.credentials})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-date" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Preferred Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#123F46]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="booking-date"
              type="date"
              min="2026-11-18"
              value={form.preferredDate}
              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] tabular-nums focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
            />
          </div>
          {errors.preferredDate && <p className="mt-1 text-xs text-[#B93822]">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor="booking-time" className="block text-xs font-semibold text-[#253135] mb-1.5">
            Preferred Window
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-[#123F46]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="booking-time"
              value={form.preferredTime}
              onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] tabular-nums focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
            >
              <option value="08:30 AM">Morning · 08:30 AM – 11:30 AM</option>
              <option value="12:00 PM">Midday · 12:00 PM – 03:00 PM</option>
              <option value="03:30 PM">Afternoon · 03:30 PM – 06:00 PM</option>
              <option value="06:15 PM">Evening · 06:15 PM – 07:45 PM</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="booking-message" className="block text-xs font-semibold text-[#253135] mb-1.5">
          Notes for Our Care Team
        </label>
        <textarea
          id="booking-message"
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share symptoms, vaccine history, or comfort preferences (e.g. quiet feline entrance)."
          className="w-full px-4 py-3 rounded-xl bg-[#EEF1EF]/70 border border-[#123F46]/15 text-sm text-[#253135] focus:outline-none focus:border-[#123F46] focus:bg-[#FAFAF6]"
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-2.5 text-xs text-[#253135]/80 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 rounded border-[#123F46]/30 text-[#123F46] focus:ring-[#123F46]"
          />
          <span>
            I consent to Linden Veterinary storing these details solely to coordinate my pet’s appointment under our{' '}
            {onNavigatePrivacy ? (
              <button
                type="button"
                onClick={onNavigatePrivacy}
                className="underline font-medium text-[#123F46] hover:text-[#1d5e68]"
              >
                Privacy Policy
              </button>
            ) : (
              'Privacy Policy'
            )}
            .
          </span>
        </label>
        {errors.consent && <p className="text-xs text-[#B93822]">{errors.consent}</p>}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="px-7 py-3.5 rounded-full text-sm font-semibold bg-[#D6E98B] text-[#123F46] hover:bg-[#cae078] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F46]"
        >
          Book Your Visit
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#253135]/65">
          <ShieldCheck className="w-4 h-4 text-[#123F46]" />
          No upfront payment required to request a slot
        </span>
      </div>
    </form>
  );
};
