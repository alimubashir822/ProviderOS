"use client";

import { Provider, Clinic, CLINICS } from "@/lib/mockData";
import { MapPin, Info, Car, Clock, Phone, Navigation } from "lucide-react";
import { useState } from "react";

interface MapViewProps {
  providers: Provider[];
  activeProviderId?: string;
  onSelectProvider?: (id: string) => void;
}

export default function MapView({ providers, activeProviderId, onSelectProvider }: MapViewProps) {
  const [hoveredClinicId, setHoveredClinicId] = useState<string | null>(null);

  // Group providers by clinic
  const clinicIds = Array.from(new Set(providers.map(p => p.clinicId)));
  const activeProvider = providers.find(p => p.id === activeProviderId);
  const activeClinicId = activeProvider ? activeProvider.clinicId : null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-sm overflow-hidden flex flex-col h-[550px] sticky top-24">
      {/* Map Header */}
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
        <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <Navigation className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
          Location Discovery Map
        </span>
        <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold px-2 py-0.5 rounded bg-teal-150/15">
          {clinicIds.length} clinics matched
        </span>
      </div>

      {/* Simulated Map Canvas */}
      <div className="flex-grow relative bg-teal-50/20 dark:bg-slate-950 overflow-hidden flex items-center justify-center">
        {/* Abstract Map Background Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />

        {/* Abstract roads / shapes */}
        <svg className="absolute inset-0 h-full w-full opacity-20 dark:opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Roads */}
          <path d="M 0,150 L 500,150 Q 600,150 600,300 L 600,600" fill="none" stroke="currentColor" strokeWidth="16" className="text-slate-300 dark:text-slate-800" />
          <path d="M 120,0 L 120,600" fill="none" stroke="currentColor" strokeWidth="12" className="text-slate-300 dark:text-slate-800" />
          <path d="M 380,0 L 380,600" fill="none" stroke="currentColor" strokeWidth="12" className="text-slate-300 dark:text-slate-800" />
          <path d="M 0,420 L 600,420" fill="none" stroke="currentColor" strokeWidth="14" className="text-slate-300 dark:text-slate-800" />
          
          {/* Water Body */}
          <rect x="0" y="0" width="80" height="120" rx="20" fill="none" stroke="currentColor" strokeWidth="6" className="text-teal-200 dark:text-teal-950" />
        </svg>

        {/* Dynamic Pins */}
        {clinicIds.map((id, index) => {
          const clinic = CLINICS[id];
          if (!clinic) return null;

          // Simple layout position generator for simulation
          const offsets = [
            { top: "25%", left: "45%" }, // c1
            { top: "15%", left: "68%" }, // c2
            { top: "60%", left: "55%" }, // c3
            { top: "75%", left: "25%" }, // c4
            { top: "45%", left: "35%" }, // c5
          ];
          const pos = offsets[index] || { top: "50%", left: "50%" };

          const isClinicActive = activeClinicId === id;
          const isClinicHovered = hoveredClinicId === id;

          // Find doctors at this clinic
          const doctorsAtClinic = providers.filter(p => p.clinicId === id);

          return (
            <div
              key={id}
              style={{ top: pos.top, left: pos.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 z-10"
              onMouseEnter={() => setHoveredClinicId(id)}
              onMouseLeave={() => setHoveredClinicId(null)}
            >
              {/* Tooltip Overlay */}
              {(isClinicActive || isClinicHovered) && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 p-2.5 rounded-lg shadow-lg border border-slate-700 dark:border-slate-200 text-[10px] w-48 z-20 flex flex-col gap-1 pointer-events-none">
                  <p className="font-extrabold truncate">{clinic.name}</p>
                  <p className="text-[9px] opacity-75">{clinic.address}</p>
                  <p className="font-semibold text-teal-400 dark:text-teal-600 mt-1">
                    {doctorsAtClinic.length} match{doctorsAtClinic.length > 1 ? "es" : ""}:
                  </p>
                  {doctorsAtClinic.map(doc => (
                    <div key={doc.id} className="flex justify-between items-center opacity-90">
                      <span>{doc.name.split(',')[0]}</span>
                      <span className="font-bold">{doc.rating} ★</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Pin Ring */}
              <button
                onClick={() => {
                  if (doctorsAtClinic.length > 0 && onSelectProvider) {
                    onSelectProvider(doctorsAtClinic[0].id);
                  }
                }}
                className={`relative flex items-center justify-center h-8 w-8 rounded-full border-2 shadow-md transition-all ${
                  isClinicActive 
                    ? "bg-teal-600 border-white text-white scale-125 z-20 shadow-teal-500/50" 
                    : "bg-white dark:bg-slate-800 border-teal-500 text-teal-600 dark:text-teal-400 scale-100 hover:scale-110"
                }`}
              >
                <MapPin className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-teal-500 text-white text-[8px] font-black flex items-center justify-center shadow-sm">
                  {doctorsAtClinic.length}
                </span>
              </button>
            </div>
          );
        })}

        {/* User Current Location Indicator */}
        <div className="absolute top-[48%] left-[28%] -translate-x-1/2 -translate-y-1/2 z-0">
          <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow animate-pulse flex items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-blue-500 opacity-40 animate-ping" />
          </div>
          <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[9px] font-bold text-blue-650 bg-white/80 dark:bg-slate-900/80 px-1.5 py-0.5 rounded shadow-sm">
            Current Location
          </span>
        </div>
      </div>

      {/* Map Footer - Active Clinic info */}
      {activeProvider && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-xs flex flex-col gap-3">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 dark:text-white">
                {CLINICS[activeProvider.clinicId].name}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                {CLINICS[activeProvider.clinicId].address}, {CLINICS[activeProvider.clinicId].city}, {CLINICS[activeProvider.clinicId].state} {CLINICS[activeProvider.clinicId].zip}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 dark:text-slate-350 border-t border-slate-200/50 dark:border-slate-800/50 pt-2.5">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-teal-500" />
              <span className="truncate">{CLINICS[activeProvider.clinicId].hours}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 text-emerald-500" />
              <span className="truncate">{CLINICS[activeProvider.clinicId].parkingInfo}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
