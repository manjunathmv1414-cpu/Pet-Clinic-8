import {
  FAQItem,
  FacilitySpace,
  HealthArticle,
  PetParentStory,
  VeterinaryDoctor,
  VeterinaryService,
} from '../types/clinic';

export const CLINIC_INFO = {
  name: 'Linden Veterinary',
  fullName: 'Linden Veterinary Hospital & Preventive Care',
  tagline: 'The Future of Compassionate Veterinary Care',
  phoneDisplay: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  emergencyPhoneDisplay: '(503) 555-0199',
  emergencyPhoneHref: 'tel:+15035550199',
  whatsappHref: 'https://wa.me/15035550194?text=Hello%20Linden%20Veterinary%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment.',
  email: 'care@lindenveterinary.com',
  addressLine1: '418 Linden Grove Avenue, Suite 100',
  addressLine2: 'Portland, OR 97205',
  directionsHref: 'https://maps.google.com/?q=418+Linden+Grove+Ave+Portland+OR+97205',
  hours: [
    { days: 'Monday – Friday', time: '08:00 AM – 08:00 PM' },
    { days: 'Saturday – Sunday', time: '09:00 AM – 06:00 PM' },
    { days: 'Same-Day Urgent Triage', time: 'During all open hospital hours' },
  ],
  afterHoursNote:
    'For life-threatening emergencies outside hospital hours, our triage line connects pet parents directly to our partner 24-hour critical care center 12 minutes away.',
};

export const TRUST_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Fear-Free Clinical Handling',
    detail: 'Separate canine and feline acoustic lounges with gentle, low-stress examination protocols.',
  },
  {
    index: '02',
    title: 'In-House Diagnostic Lab',
    detail: 'Digital radiography, point-of-care ultrasound, and hematology panels reviewed on site.',
  },
  {
    index: '03',
    title: 'Board-Guided Standards',
    detail: 'Evidence-based protocols led by residency-trained internal medicine and surgical specialists.',
  },
  {
    index: '04',
    title: 'Tailored Wellness Plans',
    detail: 'Individualized vaccination, nutrition, and preventive schedules adapted to life stage.',
  },
];

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    id: 'general-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    shortDescription:
      'Thorough nose-to-tail physical examinations, behavioral review, and preventive wellness planning in calm, unhurried suites.',
    category: 'Preventive',
    artwork: 'consultation',
    accentSurface: 'aqua',
    overview:
      'Every annual or semi-annual wellness visit establishes a clear baseline for your companion’s cardiovascular, respiratory, musculoskeletal, and metabolic health.',
    whenNeeded: [
      'Annual wellness checkups for adult dogs and cats',
      'Subtle shifts in appetite, thirst, energy, or sleep patterns',
      'Second-opinion reviews for ongoing chronic care',
      'Pre-travel health certificates and baseline screenings',
    ],
    whatToExpect: [
      'Unhurried 30- to 45-minute consultation with your assigned DVM',
      'Species-specific examination rooms designed to minimize sensory stress',
      'Written wellness summary and personalized home-care guidance',
    ],
    processSteps: [
      {
        step: '01',
        title: 'History & Lifestyle Review',
        detail: 'We review diet, daily exercise, home environment, and any recent behavioral changes.',
      },
      {
        step: '02',
        title: 'Complete Physical Assessment',
        detail: 'Auscultation of heart and lungs, abdominal palpation, coat, eyes, ears, and oral check.',
      },
      {
        step: '03',
        title: 'Tailored Action Plan',
        detail: 'Clear next steps covering preventive screening, nutrition adjustments, or follow-up testing.',
      },
    ],
    medicalNote:
      'Regular wellness examinations allow clinicians to detect subtle murmurs, dental lesions, or weight trends well before outward discomfort appears.',
    faqs: [
      {
        question: 'How long is a standard consultation?',
        answer: 'Standard wellness and medical consultations are scheduled for 30 to 45 minutes so you never feel rushed.',
      },
      {
        question: 'Can I request the same veterinarian for follow-up visits?',
        answer: 'Yes. Continuity of care is a core priority, and you can select your preferred doctor when booking.',
      },
    ],
  },
  {
    id: 'vaccination-preventive',
    number: '02',
    title: 'Vaccination & Preventive Care',
    shortDescription:
      'Evidence-based immunization schedules, titer discussions, and year-round parasite protection customized to local risk.',
    category: 'Preventive',
    artwork: 'vaccination',
    accentSurface: 'lavender',
    overview:
      'Preventive immunization protects dogs and cats against serious infectious illnesses while avoiding unnecessary over-vaccination through individualized risk assessment.',
    whenNeeded: [
      'Initial puppy and kitten immunization series',
      'Adult booster updates (Rabies, DHPP, Leptospirosis, Bordetella, FVRCP)',
      'Year-round heartworm, flea, tick, and intestinal parasite prevention',
      'Boarding, daycare, or travel compliance updates',
    ],
    whatToExpect: [
      'Lifestyle and exposure screening before any vaccine is selected',
      'Pre-vaccine physical examination to confirm your pet is healthy enough for immunization',
      'Digital immunization certificate delivered directly after your appointment',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Risk & Exposure Profile',
        detail: 'Evaluating outdoor trails, boarding frequency, indoor/outdoor cat habits, and regional vectors.',
      },
      {
        step: '02',
        title: 'Wellness Check & Immunization',
        detail: 'Gentle administration using fine-gauge needles and comfort-focused distraction techniques.',
      },
      {
        step: '03',
        title: 'Digital Recall Scheduling',
        detail: 'Automated calendar reminders aligned with 1-year or 3-year booster intervals.',
      },
    ],
    medicalNote:
      'Vaccines are only administered after a veterinarian confirms normal temperature and healthy lymph node and cardiopulmonary status.',
    faqs: [
      {
        question: 'Do indoor-only cats still need vaccinations?',
        answer: 'Core vaccines such as Rabies and FVRCP remain important for indoor cats due to accidental escapes, vector entry, or clinic stays.',
      },
      {
        question: 'Can vaccines be spaced across visits for sensitive pets?',
        answer: 'Yes. For smaller dogs or pets with prior mild sensitivity, our doctors routinely split vaccine visits.',
      },
    ],
  },
  {
    id: 'diagnostics-lab',
    number: '03',
    title: 'Pet Diagnostics & Laboratory Testing',
    shortDescription:
      'On-site hematology, biochemistry panels, digital radiography, and point-of-care ultrasound for timely clinical answers.',
    category: 'Diagnostics & Medicine',
    artwork: 'diagnostics',
    accentSurface: 'mist',
    overview:
      'Accurate diagnosis begins with high-resolution imaging and reliable laboratory biomarkers. Our in-house diagnostic wing minimizes waiting while maintaining strict quality control.',
    whenNeeded: [
      'Unexplained lethargy, vomiting, weight loss, or coughing',
      'Pre-anesthetic organ screening prior to surgery or dentistry',
      'Orthopedic lameness assessment via low-dose digital X-rays',
      'Chronic endocrine or renal monitoring',
    ],
    whatToExpect: [
      'Low-stress blood draw techniques and padded imaging tables',
      'Same-day in-house CBC, chemistry, and urinalysis results for acute cases',
      'Direct image walk-through with your veterinarian',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Targeted Diagnostic Selection',
        detail: 'Recommending only the panels or imaging views required to answer clinical questions.',
      },
      {
        step: '02',
        title: 'Gentle Acquisition',
        detail: 'Quiet imaging room with warm positioning cushions and minimal restraint.',
      },
      {
        step: '03',
        title: 'Doctor Review & Explanation',
        detail: 'Transparent walkthrough of every lab value and radiograph so you understand the findings.',
      },
    ],
    medicalNote:
      'Complex cytology, histopathology, and specialist echocardiograms are coordinated seamlessly with board-certified diagnostic partners.',
    faqs: [
      {
        question: 'How soon do bloodwork results return?',
        answer: 'In-house urgent panels are typically reviewed within 20–30 minutes; reference lab specialty panels take 24–72 hours.',
      },
    ],
  },
  {
    id: 'veterinary-surgery',
    number: '04',
    title: 'Veterinary Surgery',
    shortDescription:
      'Soft-tissue procedures, spay/neuter, mass removals, and dedicated multi-parameter anesthesia monitoring.',
    category: 'Surgery & Urgent',
    artwork: 'surgery',
    accentSurface: 'ocean',
    overview:
      'Our sterile surgical theater combines modern anesthesia protocols, individualized pain management, and dedicated licensed veterinary technicians monitoring every patient from induction through wake-up.',
    whenNeeded: [
      'Elective spay and neuter procedures tailored to breed maturity',
      'Skin or subcutaneous mass biopsy and excision',
      'Gastrointestinal foreign-body removal and bladder stone surgery',
      'Wound reconstruction and laceration repair',
    ],
    whatToExpect: [
      'Pre-surgical blood screening and individualized anesthetic protocol',
      'Continuous ECG, capnography, blood pressure, and thermal support',
      'Structured discharge consultation and multimodal home pain control',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Pre-Operative Assessment',
        detail: 'Morning admission exam, blood chemistry verification, and IV catheter placement.',
      },
      {
        step: '02',
        title: 'Monitored Sterile Procedure',
        detail: 'Dedicated anesthetist monitors vitals continuously throughout surgery.',
      },
      {
        step: '03',
        title: 'Warm Recovery & Follow-Up',
        detail: 'One-on-one recovery monitoring, phone update after waking, and post-op recheck included.',
      },
    ],
    medicalNote:
      'Every surgical patient receives preemptive analgesia and tailored post-operative comfort protocols.',
    faqs: [
      {
        question: 'Will my pet stay overnight after routine surgery?',
        answer: 'Most soft-tissue procedures allow same-evening discharge once your pet is comfortably awake and walking.',
      },
    ],
  },
  {
    id: 'dental-care',
    number: '05',
    title: 'Dental Care & Oral Surgery',
    shortDescription:
      'Comprehensive oral exams, ultrasonic scaling, polishing, and full-mouth digital dental radiography.',
    category: 'Diagnostics & Medicine',
    artwork: 'dental',
    accentSurface: 'aqua',
    overview:
      'Periodontal disease affects the majority of adult dogs and cats beneath the gumline. Professional dental care protects comfort, oral structures, and systemic health.',
    whenNeeded: [
      'Persistent bad breath, tartar buildup, or red gums',
      'Reluctance to chew hard kibble or dropping food',
      'Fractured teeth or feline tooth resorption screening',
      'Annual preventive dental prophylaxis',
    ],
    whatToExpect: [
      'Full-mouth dental X-rays to evaluate tooth roots hidden below the gumline',
      'Safe general anesthesia with airway protection and warmed IV fluids',
      'Before-and-after oral charting shared at discharge',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Awake Oral Evaluation',
        detail: 'Preliminary periodontal grading and pre-anesthetic bloodwork review.',
      },
      {
        step: '02',
        title: 'Radiography & Ultrasonic Cleaning',
        detail: 'Subgingival scaling, enamel polishing, and targeted extraction only if clinically indicated.',
      },
      {
        step: '03',
        title: 'Home Oral Care Plan',
        detail: 'Practical brushing guidance and VOHC-accepted home hygiene recommendations.',
      },
    ],
    medicalNote:
      'Non-anesthetic dental cleanings cannot examine or treat painful disease below the gumline; all hospital dental procedures use safe, monitored anesthesia.',
    faqs: [
      {
        question: 'Why are dental X-rays necessary during a cleaning?',
        answer: 'Over half of a tooth’s structure sits beneath the gumline; radiography detects hidden root abscesses and resorptive lesions.',
      },
    ],
  },
  {
    id: 'dermatology-skin',
    number: '06',
    title: 'Dermatology & Skin Treatment',
    shortDescription:
      'Targeted diagnostics and relief protocols for allergies, recurrent ear infections, and dermatological conditions.',
    category: 'Diagnostics & Medicine',
    artwork: 'dermatology',
    accentSurface: 'lavender',
    overview:
      'Chronic itching, paw licking, and recurring ear discomfort impact quality of life. We investigate underlying allergic, parasitic, or endocrine drivers rather than masking symptoms.',
    whenNeeded: [
      'Seasonal or year-round scratching, licking, or hot spots',
      'Recurrent otitis (head shaking, ear odor, redness)',
      'Patchy hair loss, scaling, or skin pigment changes',
      'Suspected food sensitivities requiring elimination trials',
    ],
    whatToExpect: [
      'In-clinic ear cytology and skin scrapings reviewed under the microscope',
      'Targeted topical, biological, or dietary management plans',
      'Clear flare-up prevention calendar',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Microscopic Cytology',
        detail: 'Identifying yeast, bacterial overgrowth, or mites during the initial appointment.',
      },
      {
        step: '02',
        title: 'Root-Cause Investigation',
        detail: 'Differentiating environmental atopy, flea allergy, and food triggers.',
      },
      {
        step: '03',
        title: 'Long-Term Comfort Plan',
        detail: 'Safe, evidence-based itch relief and ear maintenance routines.',
      },
    ],
    medicalNote:
      'Consistent ear and barrier skin care reduces repeat antibiotic courses and improves sleep for both pet and parent.',
    faqs: [
      {
        question: 'Can food allergies be diagnosed with a single blood test?',
        answer: 'A supervised 8-week novel or hydrolyzed protein diet trial remains the gold standard for confirming food-responsive dermatitis.',
      },
    ],
  },
  {
    id: 'nutrition-wellness',
    number: '07',
    title: 'Pet Nutrition & Wellness',
    shortDescription:
      'Caloric assessments, weight-management coaching, and therapeutic diets for renal, GI, and metabolic support.',
    category: 'Preventive',
    artwork: 'nutrition',
    accentSurface: 'mist',
    overview:
      'Balanced nutrition shapes mobility, coat quality, digestive health, and longevity. Our team provides practical, science-backed dietary guidance tailored to your pet’s exact body condition.',
    whenNeeded: [
      'Healthy weight loss or lean muscle maintenance',
      'Sensitive digestion, food intolerances, or picky appetite',
      'Therapeutic nutritional management for kidney, urinary, or heart conditions',
      'Growth-stage feeding calculations for large-breed puppies',
    ],
    whatToExpect: [
      '9-point Body Condition Score (BCS) and Muscle Condition Score evaluation',
      'Exact daily kilocalorie and treat-budget calculations',
      'Gradual transition schedules that protect digestive comfort',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Nutritional History Audit',
        detail: 'Reviewing primary diets, toppers, chews, and daily caloric intake.',
      },
      {
        step: '02',
        title: 'Caloric & Macro Prescription',
        detail: 'Calculating resting and daily energy targets based on ideal body weight.',
      },
      {
        step: '03',
        title: 'Weight Check-Ins',
        detail: 'Complimentary nurse weigh-ins every 4 weeks to track steady, safe progress.',
      },
    ],
    medicalNote:
      'Dietary recommendations align with WSAVA global nutrition guidelines and peer-reviewed clinical evidence.',
    faqs: [
      {
        question: 'Do you help evaluate home-cooked pet diets?',
        answer: 'Yes. We review recipes for micronutrient gaps and partner with board-certified veterinary nutritionists when formulating complete homemade plans.',
      },
    ],
  },
  {
    id: 'emergency-care',
    number: '08',
    title: 'Emergency & Urgent Veterinary Care',
    shortDescription:
      'Rapid daytime triage, stabilization, oxygen therapy, IV fluids, and urgent toxin or trauma intervention.',
    category: 'Surgery & Urgent',
    artwork: 'emergency',
    accentSurface: 'coral',
    overview:
      'When unexpected illness or injury strikes during hospital hours, our triage team prioritizes immediate stabilization, clear communication, and rapid diagnostic support.',
    whenNeeded: [
      'Accidental ingestion of chocolate, grapes, xylitol, lilies, or medications',
      'Sudden respiratory distress, collapse, or repeated vomiting',
      'Lacerations, bite wounds, or acute inability to walk',
      'Urinary straining or suspected obstruction in cats and dogs',
    ],
    whatToExpect: [
      'Immediate veterinary nurse triage upon arrival or phone call ahead',
      'Dedicated stabilization bay with oxygen, warming, and monitoring',
      'Transparent cost estimates before non-resuscitative procedures',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Phone Alert & Rapid Triage',
        detail: 'Call our urgent line so our treatment team prepares stabilization equipment before you arrive.',
      },
      {
        step: '02',
        title: 'Immediate Stabilization',
        detail: 'Airway, breathing, circulation, and pain relief addressed within minutes.',
      },
      {
        step: '03',
        title: 'Diagnostic & Transfer Coordination',
        detail: 'Focused imaging/labs or seamless warm transfer if overnight ICU hospitalization is required.',
      },
    ],
    medicalNote:
      'Linden Veterinary provides urgent triage and emergency stabilization throughout all open hospital hours (8:00 AM–8:00 PM weekdays, 9:00 AM–6:00 PM weekends). Overnight critical care is coordinated with our 24/7 partner specialty center.',
    faqs: [
      {
        question: 'Should I call before bringing an urgent case?',
        answer: 'Calling ahead allows our triage nurses to clear a treatment table and guide safe transport, though walk-in emergencies during open hours are always triaged immediately.',
      },
    ],
  },
  {
    id: 'senior-pet-care',
    number: '09',
    title: 'Senior Pet Healthcare',
    shortDescription:
      'Bi-annual wellness screening, osteoarthritis mobility support, cognitive care, and gentle chronic disease management.',
    category: 'Life Stage',
    artwork: 'senior',
    accentSurface: 'aqua',
    overview:
      'As dogs and cats enter their senior years (typically age 7+, or 5+ for giant breeds), proactive screening every six months helps preserve comfort, mobility, and joy.',
    whenNeeded: [
      'Stiffness rising after rest or hesitation with stairs and jumping',
      'Increased thirst, nighttime pacing, or changes in litter-box habits',
      'Routine 6-month senior blood, urine, and blood pressure panels',
      'Quality-of-life planning and multimodal pain management',
    ],
    whatToExpect: [
      'Non-slip examination mats and gentle joint-friendly handling',
      'Blood pressure checks alongside kidney, thyroid, and liver screening',
      'Multimodal osteoarthritis options combining joint diets, physical exercises, and targeted therapy',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Mobility & Comfort Scoring',
        detail: 'Assessing gait, muscle mass, spinal comfort, and home environment ergonomics.',
      },
      {
        step: '02',
        title: 'Senior Biomarker Panel',
        detail: 'Baseline hematology, renal markers, thyroid levels, and systolic blood pressure.',
      },
      {
        step: '03',
        title: 'Comfort-First Care Plan',
        detail: 'Regular check-ins designed to keep your senior companion active and pain-free.',
      },
    ],
    medicalNote:
      'Subtle arthritis in cats often presents as reduced jumping or matted fur rather than obvious limping.',
    faqs: [
      {
        question: 'Why are senior checkups recommended every six months?',
        answer: 'Pets age several human-equivalent years in twelve months; semi-annual visits catch renal or thyroid shifts early when dietary or medical adjustments work best.',
      },
    ],
  },
  {
    id: 'puppy-kitten-care',
    number: '10',
    title: 'Puppy & Kitten Care',
    shortDescription:
      'Early-life wellness visits, growth tracking, parasite screening, socialization guidance, and nutrition foundations.',
    category: 'Life Stage',
    artwork: 'puppy-kitten',
    accentSurface: 'lavender',
    overview:
      'The first six months shape lifelong confidence at the vet as well as physical development. We make early visits positive, gentle, and deeply informative for pet parents.',
    whenNeeded: [
      'First wellness visit within days of welcoming a new puppy or kitten',
      'Scheduled 3- to 4-week immunization and deworming series',
      'Microchipping, nutritional planning, and house-training advice',
      'Spay/neuter timing discussions tailored to adult breed size',
    ],
    whatToExpect: [
      'Positive treat-assisted examinations so your young pet enjoys clinic visits',
      'Congenital check (heart murmur, umbilical hernia, deciduous teeth, joints)',
      'Clear milestone roadmap through 12 months of age',
    ],
    processSteps: [
      {
        step: '01',
        title: 'First-Visit Baseline',
        detail: 'Weight check, fecal parasite screening, and congenital physical examination.',
      },
      {
        step: '02',
        title: 'Staged Immunization Series',
        detail: 'Timed maternal-antibody transition boosters every 3–4 weeks until 16 weeks.',
      },
      {
        step: '03',
        title: 'Adolescent Transition',
        detail: 'Microchip registration, adult diet transition, and maturity checkup.',
      },
    ],
    medicalNote:
      'Bringing favorite treats and a familiar blanket helps build lifelong calm veterinary associations from visit one.',
    faqs: [
      {
        question: 'When should a newly adopted puppy or kitten have their first exam?',
        answer: 'We recommend an initial wellness visit within 3 to 5 days of adoption to review prior records and establish a preventive schedule.',
      },
    ],
  },
];

export const VETERINARY_DOCTORS: VeterinaryDoctor[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    credentials: 'DVM, DACVIM (SAIM)',
    role: 'Medical Director & Internal Medicine Specialist',
    specialization: 'Small Animal Internal Medicine & Diagnostics',
    experienceNote: '14 years in clinical practice',
    bio: 'Dr. Vance leads diagnostic and internal medicine care at Linden Veterinary, focusing on complex endocrine, gastrointestinal, and senior feline medicine with transparent family communication.',
    education: 'DVM, University of California, Davis · Residency in Small Animal Internal Medicine',
    clinicalFocus: [
      'Endocrine & Renal Medicine',
      'Abdominal Ultrasonography',
      'Senior Feline Wellness',
    ],
    languages: ['English', 'Spanish'],
    portraitVariant: 'elena',
    backdropTone: 'aqua',
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'DVM, DACVS-SA',
    role: 'Lead Veterinary Surgeon',
    specialization: 'Soft-Tissue Surgery & Minimally Invasive Care',
    experienceNote: '11 years in surgical practice',
    bio: 'Board-certified in small animal surgery, Dr. Chen oversees our surgical theater, prioritizing tissue-respecting techniques, multimodal analgesia, and rapid, comfortable recovery.',
    education: 'DVM, Cornell University · Surgical Residency, Colorado State University',
    clinicalFocus: [
      'Soft-Tissue & Reconstructive Surgery',
      'Laparoscopic Procedures',
      'Perioperative Pain Management',
    ],
    languages: ['English', 'Mandarin'],
    portraitVariant: 'marcus',
    backdropTone: 'mist',
  },
  {
    id: 'dr-amara-patel',
    name: 'Dr. Amara Patel',
    credentials: 'DVM, Fear-Free Certified',
    role: 'Head of Preventive & Feline Care',
    specialization: 'Preventive Wellness, Dermatology & Feline Medicine',
    experienceNote: '9 years in companion animal practice',
    bio: 'Dr. Patel designs our low-stress feline pathways and preventive life-stage programs, helping anxious pets and first-time pet parents feel calm and supported during every exam.',
    education: 'DVM, University of Pennsylvania · Fear-Free Elite Veterinary Certification',
    clinicalFocus: [
      'Feline-Friendly Preventive Care',
      'Dermatology & Allergy Management',
      'Puppy & Kitten Foundations',
    ],
    languages: ['English', 'Gujarati'],
    portraitVariant: 'amara',
    backdropTone: 'lavender',
  },
  {
    id: 'dr-julian-brooks',
    name: 'Dr. Julian Brooks',
    credentials: 'DVM, AVDC Fellow Track',
    role: 'Dentistry & Urgent Care Clinician',
    specialization: 'Veterinary Dentistry & Daytime Urgent Triage',
    experienceNote: '8 years in clinical & emergency medicine',
    bio: 'Dr. Brooks combines clinical expertise in oral surgery and periodontal care with calm, decisive stabilization for urgent daytime presentations.',
    education: 'DVM, Washington State University · Rotating Small Animal Medicine & Surgery Internship',
    clinicalFocus: [
      'Full-Mouth Dental Radiography',
      'Oral Surgery & Periodontics',
      'Daytime Urgent Stabilization',
    ],
    languages: ['English'],
    portraitVariant: 'julian',
    backdropTone: 'coral',
  },
];

export const FACILITY_SPACES: FacilitySpace[] = [
  {
    id: 'reception-lounge',
    name: 'Separated Arrival & Acoustic Lounge',
    wing: 'Front Pavilion',
    description:
      'Dedicated canine and feline waiting zones separated by sound-dampening acoustic oak panels, natural daylight, and elevated cat carrier perches.',
    standards: ['Separate Dog & Cat Zones', 'Natural Daylight Architecture', 'Non-Slip Flooring'],
    visualVariant: 'reception',
    spanWide: true,
  },
  {
    id: 'diagnostic-suite',
    name: 'Digital Imaging & In-House Lab',
    wing: 'Diagnostics Wing',
    description:
      'Low-dose digital radiography, point-of-care ultrasound, and automated hematology analyzers providing rapid clinical data during your visit.',
    standards: ['Digital Radiography', 'Ultrasound Suite', 'On-Site Hematology'],
    visualVariant: 'diagnostics',
  },
  {
    id: 'feline-suite',
    name: 'Feline-Dedicated Consultation Suites',
    wing: 'Calm Care Wing',
    description:
      'Quiet examination rooms free from canine scents, outfitted with pheromone diffusers, warm examination cushions, and soft lighting.',
    standards: ['Species-Isolated Wing', 'Pheromone Calming', 'Soft-Touch Tables'],
    visualVariant: 'feline',
  },
  {
    id: 'consultation-room',
    name: 'Canine Wellness Suites',
    wing: 'Primary Care Wing',
    description:
      'Spacious floor-level and hydraulic examination suites allowing large dogs to be assessed comfortably on cushioned mats without lifting stress.',
    standards: ['Floor-Level Exam Mats', 'Quiet Ventilation', 'Family Seating'],
    visualVariant: 'consult',
  },
  {
    id: 'surgical-theater',
    name: 'Positive-Pressure Surgical Theater',
    wing: 'Surgical Wing',
    description:
      'Sterile operating suite equipped with multiparameter anesthesia monitoring, heated surgical tables, and dedicated dental radiography.',
    standards: ['HEPA Positive Pressure', 'Multiparameter Vitals', 'Thermal Warming'],
    visualVariant: 'surgery',
    spanWide: true,
  },
  {
    id: 'recovery-sanctuary',
    name: 'Quiet Recovery Sanctuary',
    wing: 'In-Patient Care',
    description:
      'Glass-fronted, climate-controlled recovery suites within direct sightlines of our nursing team for attentive post-anesthetic wake-up.',
    standards: ['Continuous Nursing Sightline', 'Warming Suites', 'Quiet Sound Control'],
    visualVariant: 'recovery',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'essential-vaccinations-dogs-cats',
    title: 'Essential Vaccinations for Dogs and Cats: A Life-Stage Guide',
    category: 'Preventive Care',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    author: 'Dr. Amara Patel, DVM',
    reviewer: 'Reviewed by Dr. Elena Vance, DVM, DACVIM',
    excerpt:
      'Understanding core versus lifestyle-based vaccines helps pet parents build safe, effective immunity from puppy and kittenhood through senior years.',
    sections: [
      {
        heading: 'Core vs. Lifestyle Immunizations',
        body: [
          'Veterinary guidelines distinguish between core vaccines—recommended for all dogs and cats regardless of lifestyle—and lifestyle (non-core) vaccines selected based on geography, outdoor habits, and social contact.',
          'For dogs, core protection includes Rabies and DHPP (distemper, hepatitis, parvovirus, and parainfluenza). Depending on local trails, water exposure, or boarding plans, your veterinarian may also discuss Leptospirosis or Bordetella.',
          'For cats, core protection centers on FVRCP (feline viral rhinotracheitis, calicivirus, and panleukopenia) alongside Rabies, with FeLV advised for kittens and cats with outdoor access.',
        ],
      },
      {
        heading: 'Why Timing Matters in Early Life',
        body: [
          'Puppies and kittens receive temporary maternal antibodies through nursing, which gradually decline between 6 and 16 weeks of age. Staged boosters ensure reliable protection as maternal immunity wanes.',
        ],
      },
    ],
    keyTakeaways: [
      'A physical exam always precedes vaccination to confirm healthy immune readiness.',
      'Adult booster intervals vary between 1 and 3 years depending on vaccine type and local regulations.',
      'Bring prior adoption or breeder records to avoid duplicate dosing.',
    ],
  },
  {
    id: 'signs-pet-needs-vet-attention',
    title: 'Subtle Signs Your Dog or Cat May Need Veterinary Attention',
    category: 'Urgent Signs',
    publishedDate: 'October 2026',
    readTime: '4 min read',
    author: 'Dr. Julian Brooks, DVM',
    reviewer: 'Reviewed by Dr. Elena Vance, DVM, DACVIM',
    excerpt:
      'Companion animals naturally mask discomfort. Recognizing quiet changes in hydration, posture, and litter-box habits supports earlier intervention.',
    sections: [
      {
        heading: 'Behavioral Changes That Signal Discomfort',
        body: [
          'Cats rarely vocalize mild pain; instead, they may hide beneath furniture, stop jumping onto favorite window perches, or groom less along their lower back.',
          'Dogs may show subtle soreness by lagging behind on familiar walks, licking a specific joint repeatedly, or shifting posture before lying down.',
        ],
      },
      {
        heading: 'When to Seek Same-Day Evaluation',
        body: [
          'Repeated vomiting, labored breathing at rest, pale gums, sudden abdominal swelling, or straining in the litter box warrant immediate phone triage with our veterinary team.',
        ],
      },
    ],
    keyTakeaways: [
      'Track normal resting breathing rate (typically under 30 breaths per minute during sleep).',
      'Sudden increases in water consumption merit a screening urinalysis and blood panel.',
      'Straining to urinate—especially in male cats—is always an urgent emergency.',
    ],
  },
  {
    id: 'understanding-preventive-healthcare',
    title: 'Understanding Preventive Pet Healthcare Beyond Annual Shots',
    category: 'Preventive Care',
    publishedDate: 'September 2026',
    readTime: '6 min read',
    author: 'Dr. Elena Vance, DVM, DACVIM',
    reviewer: 'Reviewed by Dr. Marcus Chen, DVM, DACVS',
    excerpt:
      'True preventive medicine pairs physical exams with baseline bloodwork, parasite screening, and body condition tracking to catch trends early.',
    sections: [
      {
        heading: 'The Value of Healthy Baseline Lab Values',
        body: [
          'Every healthy dog and cat has a slightly unique biochemical normal. Recording kidney, liver, and red blood cell baselines during healthy adulthood gives clinicians clear comparison points years later.',
          'When subtle shifts occur, comparing today’s panel against your pet’s personal baseline allows much earlier nutritional or medical adjustments.',
        ],
      },
    ],
    keyTakeaways: [
      'Annual wellness visits include cardiac auscultation, dental grading, and weight checks.',
      'Year-round parasite prevention protects pets and household members alike.',
      'Semi-annual exams are recommended once pets reach senior life stages.',
    ],
  },
  {
    id: 'healthy-nutrition-dogs-cats',
    title: 'Healthy Nutrition for Dogs and Cats: Practical Evidence-Based Basics',
    category: 'Nutrition',
    publishedDate: 'September 2026',
    readTime: '5 min read',
    author: 'Dr. Amara Patel, DVM',
    reviewer: 'Reviewed by Dr. Elena Vance, DVM, DACVIM',
    excerpt:
      'Evaluating complete-and-balanced nutrition labels, portion sizing, and why cats and dogs have distinct metabolic requirements.',
    sections: [
      {
        heading: 'Evaluating Nutritional Adequacy',
        body: [
          'Look for an AAFCO nutritional adequacy statement matching your pet’s life stage (growth, adult maintenance, or all life stages) and manufacturers that employ full-time veterinary nutritionists.',
          'Treats should make up no more than 10% of daily caloric intake so essential vitamins and minerals remain properly balanced.',
        ],
      },
    ],
    keyTakeaways: [
      'Cats are obligate carnivores requiring dietary taurine, arachidonic acid, and preformed vitamin A.',
      'Measure dry kibble with an accurate gram scale or calibrated cup rather than eyeballing.',
      'Transition new diets gradually over 7 days to protect gut microbiota.',
    ],
  },
  {
    id: 'dental-care-tips-for-pets',
    title: 'Dental Care Tips for Pets: Protecting Comfort Below the Gumline',
    category: 'Dental Health',
    publishedDate: 'August 2026',
    readTime: '4 min read',
    author: 'Dr. Julian Brooks, DVM',
    reviewer: 'Reviewed by Dr. Marcus Chen, DVM, DACVS',
    excerpt:
      'How gentle daily brushing, VOHC-accepted chews, and periodic professional dental cleanings prevent silent oral pain.',
    sections: [
      {
        heading: 'Starting a Low-Stress Brushing Routine',
        body: [
          'Use poultry- or seafood-flavored enzymatic pet toothpaste—never human toothpaste, which contains fluoride and occasionally xylitol.',
          'Spend the first week simply letting your dog or cat lick toothpaste from a finger before introducing a soft-bristled veterinary brush along the outer cheek teeth.',
        ],
      },
    ],
    keyTakeaways: [
      'Bad breath is an early sign of plaque biofilm and gingival inflammation, not normal aging.',
      'Look for the Veterinary Oral Health Council (VOHC) seal on dental chews and water additives.',
      'Avoid hard antlers or weight-bearing bones that commonly fracture premolar teeth.',
    ],
  },
  {
    id: 'caring-for-senior-pets',
    title: 'Caring for Senior Pets: Supporting Mobility, Sleep, and Organ Health',
    category: 'Senior Care',
    publishedDate: 'August 2026',
    readTime: '5 min read',
    author: 'Dr. Elena Vance, DVM, DACVIM',
    reviewer: 'Reviewed by Dr. Amara Patel, DVM',
    excerpt:
      'Small home modifications, targeted joint support, and 6-month wellness screenings help senior dogs and cats thrive gracefully.',
    sections: [
      {
        heading: 'Simple Home Adjustments That Preserve Independence',
        body: [
          'Adding non-slip runners over hardwood floors, low-entry litter boxes for arthritic cats, and raised food bowls relieves joint strain during everyday routines.',
          'Keep mental enrichment gentle and engaging through scent games and short, frequent walks rather than exhausting weekend hikes.',
        ],
      },
    ],
    keyTakeaways: [
      'Monitor muscle mass over the spine and hind legs alongside body weight.',
      'Modern targeted therapies can significantly ease osteoarthritis discomfort.',
      'Consistent hydration supports healthy senior kidney function.',
    ],
  },
];

export const PET_PARENT_STORIES: PetParentStory[] = [
  {
    id: 'story-barnaby',
    petName: 'Barnaby',
    petSpecies: 'Golden Retriever, 8 yrs',
    parentName: 'Claire H.',
    visitContext: 'Senior Wellness & Mobility Care',
    quote:
      'Dr. Vance took forty minutes to walk us through Barnaby’s joint exam and lab panels line by line. For the first time, Barnaby walked straight into the exam room calmly without pulling back.',
    consentNote: 'Shared with client permission · Verified clinic visit',
  },
  {
    id: 'story-miso',
    petName: 'Miso',
    petSpecies: 'Domestic Shorthair Cat, 4 yrs',
    parentName: 'David & Priya K.',
    visitContext: 'Feline Dental & Preventive Care',
    quote:
      'Having a separate cat waiting lounge made all the difference for Miso. Dr. Patel showed us his dental X-rays before and after, and his recovery by that evening was seamless.',
    consentNote: 'Shared with client permission · Verified clinic visit',
  },
  {
    id: 'story-pippa',
    petName: 'Pippa',
    petSpecies: 'Cavalier Spaniel, 14 wks',
    parentName: 'Hannah R.',
    visitContext: 'Puppy Immunization Series',
    quote:
      'The team turned Pippa’s first vaccine visits into treat-filled confidence builders. We left each appointment with clear growth notes and zero guesswork about her nutrition.',
    consentNote: 'Shared with client permission · Verified clinic visit',
  },
  {
    id: 'story-oliver',
    petName: 'Oliver',
    petSpecies: 'Labrador Mix, 6 yrs',
    parentName: 'Thomas M.',
    visitContext: 'Soft-Tissue Surgery',
    quote:
      'When Oliver needed a mass removal, Dr. Chen explained the anesthetic plan before surgery and called the moment Oliver woke up comfortably. Truly attentive care.',
    consentNote: 'Shared with client permission · Verified clinic visit',
  },
];

export const CLINIC_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How far in advance should I book a routine wellness visit?',
    answer:
      'For routine wellness and vaccination visits, booking 3 to 5 days ahead gives you the widest choice of times and preferred doctors. Same-day slots are held daily for pets feeling unwell.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'What should I bring to our first appointment at Linden Veterinary?',
    answer:
      'Please bring any previous vaccination records, current medications or supplements, a fresh fecal sample if requested, and your pet’s favorite treats or blanket.',
  },
  {
    id: 'faq-3',
    category: 'Vaccination',
    question: 'How do you decide which vaccines my pet actually needs?',
    answer:
      'Every vaccine recommendation begins with an individual lifestyle assessment—covering boarding, hiking trails, indoor/outdoor access, and travel—paired with core medical guidelines.',
  },
  {
    id: 'faq-4',
    category: 'General Consultation',
    question: 'Do dogs and cats share the same waiting area?',
    answer:
      'No. Our front pavilion separates canine and feline guests into acoustically buffered lounges, and cats are escorted directly into feline-isolated exam suites.',
  },
  {
    id: 'faq-5',
    category: 'Pet Diagnostics',
    question: 'Are bloodwork and X-rays completed on site?',
    answer:
      'Yes. Our in-house diagnostic suite performs hematology, biochemistry, urinalysis, cytology, digital X-rays, and point-of-care ultrasound on site for prompt answers.',
  },
  {
    id: 'faq-6',
    category: 'Surgery',
    question: 'What safety monitoring is used during surgery and dental procedures?',
    answer:
      'Every anesthetized patient receives pre-op blood screening, IV fluid support, active warming, and continuous ECG, blood pressure, oxygen, and CO2 monitoring by a dedicated veterinary technician.',
  },
  {
    id: 'faq-7',
    category: 'Payments',
    question: 'What payment methods and pet insurance options do you accept?',
    answer:
      'We accept major debit and credit cards, contactless mobile pay, and CareCredit. We provide itemized medical invoices and digital medical notes for direct submission to all pet insurance providers.',
  },
  {
    id: 'faq-8',
    category: 'Emergency Care',
    question: 'How do you handle urgent situations and after-hours emergencies?',
    answer:
      'We provide urgent stabilization and triage throughout all open hospital hours (Mon–Fri 8 AM–8 PM, Sat–Sun 9 AM–6 PM). After hours, our emergency phone line connects you immediately to our partner 24-hour critical care hospital.',
  },
];
