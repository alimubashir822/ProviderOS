export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  coordinates: { lat: number; lng: number };
  hours: string;
  parkingInfo: string;
  phone: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  communication: number; // 1-5
  waitTime: number; // 1-5
  staff: number; // 1-5
  facility: number; // 1-5
}

export interface Provider {
  id: string;
  name: string;
  specialty: string;
  gender: 'female' | 'male' | 'other';
  experienceYears: number;
  education: string;
  certifications: string[];
  languages: string[];
  bio: string;
  rating: number;
  reviewsCount: number;
  insuranceAccepted: string[];
  telehealth: boolean;
  newPatients: boolean;
  clinicId: string;
  slots: string[]; // ISO string dates or custom time strings
  reputationInsights: {
    satisfactionRate: number;
    avgWaitTimeMinutes: number;
    summary: string;
    pros: string[];
  };
}

export interface Appointment {
  id: string;
  providerId: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  insuranceName: string;
  reason: string;
  dateTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
  type: 'telehealth' | 'in-person';
}

export interface Referral {
  id: string;
  fromProviderId: string;
  toProviderId: string;
  patientName: string;
  patientPhone: string;
  reason: string;
  status: 'pending' | 'accepted' | 'completed';
  date: string;
}

export const CLINICS: Record<string, Clinic> = {
  "c1": {
    id: "c1",
    name: "Dallas Dermatology & Skin Care Center",
    address: "8300 Walnut Hill Ln, Suite 200",
    city: "Dallas",
    state: "TX",
    zip: "75231",
    coordinates: { lat: 32.8824, lng: -96.7699 },
    hours: "Mon-Fri: 8:00 AM - 5:00 PM, Sat: 9:00 AM - 1:00 PM",
    parkingInfo: "Free surface parking & multi-level parking garage (validated)",
    phone: "(214) 555-0192"
  },
  "c2": {
    id: "c2",
    name: "Plano Premier Cardiology Group",
    address: "4708 Alliance Blvd, Pavillion I",
    city: "Plano",
    state: "TX",
    zip: "75093",
    coordinates: { lat: 33.0215, lng: -96.7912 },
    hours: "Mon-Fri: 8:30 AM - 4:30 PM",
    parkingInfo: "Valet parking available at entrance; self-parking garage attached",
    phone: "(972) 555-0143"
  },
  "c3": {
    id: "c3",
    name: "North Texas Mental Health & Counseling Associates",
    address: "2929 Central Expressway",
    city: "Dallas",
    state: "TX",
    zip: "75204",
    coordinates: { lat: 32.8091, lng: -96.7865 },
    hours: "Mon-Thu: 8:00 AM - 8:00 PM, Fri: 8:00 AM - 5:00 PM, Sat: 9:00 AM - 3:00 PM",
    parkingInfo: "Dedicated lot behind building. Wheelchair accessible",
    phone: "(214) 555-0177"
  },
  "c4": {
    id: "c4",
    name: "Fort Worth Family Pediatrics",
    address: "1400 8th Ave",
    city: "Fort Worth",
    state: "TX",
    zip: "76104",
    coordinates: { lat: 32.7357, lng: -97.3456 },
    hours: "Mon-Fri: 7:30 AM - 6:00 PM, Sat: 8:00 AM - 12:00 PM",
    parkingInfo: "Complimentary parking tokens provided for clinic lot",
    phone: "(817) 555-0128"
  },
  "c5": {
    id: "c5",
    name: "Metroplex Dental Care & Specialists",
    address: "3600 Gaston Ave, Plaza II",
    city: "Dallas",
    state: "TX",
    zip: "75246",
    coordinates: { lat: 32.7915, lng: -96.7758 },
    hours: "Mon-Fri: 8:00 AM - 5:00 PM, Sat: 9:00 AM - 2:00 PM",
    parkingInfo: "Garage parking, $3 with clinic stamp",
    phone: "(214) 555-0155"
  }
};

export const PROVIDERS: Provider[] = [
  {
    id: "p1",
    name: "Dr. Sarah Jenkins, MD",
    specialty: "Dermatology",
    gender: "female",
    experienceYears: 14,
    education: "UT Southwestern Medical School (MD), Residency at Stanford Health Care",
    certifications: ["Board Certified in Dermatology", "American Academy of Dermatology Fellow"],
    languages: ["English", "Spanish"],
    bio: "Dr. Jenkins specializes in clinical and cosmetic dermatology, with a focus on skin cancer screenings, acne treatments, and complex skin conditions. She believes in preventive care and patient-centered treatment plans.",
    rating: 4.85,
    reviewsCount: 124,
    insuranceAccepted: ["Aetna", "Blue Cross Blue Shield", "Cigna", "Medicare"],
    telehealth: true,
    newPatients: true,
    clinicId: "c1",
    slots: ["Tuesday 10:00 AM", "Tuesday 1:30 PM", "Wednesday 9:00 AM", "Thursday 3:00 PM", "Saturday 10:30 AM"],
    reputationInsights: {
      satisfactionRate: 97,
      avgWaitTimeMinutes: 8,
      summary: "Highly rated for skin cancer screenings and patient education. Patients describe her as highly empathetic and thorough.",
      pros: ["Quick check-in", "Thorough explanation of procedures", "Bilingual staff"]
    }
  },
  {
    id: "p2",
    name: "Dr. Marcus Vance, MD, FACC",
    specialty: "Cardiology",
    gender: "male",
    experienceYears: 18,
    education: "Harvard Medical School (MD), Fellowship at Johns Hopkins Medicine",
    certifications: ["Board Certified in Cardiovascular Disease", "American College of Cardiology Fellow"],
    languages: ["English"],
    bio: "Dr. Vance is a leader in preventive cardiology and non-invasive cardiovascular imaging. He has dedicated his career to helping patients manage hypertension, cholesterol, and coronary artery disease.",
    rating: 4.92,
    reviewsCount: 208,
    insuranceAccepted: ["Blue Cross Blue Shield", "UnitedHealthcare", "Aetna", "Humana"],
    telehealth: false,
    newPatients: true,
    clinicId: "c2",
    slots: ["Wednesday 11:00 AM", "Wednesday 2:00 PM", "Friday 9:30 AM", "Friday 1:00 PM"],
    reputationInsights: {
      satisfactionRate: 98,
      avgWaitTimeMinutes: 12,
      summary: "Recognized for clinical expertise and heart health optimization. Wait times are occasionally higher due to patient complexity.",
      pros: ["Exceptional clinical knowledge", "State-of-the-art diagnostic equipment", "Personable manner"]
    }
  },
  {
    id: "p3",
    name: "Dr. Elena Rostova, PsyD",
    specialty: "Psychiatry & Counseling",
    gender: "female",
    experienceYears: 9,
    education: "Columbia University (PsyD), Clinical Internship at NYU Langone",
    certifications: ["Licensed Clinical Psychologist", "Certified Cognitive Behavioral Therapist"],
    languages: ["English", "Russian"],
    bio: "Dr. Rostova offers cognitive behavioral therapy and psychiatric consultations for anxiety, depression, life transitions, and stress management. She provides both telehealth and in-person care.",
    rating: 4.79,
    reviewsCount: 86,
    insuranceAccepted: ["UnitedHealthcare", "Cigna", "Aetna", "Blue Cross Blue Shield"],
    telehealth: true,
    newPatients: true,
    clinicId: "c3",
    slots: ["Wednesday 4:00 PM", "Thursday 5:30 PM", "Saturday 11:00 AM", "Saturday 1:00 PM"],
    reputationInsights: {
      satisfactionRate: 95,
      avgWaitTimeMinutes: 3,
      summary: "Acclaimed for her compassionate online counseling sessions and flexible evening/weekend availability.",
      pros: ["Negligible wait time", "Comforting atmosphere", "Great telehealth interface"]
    }
  },
  {
    id: "p4",
    name: "Dr. Sanjay Patel, MD",
    specialty: "Pediatrics",
    gender: "male",
    experienceYears: 12,
    education: "Baylor College of Medicine (MD), Residency at Texas Children's Hospital",
    certifications: ["Board Certified in Pediatrics", "Fellow of the American Academy of Pediatrics"],
    languages: ["English", "Hindi", "Gujarati"],
    bio: "Dr. Patel loves working with children and their parents to ensure healthy development from infancy through adolescence. He specializes in childhood asthma management and developmental screening.",
    rating: 4.88,
    reviewsCount: 145,
    insuranceAccepted: ["Aetna", "Blue Cross Blue Shield", "UnitedHealthcare", "Medicaid"],
    telehealth: true,
    newPatients: true,
    clinicId: "c4",
    slots: ["Tuesday 8:30 AM", "Tuesday 11:00 AM", "Wednesday 3:30 PM", "Saturday 9:00 AM"],
    reputationInsights: {
      satisfactionRate: 96,
      avgWaitTimeMinutes: 10,
      summary: "Beloved by children and parents alike for his friendly, engaging approach. The clinic has a pediatric play area.",
      pros: ["Excellent kids play area", "Patient with questions", "Responsive phone nurse"]
    }
  },
  {
    id: "p5",
    name: "Dr. Chloe Moreau, DDS",
    specialty: "Dentistry",
    gender: "female",
    experienceYears: 10,
    education: "Texas A&M College of Dentistry (DDS)",
    certifications: ["American Dental Association Member", "Texas Dental Association Board"],
    languages: ["English", "French"],
    bio: "Dr. Moreau focuses on general, cosmetic, and restorative dentistry. She is passionate about creating bright, healthy smiles and making anxious patients feel safe and comfortable in the dentist chair.",
    rating: 4.81,
    reviewsCount: 92,
    insuranceAccepted: ["Cigna", "Aetna", "MetLife", "Delta Dental"],
    telehealth: false,
    newPatients: true,
    clinicId: "c5",
    slots: ["Thursday 9:00 AM", "Thursday 1:00 PM", "Friday 11:00 AM", "Saturday 12:00 PM"],
    reputationInsights: {
      satisfactionRate: 94,
      avgWaitTimeMinutes: 5,
      summary: "Highly recommended for cosmetic veneers and pain-free cavity fillings. Excellent for patients with dental anxiety.",
      pros: ["Extremely gentle", "Modern clinic rooms", "Clear cost explanations"]
    }
  }
];

export const REVIEWS: Record<string, Review[]> = {
  "p1": [
    {
      id: "r1",
      author: "Jane D.",
      rating: 5,
      date: "2026-06-15",
      comment: "Dr. Jenkins was extremely thorough. She answered all my questions about my eczema flare-ups and provided a detailed skin routine that worked within a week.",
      communication: 5,
      waitTime: 5,
      staff: 5,
      facility: 5
    },
    {
      id: "r2",
      author: "Robert M.",
      rating: 4,
      date: "2026-05-22",
      comment: "Great experience. The doctor was super knowledgeable. It took about 10 minutes past my appointment time to go in, but the care itself was fantastic.",
      communication: 4,
      waitTime: 4,
      staff: 5,
      facility: 4
    }
  ],
  "p2": [
    {
      id: "r3",
      author: "Charles K.",
      rating: 5,
      date: "2026-06-20",
      comment: "Dr. Vance literally saved my life by spotting a block early and outlining a clear path forward. He takes time to explain complex heart mechanics in plain terms.",
      communication: 5,
      waitTime: 4,
      staff: 5,
      facility: 5
    }
  ],
  "p3": [
    {
      id: "r4",
      author: "Alice L.",
      rating: 5,
      date: "2026-07-02",
      comment: "Her counseling sessions have been a game changer for my anxiety. Telehealth was seamless, and she is an incredibly active and supportive listener.",
      communication: 5,
      waitTime: 5,
      staff: 5,
      facility: 5
    }
  ]
};

// Initial lists stored in Memory/Localstorage simulation
export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    providerId: "p1",
    patientName: "John Doe",
    patientPhone: "555-0144",
    patientEmail: "john@example.com",
    insuranceName: "Aetna",
    reason: "Annual skin check and mole review",
    dateTime: "2026-07-14 at 10:00 AM",
    status: "confirmed",
    type: "in-person"
  },
  {
    id: "a2",
    providerId: "p3",
    patientName: "Jane Smith",
    patientPhone: "555-0988",
    patientEmail: "jane.smith@example.com",
    insuranceName: "Cigna",
    reason: "Stress consultation",
    dateTime: "2026-07-16 at 5:30 PM",
    status: "pending",
    type: "telehealth"
  }
];

export const INITIAL_REFERRALS: Referral[] = [
  {
    id: "ref1",
    fromProviderId: "p4", // Dr. Patel refers patient to Dr. Jenkins
    toProviderId: "p1",
    patientName: "Timmy Miller",
    patientPhone: "555-1234",
    reason: "Severe pediatric eczema and rash mapping",
    status: "pending",
    date: "2026-07-05"
  }
];
