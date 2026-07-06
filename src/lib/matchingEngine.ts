import { PROVIDERS, CLINICS, Provider, Clinic } from "./mockData";

export interface MatchResult {
  provider: Provider;
  clinic: Clinic;
  score: number; // percentage match
  matchReasons: string[];
  explanation: string;
}

export function matchProviders(query: string): MatchResult[] {
  const normalizedQuery = query.toLowerCase();

  return PROVIDERS.map(provider => {
    const clinic = CLINICS[provider.clinicId];
    let score = 50; // base score for relevance
    const matchReasons: string[] = [];

    // 1. Specialty matching
    let specialtyMatched = false;
    const specialtyKeywords: Record<string, string[]> = {
      "Dermatology": ["dermatologist", "derm", "skin", "acne", "rash", "mole", "dermatology"],
      "Cardiology": ["cardiologist", "heart", "cardiology", "hypertension", "cardio", "chest pain"],
      "Psychiatry & Counseling": ["therapist", "psychiatry", "psychologist", "counseling", "counselor", "mental health", "anxiety", "depression", "stress"],
      "Pediatrics": ["pediatrician", "pediatrics", "child", "baby", "kid", "pediatric"],
      "Dentistry": ["dentist", "dentistry", "teeth", "tooth", "cavity", "clean", "dental"]
    };

    const keywords = specialtyKeywords[provider.specialty] || [];
    for (const kw of keywords) {
      if (normalizedQuery.includes(kw)) {
        score += 25;
        specialtyMatched = true;
        matchReasons.push(`Matches search for ${provider.specialty}`);
        break;
      }
    }

    // 2. Insurance matching
    let insuranceMatched = false;
    for (const insurance of provider.insuranceAccepted) {
      if (normalizedQuery.includes(insurance.toLowerCase())) {
        score += 15;
        insuranceMatched = true;
        matchReasons.push(`Accepts your insurance: ${insurance}`);
      }
    }

    // 3. Location/City matching
    if (normalizedQuery.includes(clinic.city.toLowerCase())) {
      score += 15;
      matchReasons.push(`Located in your preferred area: ${clinic.city}`);
    }

    // 4. Gender matching
    if (normalizedQuery.includes("female") || normalizedQuery.includes("woman") || normalizedQuery.includes("she") || normalizedQuery.includes("her")) {
      if (provider.gender === "female") {
        score += 10;
        matchReasons.push("Matches your female provider preference");
      }
    } else if (normalizedQuery.includes("male") || normalizedQuery.includes("man") || normalizedQuery.includes("he") || normalizedQuery.includes("him")) {
      if (provider.gender === "male") {
        score += 10;
        matchReasons.push("Matches your male provider preference");
      }
    }

    // 5. Language matching
    for (const lang of provider.languages) {
      if (lang !== "English" && normalizedQuery.includes(lang.toLowerCase())) {
        score += 10;
        matchReasons.push(`Speaks ${lang}`);
      }
    }

    // 6. Availability / Saturday matching
    if (normalizedQuery.includes("saturday") || normalizedQuery.includes("weekend")) {
      const hasSaturday = provider.slots.some(slot => slot.toLowerCase().includes("saturday"));
      if (hasSaturday) {
        score += 10;
        matchReasons.push("Has Saturday appointments available");
      }
    }

    // Cap score at 100
    const finalScore = Math.min(score, 100);

    // Build natural-sounding explanation
    let explanation = `Dr. ${provider.name.split(',')[0].replace('Dr. ', '')} is a high-match provider `;
    if (specialtyMatched) {
      explanation += `focusing on ${provider.specialty}. `;
    } else {
      explanation += `specializing in ${provider.specialty}. `;
    }
    if (insuranceMatched) {
      explanation += `They are in-network with your insurance. `;
    }
    explanation += `Located at ${clinic.name} in ${clinic.city}, they have ${provider.slots.length} open slots this week.`;

    return {
      provider,
      clinic,
      score: finalScore,
      matchReasons,
      explanation
    };
  })
  .filter(item => {
    // If the query specifies a specialty, filter out non-matching specialties to keep results highly relevant
    const specialties = ["dermatology", "dermatologist", "cardiology", "cardiologist", "therapist", "psychiatry", "pediatrician", "pediatrics", "dentist", "dentistry"];
    const queryHasSpecialty = specialties.some(sp => normalizedQuery.includes(sp));
    if (queryHasSpecialty) {
      const specialtyKeywordsMap: Record<string, string[]> = {
        "Dermatology": ["dermatology", "dermatologist", "skin"],
        "Cardiology": ["cardiology", "cardiologist", "heart"],
        "Psychiatry & Counseling": ["therapist", "psychiatry", "psychologist", "counseling", "mental", "anxiety", "depression"],
        "Pediatrics": ["pediatrician", "pediatrics", "child", "kid"],
        "Dentistry": ["dentist", "dentistry", "teeth", "dental"]
      };
      const providerSpecialtyKeywords = specialtyKeywordsMap[item.provider.specialty] || [];
      return providerSpecialtyKeywords.some((kw: string) => normalizedQuery.includes(kw));
    }
    return true;
  })
  .sort((a, b) => b.score - a.score);
}
