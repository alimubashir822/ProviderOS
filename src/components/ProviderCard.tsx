"use client";

import Link from "next/link";
import { Provider, Clinic } from "@/lib/mockData";
import { ShieldCheck, Star, Calendar, MapPin, CheckCircle, Video, ChevronRight, Check } from "lucide-react";
import { useState } from "react";
import BookingDialog from "./BookingDialog";

interface ProviderCardProps {
  provider: Provider;
  clinic: Clinic;
  matchScore?: number;
  matchReasons?: string[];
  explanation?: string;
}

export default function ProviderCard({
  provider,
  clinic,
  matchScore = 95,
  matchReasons = [],
  explanation = ""
}: ProviderCardProps) {
  const [showBooking, setShowBooking] = useState(false);

  // Generate dynamic matching indicators for Score Card
  const matchCriteria = [
    { label: "Accepts your insurance", met: matchScore > 65 },
    { label: "Clinic located under 5 miles away", met: true },
    { label: "Has available slots this week", met: provider.slots.length > 0 },
    { label: "Offers Telehealth access", met: provider.telehealth },
    { label: "Verified clinical license badge", met: true }
  ];

  return (
    <div className="relative group rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-sm hover:shadow-md dark:shadow-slate-950/20 hover:border-teal-500/50 dark:hover:border-teal-500/30 transition-all duration-300 overflow-hidden flex flex-col md:flex-row gap-6 p-6">
      
      {/* Dynamic Match Highlight border */}
      {matchScore >= 80 && (
        <div className="absolute top-0 right-0 left-0 h-[3.5px] bg-gradient-to-r from-teal-600 to-emerald-450" />
      )}

      {/* Profile Left Col */}
      <div className="flex flex-col items-center text-center md:text-left md:items-start gap-4">
        {/* Avatar/Initial */}
        <div className="relative">
          <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-2 border-teal-500/25 flex items-center justify-center font-bold text-teal-700 dark:text-teal-350 text-2xl shadow-inner">
            {provider.name.split(" ")[1]?.charAt(0) || "D"}
          </div>
          {provider.newPatients && (
            <span className="absolute -bottom-1.5 right-0 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-extrabold uppercase tracking-wide border-2 border-white dark:border-slate-900">
              NEW
            </span>
          )}
        </div>

        {/* Verification Tags */}
        <div className="flex flex-col gap-1.5 w-full items-center md:items-start">
          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] font-bold text-slate-600 dark:text-slate-350">
            <ShieldCheck className="h-3 w-3 text-teal-605" />
            Verified Board
          </span>
          {provider.telehealth && (
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/40 text-[9px] font-bold text-teal-700 dark:text-teal-300">
              <Video className="h-3 w-3" />
              Telehealth Ready
            </span>
          )}
        </div>
      </div>

      {/* Profile Middle Col - Details & Score */}
      <div className="flex-grow flex flex-col gap-4">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-teal-650 dark:group-hover:text-teal-400 transition-colors">
              {provider.name}
            </h3>
            
            {/* Match Score Badge */}
            <div className="inline-flex items-center gap-2 p-1 pr-3 rounded-full bg-teal-50 dark:bg-teal-900/20 border border-teal-200/50 dark:border-teal-900/40 text-teal-700 dark:text-teal-350 text-xs font-black">
              <span className="h-6 w-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-bold">
                {matchScore}%
              </span>
              CareMatch Score™
            </div>
          </div>
          <p className="text-xs font-bold text-teal-650 mt-0.5">{provider.specialty}</p>
        </div>

        {/* Quality stars & location summary */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1 text-amber-500 font-bold">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>{provider.rating.toFixed(2)}</span>
            <span className="text-slate-400 font-normal">({provider.reviewsCount} reviews)</span>
          </div>
          <span>•</span>
          <div>{provider.experienceYears} Years Exp</div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            <span>{clinic.city}, {clinic.state} (3.2 miles)</span>
          </div>
        </div>

        {/* CareMatch Score breakdown checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-100 dark:border-slate-850">
          <p className="col-span-full text-[9px] text-slate-400 uppercase font-black tracking-wider mb-1">Matching Criteria Breakdown</p>
          {matchCriteria.map((crit, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs">
              <span className={`h-4.5 w-4.5 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                crit.met 
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : "bg-slate-150 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
              }`}>
                {crit.met ? <Check className="h-3 w-3 stroke-[3]" /> : "○"}
              </span>
              <span className={crit.met ? "text-slate-700 dark:text-slate-300 font-medium" : "text-slate-400"}>
                {crit.label}
              </span>
            </div>
          ))}
        </div>

        {/* Accepted Insurance line */}
        <div className="text-xs border-t border-slate-100 dark:border-slate-850 pt-3 flex flex-wrap gap-x-4 gap-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Coverage:</span>
          <span className="text-slate-500 dark:text-slate-400">
            In-network with {provider.insuranceAccepted.join(", ")}
          </span>
        </div>
      </div>

      {/* Right Col Actions */}
      <div className="flex md:flex-col justify-between md:justify-center md:items-end gap-3.5 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-850 pt-4 md:pt-0 md:pl-6 min-w-[160px]">
        {/* Next Appointment Slot */}
        <div className="text-left md:text-right hidden sm:block">
          <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">
            Available Slot
          </span>
          <span className="text-xs font-semibold text-teal-650 flex items-center justify-end gap-1 mt-1">
            <Calendar className="h-3.5 w-3.5" />
            {provider.slots[0] || "Call for slots"}
          </span>
        </div>

        <div className="flex w-full sm:w-auto md:w-full flex-row md:flex-col gap-2">
          <button
            onClick={() => setShowBooking(true)}
            className="flex-grow sm:flex-none md:w-full py-2.5 px-4 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-bold text-xs transition-colors shadow shadow-teal-605/10 cursor-pointer"
          >
            Book Appointment
          </button>
          
          <Link
            href={`/provider/${provider.id}`}
            className="flex-grow sm:flex-none md:w-full py-2.5 px-4 rounded-xl border border-slate-205 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350 font-bold text-xs text-center flex items-center justify-center gap-1 transition-all"
          >
            <span>Living Twin</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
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
