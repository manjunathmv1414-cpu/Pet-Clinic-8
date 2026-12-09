export type RouteView =
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'doctors'
  | 'facilities'
  | 'library'
  | 'article-detail'
  | 'book'
  | 'contact'
  | 'faqs'
  | 'privacy'
  | 'terms';

export type ServiceArtworkKey =
  | 'consultation'
  | 'vaccination'
  | 'diagnostics'
  | 'surgery'
  | 'dental'
  | 'dermatology'
  | 'nutrition'
  | 'emergency'
  | 'senior'
  | 'puppy-kitten';

export interface VeterinaryService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  category: 'Preventive' | 'Diagnostics & Medicine' | 'Surgery & Urgent' | 'Life Stage';
  artwork: ServiceArtworkKey;
  accentSurface: 'aqua' | 'lavender' | 'mist' | 'coral' | 'ocean';
  overview: string;
  whenNeeded: string[];
  whatToExpect: string[];
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  medicalNote: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface VeterinaryDoctor {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialization: string;
  experienceNote: string;
  bio: string;
  education: string;
  clinicalFocus: string[];
  languages: string[];
  portraitVariant: 'elena' | 'marcus' | 'amara' | 'julian';
  backdropTone: 'aqua' | 'lavender' | 'coral' | 'mist';
}

export interface FacilitySpace {
  id: string;
  name: string;
  wing: string;
  description: string;
  standards: string[];
  visualVariant: 'reception' | 'diagnostics' | 'consult' | 'surgery' | 'recovery' | 'feline';
  spanWide?: boolean;
}

export interface HealthArticle {
  id: string;
  title: string;
  category: 'Preventive Care' | 'Nutrition' | 'Dental Health' | 'Senior Care' | 'Urgent Signs';
  publishedDate: string;
  readTime: string;
  author: string;
  reviewer: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
}

export interface PetParentStory {
  id: string;
  petName: string;
  petSpecies: string;
  parentName: string;
  visitContext: string;
  quote: string;
  consentNote: string;
}

export interface FAQItem {
  id: string;
  category:
    | 'Appointments'
    | 'Vaccination'
    | 'General Consultation'
    | 'Pet Diagnostics'
    | 'Surgery'
    | 'Payments'
    | 'Emergency Care';
  question: string;
  answer: string;
}

export interface AppointmentDraft {
  serviceId?: string;
  doctorId?: string;
}
