"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PROVIDERS, CLINICS, Provider } from "@/lib/mockData";
import { Sparkles, Send, Brain, Compass, ArrowRight, Video, Calendar, ShieldCheck, ClipboardCheck } from "lucide-react";
import BookingDialog from "@/components/BookingDialog";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  carePath?: {
    steps: { label: string; desc: string }[];
  };
  careGaps?: string[];
  matchedDoctors?: string[]; // Provider IDs
}

export default function CareNavigatorPage() {
  const { addAppointment } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m1",
      sender: "ai",
      text: "Hello! I am your Care Navigator. Describe your symptoms or healthcare needs, and I'll map out a care path and match you with the right specialist."
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Patient Intake Modal State
  const [activeIntakeDoc, setActiveIntakeDoc] = useState<Provider | null>(null);
  const [showIntakeModal, setShowIntakeModal] = useState(false);
  const [symptomDuration, setSymptomDuration] = useState("Under a week");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [showBookingDialog, setShowBookingDialog] = useState(false);

  const sampleQuestions = [
    "I have frequent chest pains and shortness of breath.",
    "My teenager is struggling with anxiety and stress.",
    "I have a strange mole on my back that has changed color.",
    "Looking for a family pediatrician who speaks Hindi."
  ];

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSend
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Simulate AI response based on queries
    setTimeout(() => {
      const normalized = textToSend.toLowerCase();
      let responseText = "I understand you are seeking guidance. Based on your description, you should start with a clinical assessment.";
      
      let carePathSteps = [
        { label: "Step 1: Primary Consult", desc: "General screening of symptoms." },
        { label: "Step 2: Referral Mapping", desc: "Coordinating with in-network care providers." },
        { label: "Step 3: Treatment Plan", desc: "Implementation of therapies." }
      ];
      let matchedDocs: string[] = [];
      let careGaps: string[] = [];

      if (normalized.includes("chest") || normalized.includes("heart") || normalized.includes("cardio") || normalized.includes("shortness")) {
        responseText = "Chest pain and shortness of breath require immediate specialist review. I recommend consulting a cardiologist to evaluate cardiovascular functions. Here is your suggested care pathway:";
        carePathSteps = [
          { label: "Step 1: Clinical Assessment", desc: "Primary care review of blood pressure and respiration." },
          { label: "Step 2: Cardiology Specialist", desc: "Detailed heart health evaluation." },
          { label: "Step 3: EKG / Imaging", desc: "Non-invasive cardiovascular diagnostic scanning." },
          { label: "Step 4: Therapy Plan", desc: "Medication control and heart rehab programs." }
        ];
        careGaps = ["Cardiovascular Rehab Program enrollment suggested", "Daily sodium & blood pressure tracker logs needed"];
        matchedDocs = ["p2"]; // Dr. Vance
      } else if (normalized.includes("anxiety") || normalized.includes("stress") || normalized.includes("depress") || normalized.includes("mental")) {
        responseText = "Anxiety and stress are managed effectively through cognitive therapies. Consulting a clinical psychologist or psychiatrist is highly recommended. Here is a care roadmap:";
        carePathSteps = [
          { label: "Step 1: Intake Consultation", desc: "Discussion of psychological history." },
          { label: "Step 2: Psychiatric Evaluation", desc: "Formal diagnosis and medication matching if appropriate." },
          { label: "Step 3: CBT Sessions", desc: "Cognitive Behavioral Therapy session sequences." }
        ];
        careGaps = ["Stress Management & Meditation workshops recommended"];
        matchedDocs = ["p3"]; // Dr. Rostova
      } else if (normalized.includes("mole") || normalized.includes("skin") || normalized.includes("acne") || normalized.includes("eczema")) {
        responseText = "Changes in moles require visual dermatological mapping. A dermatologist specializes in testing and treatment of skin abnormalities. Here is the recommended care pathway:";
        carePathSteps = [
          { label: "Step 1: Visual Screening", desc: "Full-body mapping of skin patterns." },
          { label: "Step 2: Biopsy Procedures", desc: "Surgical collection of dermal tissue checks." },
          { label: "Step 3: Recovery & Treatment", desc: "Application of targeted topical treatments." }
        ];
        careGaps = ["Dermal preventative checks & UV exposure guidelines review"];
        matchedDocs = ["p1"]; // Dr. Jenkins
      } else if (normalized.includes("pediatrician") || normalized.includes("kid") || normalized.includes("child") || normalized.includes("hindi")) {
        responseText = "A general pediatrician handles youth checkups, vaccinations, and growth assessments. Here is the general care pathway:";
        carePathSteps = [
          { label: "Step 1: Pediatric Checkup", desc: "Physical growth measurements and vital updates." },
          { label: "Step 2: Milestone Screening", desc: "Evaluating developmental milestones." },
          { label: "Step 3: Immunization Plan", desc: "Administering scheduled pediatric vaccines." }
        ];
        careGaps = ["Nutritional guidelines and physical growth tracking tools suggested"];
        matchedDocs = ["p4"]; // Dr. Sanjay Patel
      } else if (normalized.includes("dentist") || normalized.includes("teeth") || normalized.includes("tooth")) {
        responseText = "Dental health concerns, cavities, and hygiene screening are addressed by general or restorative dentists. Suggested care pathway:";
        carePathSteps = [
          { label: "Step 1: Hygiene Consult", desc: "Assessing teeth plaques and dental pockets." },
          { label: "Step 2: Cavity Treatment", desc: "Pain-free composite restoration fillings." },
          { label: "Step 3: Fluoride Plan", desc: "Applying protective coatings." }
        ];
        careGaps = ["Semiannual cleanings check reminder setup"];
        matchedDocs = ["p5"]; // Dr. Chloe Moreau
      }

      const aiMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: "ai",
        text: responseText,
        carePath: { steps: carePathSteps },
        careGaps: careGaps.length > 0 ? careGaps : undefined,
        matchedDoctors: matchedDocs
      };

      setMessages((prev) => [...prev, userMsg.sender === "user" ? userMsg : prev[prev.length - 1], aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const startPatientIntake = (doc: Provider) => {
    setActiveIntakeDoc(doc);
    setShowIntakeModal(true);
  };

  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowIntakeModal(false);
    setShowBookingDialog(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 w-full flex-grow flex flex-col h-[calc(100vh-140px)]">
      
      {/* Navigator Title */}
      <div className="flex items-center gap-3 border-b border-slate-205 dark:border-slate-800 pb-4 mb-4 shrink-0">
        <div className="p-2 bg-teal-50 dark:bg-teal-950 text-teal-650 rounded-xl">
          <Compass className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
            AI Care Navigator & Path Simulator
            <span className="text-[10px] bg-teal-605 text-white px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
              Simulation Live
            </span>
          </h2>
          <p className="text-[10px] text-slate-400">Conversational AI guiding symptoms to structured journeys, intake, and booking</p>
        </div>
      </div>

      {/* Message Screen Area */}
      <div className="flex-grow overflow-y-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 rounded-2xl p-5 mb-4 flex flex-col gap-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
              msg.sender === "user"
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 rounded-tr-none"
                : "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-850"
            }`}>
              {msg.text}
            </div>

            {/* Visual Care Path Simulator */}
            {msg.carePath && (
              <div className="mt-3 w-full bg-teal-50/50 dark:bg-slate-950 p-4 border border-teal-150/40 dark:border-teal-950 rounded-xl flex flex-col gap-2 shadow-sm">
                <p className="text-[9px] text-teal-700 dark:text-teal-400 font-extrabold uppercase tracking-wider">Suggested Care Pathway Simulator</p>
                <div className="flex flex-col gap-2.5 mt-2">
                  {msg.carePath.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-3 text-xs items-start">
                      <span className="h-5 w-5 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white">{step.label}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Care Gap Detections */}
            {msg.careGaps && (
              <div className="mt-3 w-full bg-amber-50/50 dark:bg-amber-950/10 p-3.5 border border-amber-200/50 dark:border-amber-900/30 rounded-xl flex flex-col gap-2">
                <p className="text-[9px] text-amber-700 dark:text-amber-400 font-extrabold uppercase tracking-wide">Care Gap Additions Identified</p>
                <div className="space-y-1.5">
                  {msg.careGaps.map((gap, idx) => (
                    <p key={idx} className="text-[10px] text-amber-800 dark:text-amber-300 font-medium">
                      ⚠ {gap}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Matching recommended doctor card */}
            {msg.matchedDoctors && msg.matchedDoctors.length > 0 && (
              <div className="mt-3 flex flex-col gap-2 w-full">
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">Recommended Matches</p>
                {msg.matchedDoctors.map((docId) => {
                  const doc = PROVIDERS.find((p) => p.id === docId);
                  if (!doc) return null;
                  const clinic = CLINICS[doc.clinicId];
                  return (
                    <div key={docId} className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex justify-between items-center gap-3">
                      <div>
                        <p className="text-xs font-bold text-slate-808 dark:text-white">{doc.name}</p>
                        <p className="text-[10px] text-teal-650 font-semibold">{doc.specialty}</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">{clinic.name} | {clinic.city}</p>
                      </div>
                      <button
                        onClick={() => startPatientIntake(doc)}
                        className="px-3.5 py-1.5 rounded-lg bg-teal-650 hover:bg-teal-600 text-white font-bold text-[10px] shrink-0 cursor-pointer"
                      >
                        Start Intake & Book
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="self-start flex items-center gap-1 bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-850">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        )}
      </div>

      {/* Sample Quick Questions list */}
      <div className="shrink-0 mb-3">
        <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block mb-1.5">Ask CareNavigator about:</span>
        <div className="flex flex-wrap gap-2">
          {sampleQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              className="text-[11px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-350 transition-all font-medium text-left cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputVal);
        }}
        className="flex gap-2 p-1.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl shrink-0 focus-within:border-teal-500/50"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Describe symptoms, e.g. 'I have a sore throat and need a pediatrician near me'..."
          className="flex-grow bg-transparent border-none outline-none px-3 text-xs text-slate-855 dark:text-white"
        />
        <button
          type="submit"
          className="p-3 bg-teal-650 hover:bg-teal-600 text-white rounded-xl shadow-sm transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* AI Patient Intake Dialog Overlay */}
      {showIntakeModal && activeIntakeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col p-6 shadow-xl gap-4">
            <div className="flex items-center gap-2 text-teal-650">
              <ClipboardCheck className="h-5 w-5" />
              <h3 className="font-extrabold text-sm text-slate-905 dark:text-white">AI Clinical Patient Intake</h3>
            </div>
            <p className="text-[10px] text-slate-400">Please answer these initial screening questions so {activeIntakeDoc.name} can review them prior to your consult.</p>

            <form onSubmit={handleIntakeSubmit} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">How long have you felt these symptoms?</label>
                <select
                  value={symptomDuration}
                  onChange={(e) => setSymptomDuration(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 dark:bg-slate-900"
                >
                  <option value="Under a week">Under a week</option>
                  <option value="1-2 weeks">1-2 weeks</option>
                  <option value="Over a month">Over a month</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Pre-existing medical conditions / Notes</label>
                <textarea
                  required
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Include any allergies or current treatments..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 min-h-[70px]"
                />
              </div>

              <div className="flex justify-between items-center mt-3">
                <button
                  type="button"
                  onClick={() => setShowIntakeModal(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-bold text-xs"
                >
                  Save & Book Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Booking Dialog Linkage */}
      {showBookingDialog && activeIntakeDoc && (
        <BookingDialog
          provider={activeIntakeDoc}
          clinic={CLINICS[activeIntakeDoc.clinicId]}
          onClose={() => setShowBookingDialog(false)}
        />
      )}
    </div>
  );
}
