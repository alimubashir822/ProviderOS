"use client";

import { use, useState, useEffect } from "react";
import { PROVIDERS, CLINICS, REVIEWS, Provider, Clinic, Review } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";
import { Star, ShieldCheck, MapPin, Calendar, Globe, Award, BookOpen, Clock, Heart, MessageSquare, ShieldAlert, BadgeDollarSign, Wand2, Check, Sparkles, Clipboard, HelpCircle } from "lucide-react";
import BookingDialog from "@/components/BookingDialog";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProviderProfilePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [provider, setProvider] = useState<Provider | null>(null);
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [showBooking, setShowBooking] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  // Insurance Intelligence state
  const [selectedInsurance, setSelectedInsurance] = useState("Aetna");
  const [copayEstimate, setCopayEstimate] = useState("$30 Co-pay");

  // AI Profile Builder Simulator state
  const [cvInput, setCvInput] = useState("");
  const [isGeneratingProfile, setIsGeneratingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  // Review Form state
  const [newAuthor, setNewAuthor] = useState("");
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [commRating, setCommRating] = useState(5);
  const [waitRating, setWaitRating] = useState(5);
  const [staffRating, setStaffRating] = useState(5);
  const [facRating, setFacRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const foundDoc = PROVIDERS.find((p) => p.id === id);
    if (foundDoc) {
      setProvider(foundDoc);
      setClinic(CLINICS[foundDoc.clinicId] || null);
      
      // Load reviews
      const storedReviews = localStorage.getItem(`carematch_reviews_${id}`);
      if (storedReviews) {
        setReviewsList(JSON.parse(storedReviews));
      } else {
        const defaultReviews = REVIEWS[id] || [];
        setReviewsList(defaultReviews);
        localStorage.setItem(`carematch_reviews_${id}`, JSON.stringify(defaultReviews));
      }
    }
  }, [id]);

  // Recalculate co-pay dynamically when insurance selection changes
  useEffect(() => {
    if (!provider) return;
    const isAccepted = provider.insuranceAccepted.includes(selectedInsurance);
    if (!isAccepted) {
      setCopayEstimate("$120 Estimated Out-of-Pocket (Out of Network)");
      return;
    }

    const copays: Record<string, string> = {
      "Aetna": "$30 Co-pay",
      "Blue Cross Blue Shield": "$25 Co-pay",
      "UnitedHealthcare": "$40 Co-pay",
      "Cigna": "$35 Co-pay",
      "Medicare": "$15 Co-pay"
    };

    setCopayEstimate(copays[selectedInsurance] || "$30 Co-pay");
  }, [selectedInsurance, provider]);

  if (!provider || !clinic) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 text-sm text-slate-500 font-semibold">
        Provider details not found.
      </div>
    );
  }

  // Handle AI CV generation simulator
  const handleAiProfileBuild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvInput.trim()) return;

    setIsGeneratingProfile(true);
    setProfileMessage("");

    setTimeout(() => {
      // Simulate adding a certification/skill parsed from text
      const mockParsedCert = "Board Certified in Advanced Patient Care Pathways";
      setProvider(prev => {
        if (!prev) return null;
        if (prev.certifications.includes(mockParsedCert)) return prev;
        return {
          ...prev,
          certifications: [...prev.certifications, mockParsedCert]
        };
      });
      setIsGeneratingProfile(false);
      setProfileMessage("AI successfully parsed CV! Added: 'Board Certified in Advanced Patient Care Pathways'");
      setCvInput("");
    }, 1500);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      comment: newComment,
      rating: newRating,
      date: new Date().toISOString().split("T")[0],
      communication: commRating,
      waitTime: waitRating,
      staff: staffRating,
      facility: facRating
    };

    const updated = [createdReview, ...reviewsList];
    setReviewsList(updated);
    localStorage.setItem(`carematch_reviews_${id}`, JSON.stringify(updated));

    // Dynamic rating adjustment
    const sum = updated.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = sum / updated.length;
    setProvider(prev => prev ? { ...prev, rating: avg, reviewsCount: updated.length } : null);

    setNewAuthor("");
    setNewComment("");
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  // 360 Profile Procedures Mock
  const proceduresMap: Record<string, string[]> = {
    "Dermatology": ["Skin cancer screenings", "Acne extraction & mapping", "Mole biopsies", "Cryotherapy"],
    "Cardiology": ["Echocardiograms", "Preventative EKG scans", "Valvular disease assessments", "Stress test checks"],
    "Psychiatry & Counseling": ["Cognitive Behavioral Therapy (CBT)", "Stress response analysis", "Depression screening", "Mindfulness training"],
    "Pediatrics": ["Developmental tracking", "Immunizations", "Childhood asthma checkups", "Annual physicals"],
    "Dentistry": ["Crown restorative procedures", "Cavity cleanings", "Teeth whitening", "Root canal checks"]
  };
  const procedures = proceduresMap[provider.specialty] || ["Consultations", "Preventative exams"];

  // Reviews 2.0 Patient Experience Score
  const experienceScores = [
    { label: "Communication Quality", score: 96 },
    { label: "Wait Time Trend Score", score: 88 },
    { label: "Staff Experience Quality", score: 92 },
    { label: "Appointment Booking Ease", score: 95 }
  ];

  // AI Patient Prep Assistant mock suggestions
  const prepAssistant = {
    documents: ["Insurance Card / Group Policy ID", "Current prescription list", "Past health files or lab test reports"],
    questions: [
      "Are there alternative treatment options or lifestyle shifts?",
      "Are there potential side effects from these plans?",
      "Should I schedule follow-up diagnostic imaging?"
    ],
    instructions: provider.specialty === "Dentistry" 
      ? "Avoid consuming sugary drinks 2 hours prior to the cleaning checkup."
      : "Bring comfort clothing in case diagnostic physical stress screening is required."
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 w-full flex-grow flex flex-col gap-8">
      {/* Back Link */}
      <Link href="/search" className="text-xs font-semibold text-teal-650 hover:underline flex items-center gap-1 self-start">
        ← Back to care journey results
      </Link>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start relative shadow-sm">
        <div className="relative">
          <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-2 border-teal-500/25 flex items-center justify-center font-extrabold text-teal-700 dark:text-teal-350 text-4xl shadow-inner">
            {provider.name.split(" ")[1]?.charAt(0) || "D"}
          </div>
          {provider.newPatients && (
            <span className="absolute -bottom-1.5 right-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-black uppercase tracking-wide border-2 border-white dark:border-slate-900">
              Accepting Patients
            </span>
          )}
        </div>

        <div className="flex-grow flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                {provider.name}
                <ShieldCheck className="h-6 w-6 text-teal-650 shrink-0" />
              </h1>
              <p className="text-sm font-bold text-teal-650 mt-1">{provider.specialty}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors ${
                  isFavorite ? "text-rose-500 border-rose-200 bg-rose-50/20" : "text-slate-500"
                }`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
              </button>
              <button
                onClick={() => setShowBooking(true)}
                className="px-6 py-2.5 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs transition-all shadow shadow-teal-500/10 cursor-pointer"
              >
                Book Appointment
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 mt-2">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold">
              <Star className="h-4 w-4 fill-current" />
              <span>{provider.rating.toFixed(2)}</span>
              <span className="text-slate-450 font-normal">({provider.reviewsCount} Patient Reviews)</span>
            </div>
            <span>•</span>
            <div>{provider.experienceYears} Years Exp</div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-slate-400" />
              <span>{clinic.city}, {clinic.state}</span>
            </div>
          </div>

          <div className="p-3 bg-teal-50/30 dark:bg-teal-950/20 rounded-xl border border-teal-100/50 dark:border-teal-900/30 text-xs text-teal-800 dark:text-teal-300">
            <span className="font-extrabold uppercase text-[9px] tracking-wide block text-teal-600 mb-0.5">AI Twin Profile Summary</span>
            {provider.reputationInsights.summary}
          </div>
        </div>
      </div>

      {/* Dynamic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column (2 grid cols on desktop) */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Provider 360 details */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-205 dark:border-slate-800 p-6 flex flex-col gap-5 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-850">
              Provider 360 Core Clinical Profile
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Professional details */}
              <div className="flex flex-col gap-4">
                <p className="font-bold text-xs text-teal-650 uppercase tracking-wide">1. Professional & Clinical Credentials</p>
                <div className="flex flex-col gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <div>
                    <span className="text-slate-400 font-semibold block">Education:</span>
                    {provider.education}
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block">Procedures & Treatments:</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {procedures.map(p => (
                        <span key={p} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-slate-300 font-medium">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Access metrics */}
              <div className="flex flex-col gap-4">
                <p className="font-bold text-xs text-teal-655 uppercase tracking-wide">2. Availability & Access Gaps</p>
                <div className="flex flex-col gap-2.5 text-xs text-slate-650 dark:text-slate-350">
                  <div className="flex justify-between border-b pb-1.5 border-slate-100 dark:border-slate-850">
                    <span className="text-slate-400 font-semibold">New Patient Intake:</span>
                    <span className="font-bold text-emerald-650">Open Availability</span>
                  </div>
                  <div className="flex justify-between border-b pb-1.5 border-slate-100 dark:border-slate-850">
                    <span className="text-slate-400 font-semibold">Avg Consultation Response:</span>
                    <span className="font-bold">2 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Telehealth Slots:</span>
                    <span className="font-bold text-teal-605">{provider.telehealth ? "Available" : "Not Offered"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Reviews 2.0 (Experience scores) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-205 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-teal-650" />
              Patient Experience Score™ (Reviews 2.0)
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
              {experienceScores.map((scoreItem) => (
                <div key={scoreItem.label} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20">
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-700 dark:text-slate-300">{scoreItem.label}</span>
                    <span className="text-teal-650 font-bold">{scoreItem.score}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${scoreItem.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Patient Preparation Assistant */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-teal-100 dark:border-slate-850 p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2 text-teal-700 dark:text-teal-400">
              <Sparkles className="h-4.5 w-4.5 animate-pulse" />
              AI Patient Preparation Assistant
            </h3>
            <p className="text-[10px] text-slate-400 leading-relaxed">Prepare for your consult. Complete these steps and review these questions to maximize your appointment time.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
              <div className="flex flex-col gap-2">
                <p className="text-[10px] uppercase font-black tracking-wide text-slate-400 flex items-center gap-1.5">
                  <Clipboard className="h-3.5 w-3.5 text-teal-600" />
                  Required Intake Checklist
                </p>
                <ul className="space-y-1.5 mt-1">
                  {prepAssistant.documents.map((docItem, idx) => (
                    <li key={idx} className="text-xs flex gap-2 items-center text-slate-600 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                      {docItem}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-[10px] uppercase font-black tracking-wide text-slate-400 flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5 text-teal-600" />
                  Recommended Questions to Ask
                </p>
                <ul className="space-y-1.5 mt-1">
                  {prepAssistant.questions.map((qItem, idx) => (
                    <li key={idx} className="text-xs italic text-slate-655 dark:text-slate-400 leading-normal">
                      &ldquo;{qItem}&rdquo;
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-full border-t border-slate-100 dark:border-slate-850 pt-3">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Special Instructions</span>
                <p className="text-xs text-slate-650 mt-1 dark:text-slate-300">{prepAssistant.instructions}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar insurance engine & cv parsing) */}
        <div className="flex flex-col gap-6">
          {/* Insurance Intelligence Engine */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-205 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <BadgeDollarSign className="h-4.5 w-4.5 text-teal-650" />
              Insurance Intelligence Engine
            </h3>
            
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-black tracking-wider mb-2">Select Your Plan</label>
              <select
                value={selectedInsurance}
                onChange={(e) => setSelectedInsurance(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 dark:bg-slate-900"
              >
                <option value="Aetna">Aetna</option>
                <option value="Blue Cross Blue Shield">Blue Cross Blue Shield</option>
                <option value="UnitedHealthcare">UnitedHealthcare</option>
                <option value="Cigna">Cigna</option>
                <option value="Medicare">Medicare</option>
                <option value="MetLife">MetLife (Out of Network)</option>
              </select>
            </div>

            <div className="p-3.5 rounded-xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100/50 dark:border-teal-900/50 flex flex-col gap-1">
              <span className="text-[10px] text-teal-800 dark:text-teal-355 font-extrabold uppercase">Coverage Estimation</span>
              <span className="text-sm font-black text-teal-700 dark:text-teal-300 mt-1">{copayEstimate}</span>
              <span className="text-[9px] text-slate-500 mt-1">Based on {selectedInsurance} contract rates for {provider.specialty} consultations.</span>
            </div>
          </div>

          {/* AI Profile Builder Simulator (for providers) */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-205 dark:border-slate-800 p-6 flex flex-col gap-4 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Wand2 className="h-4.5 w-4.5 text-teal-650" />
              AI Profile Builder
            </h3>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              <strong>Provider Admin:</strong> Paste a CV summary or clinical webpage URL below to parse new board certifications instantly.
            </p>

            <form onSubmit={handleAiProfileBuild} className="flex flex-col gap-3">
              <textarea
                required
                value={cvInput}
                onChange={(e) => setCvInput(e.target.value)}
                placeholder="e.g. Board Certified in Advanced Patient Care Pathways at UT Dallas, 2026..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 min-h-[70px]"
              />

              {profileMessage && (
                <p className="text-[10px] text-emerald-700 bg-emerald-50 border p-2 rounded">
                  {profileMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isGeneratingProfile}
                className="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-850 dark:hover:bg-slate-750 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isGeneratingProfile ? "AI Parsing..." : "Parse CV Credentials"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {showBooking && (
        <BookingDialog
          provider={provider}
          clinic={clinic}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}
