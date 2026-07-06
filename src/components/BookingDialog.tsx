"use client";

import { useState } from "react";
import { Provider, Clinic } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";
import { X, Calendar, User, ShieldAlert, CheckCircle2, ChevronRight, ChevronLeft, Building, Video } from "lucide-react";
import Link from "next/link";

interface BookingDialogProps {
  provider: Provider;
  clinic: Clinic;
  onClose: () => void;
}

export default function BookingDialog({ provider, clinic, onClose }: BookingDialogProps) {
  const { addAppointment } = useApp();
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [patientName, setPatientName] = useState("John Doe");
  const [patientPhone, setPatientPhone] = useState("555-0199");
  const [patientEmail, setPatientEmail] = useState("johndoe@example.com");
  const [insuranceName, setInsuranceName] = useState(provider.insuranceAccepted[0] || "");
  const [reason, setReason] = useState("");
  const [visitType, setVisitType] = useState<"in-person" | "telehealth">("in-person");
  const [bookedDetails, setBookedDetails] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const appt = addAppointment({
      providerId: provider.id,
      patientName,
      patientPhone,
      patientEmail,
      insuranceName,
      reason: reason || "Routine Consultation",
      dateTime: selectedSlot,
      type: visitType,
    });

    setBookedDetails(appt);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              {step === 3 ? "Booking Confirmed" : `Book Appointment`}
            </h3>
            {step < 3 && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                with {provider.name}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-grow overflow-y-auto p-6">
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Select available slot
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {provider.slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                        selectedSlot === slot
                          ? "bg-teal-650/15 border-teal-500 text-teal-600 dark:text-teal-400"
                          : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-355"
                      }`}
                    >
                      <Calendar className="h-4 w-4" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Visit Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setVisitType("in-person")}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      visitType === "in-person"
                        ? "bg-teal-650/15 border-teal-500 text-teal-600 dark:text-teal-400"
                        : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-655"
                    }`}
                  >
                    <Building className="h-4 w-4" />
                    In-Person
                  </button>
                  <button
                    type="button"
                    disabled={!provider.telehealth}
                    onClick={() => setVisitType("telehealth")}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all ${
                      !provider.telehealth
                        ? "opacity-40 cursor-not-allowed border-slate-100"
                        : visitType === "telehealth"
                        ? "bg-teal-650/15 border-teal-500 text-teal-600 dark:text-teal-400"
                        : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-655"
                    }`}
                  >
                    <Video className="h-4 w-4" />
                    Telehealth {!provider.telehealth && "(Not Offered)"}
                  </button>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  disabled={!selectedSlot}
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs flex items-center gap-1 shadow disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Insurance Provider
                  </label>
                  <select
                    value={insuranceName}
                    onChange={(e) => setInsuranceName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-teal-500 dark:bg-slate-900"
                  >
                    {provider.insuranceAccepted.map((ins) => (
                      <option key={ins} value={ins}>{ins}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Reason for Visit
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Skin rash, routine follow up, medication consultation..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-teal-500 min-h-[80px]"
                />
              </div>

              {/* HIPAA / Privacy Box */}
              <div className="flex gap-2.5 p-3 rounded-lg bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/50 text-[11px] text-teal-800 dark:text-teal-300">
                <ShieldAlert className="h-4 w-4 text-teal-600 shrink-0" />
                <span>
                  <strong>HIPAA Privacy Statement:</strong> CareMatch AI encrypts patient logs. All health details are transferred securely to {clinic.name}.
                </span>
              </div>

              <div className="flex justify-between items-center mt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs flex items-center gap-1 shadow cursor-pointer"
                >
                  <span>Confirm Schedule</span>
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {step === 3 && bookedDetails && (
            <div className="flex flex-col items-center text-center py-4">
              <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="font-extrabold text-lg text-slate-900 dark:text-white">
                Appointment Confirmed!
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                Your slot is booked. An email confirmation has been dispatched to {bookedDetails.patientEmail}.
              </p>

              <div className="w-full mt-6 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-left text-xs flex flex-col gap-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Provider:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-205">{provider.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Time:</span>
                  <span className="font-semibold text-teal-600 dark:text-teal-400">{bookedDetails.dateTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-205">
                    {visitType === "telehealth" ? "Telehealth Video Call" : clinic.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Insurance:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-205">{bookedDetails.insuranceName}</span>
                </div>
              </div>

              <div className="flex gap-3 w-full mt-8">
                <Link
                  href="/dashboard"
                  onClick={onClose}
                  className="flex-grow py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-850 dark:hover:bg-slate-750 text-white font-semibold text-xs text-center transition-colors"
                >
                  View in Dashboard
                </Link>
                <button
                  onClick={onClose}
                  className="flex-grow py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
