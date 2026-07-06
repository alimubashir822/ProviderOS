"use client";

import { useApp } from "@/context/AppContext";
import { PROVIDERS, CLINICS, Provider } from "@/lib/mockData";
import { useState, useMemo } from "react";
import { Calendar, User, Phone, Mail, Award, CheckCircle2, XCircle, ArrowRight, ShieldCheck, Stethoscope, Video, FileText, Send, TrendingUp, Search, Eye, BarChart3, HelpCircle, Layers, Monitor, RefreshCw } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";

export default function DashboardPage() {
  const {
    appointments,
    referrals,
    currentRole,
    activeProviderId,
    setActiveProviderId,
    updateAppointmentStatus,
    updateReferralStatus,
    addReferral
  } = useApp();

  // Specialist referral form state
  const [refPatient, setRefPatient] = useState("");
  const [refPhone, setRefPhone] = useState("");
  const [refReason, setRefReason] = useState("");
  const [refTargetId, setRefTargetId] = useState("p1");
  const [refSubmitted, setRefSubmitted] = useState(false);

  // White Label Preview state
  const [whiteLabelMode, setWhiteLabelMode] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState("Dallas Memorial Health");

  // Find active provider details
  const activeProvider = useMemo(() => {
    return PROVIDERS.find((p) => p.id === activeProviderId) || PROVIDERS[0];
  }, [activeProviderId]);

  // Appointments filtered for this doctor
  const providerAppointments = useMemo(() => {
    return appointments.filter((appt) => appt.providerId === activeProvider.id);
  }, [appointments, activeProvider.id]);

  // Referrals directed TO this doctor
  const providerReferrals = useMemo(() => {
    return referrals.filter((ref) => ref.toProviderId === activeProvider.id);
  }, [referrals, activeProvider.id]);

  // Mock analytics data for traffic
  const analyticsData = [
    { name: "Mon", Searches: 140, Views: 45, Bookings: 8 },
    { name: "Tue", Searches: 220, Views: 82, Bookings: 14 },
    { name: "Wed", Searches: 190, Views: 74, Bookings: 11 },
    { name: "Thu", Searches: 310, Views: 115, Bookings: 19 },
    { name: "Fri", Searches: 280, Views: 98, Bookings: 16 },
    { name: "Sat", Searches: 150, Views: 60, Bookings: 9 },
    { name: "Sun", Searches: 90, Views: 30, Bookings: 4 }
  ];

  // Specialty Search Gaps analytics data (Searches vs Available Doctors)
  const demandGapData = [
    { specialty: "Dermatology", PatientsSearched: 512, DoctorsAvailable: 3 },
    { specialty: "Cardiology", PatientsSearched: 340, DoctorsAvailable: 2 },
    { specialty: "Psychiatry", PatientsSearched: 489, DoctorsAvailable: 1 },
    { specialty: "Pediatrics", PatientsSearched: 210, DoctorsAvailable: 4 },
    { specialty: "Dentistry", PatientsSearched: 180, DoctorsAvailable: 2 }
  ];

  const handleReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refPatient.trim() || !refPhone.trim() || !refReason.trim()) return;

    addReferral({
      fromProviderId: activeProvider.id,
      toProviderId: refTargetId,
      patientName: refPatient,
      patientPhone: refPhone,
      reason: refReason
    });

    setRefPatient("");
    setRefPhone("");
    setRefReason("");
    setRefSubmitted(true);
    setTimeout(() => setRefSubmitted(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 w-full flex-grow flex flex-col gap-6">
      
      {/* Simulated White Label Banner indicator */}
      {whiteLabelMode && (
        <div className="bg-indigo-600 dark:bg-indigo-900 text-white px-4 py-2.5 rounded-xl text-xs flex justify-between items-center animate-fade-in shadow-md">
          <span className="font-bold flex items-center gap-2">
            <Monitor className="h-4 w-4" />
            White-Label Mode Active — Currently previewing: {selectedHospital} Portal on Custom Domain
          </span>
          <span className="bg-indigo-850 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider">
            {selectedHospital.toLowerCase().replace(/ /g, "-")}.findcare-api.com
          </span>
        </div>
      )}

      {/* Header banner */}
      <div className={`rounded-2xl p-6 text-white shadow transition-all duration-350 ${
        whiteLabelMode 
          ? "bg-gradient-to-r from-indigo-700 to-indigo-500 shadow-indigo-600/10" 
          : "bg-gradient-to-r from-teal-650 to-emerald-500 shadow-teal-600/10"
      }`}>
        <h2 className="text-xl md:text-2xl font-black">
          {currentRole === "patient" 
            ? `Welcome back, John Doe` 
            : `${whiteLabelMode ? `${selectedHospital} Network` : "Provider Portal"}: ${activeProvider.name}`}
        </h2>
        <p className="text-xs opacity-90 mt-1">
          {currentRole === "patient"
            ? "Manage your medical matches, consult confirmations, and clinical referrals."
            : `Department: ${activeProvider.specialty} | Location: ${CLINICS[activeProvider.clinicId].name}`}
        </p>
      </div>

      {currentRole === "patient" ? (
        /* PATIENT DASHBOARD VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Appointments list */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-teal-650" />
                Your Booked Appointments
              </h3>

              {appointments.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {appointments.map((appt) => {
                    const doc = PROVIDERS.find((p) => p.id === appt.providerId);
                    return (
                      <div key={appt.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4 animate-fade-in">
                        <div className="flex gap-3">
                          <div className="h-10 w-10 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold text-sm shrink-0">
                            {doc?.name.split(" ")[1]?.charAt(0) || "D"}
                          </div>
                          <div>
                            <p className="font-bold text-xs text-slate-805 dark:text-slate-200">
                              {doc?.name}
                            </p>
                            <p className="text-[10px] text-teal-650 font-semibold">{doc?.specialty}</p>
                            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                              {appt.type === "telehealth" ? (
                                <>
                                  <Video className="h-3 w-3" /> Telehealth Consultation
                                </>
                              ) : (
                                <>
                                  <Stethoscope className="h-3 w-3" /> In-person @ {CLINICS[doc?.clinicId || ""]?.name}
                                </>
                              )}
                            </p>
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-350 mt-1.5 bg-white dark:bg-slate-900 border px-2.5 py-0.5 rounded w-fit">
                              {appt.dateTime}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 justify-between sm:justify-end">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                            appt.status === "confirmed"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-250"
                              : appt.status === "cancelled"
                              ? "bg-rose-50 text-rose-705 border border-rose-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}>
                            {appt.status}
                          </span>
                          {appt.status !== "cancelled" && (
                            <button
                              onClick={() => updateAppointmentStatus(appt.id, "cancelled")}
                              className="text-[10px] font-bold text-rose-600 hover:text-rose-500 border border-rose-100 hover:bg-rose-50 dark:hover:bg-rose-950/20 px-2.5 py-1 rounded-lg cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-6 text-center">No active appointments booked.</p>
              )}
            </div>
          </div>

          {/* Referrals sidebar */}
          <div className="flex flex-col gap-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-teal-650" />
                Active Specialist Referrals
              </h3>
              {referrals.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {referrals.map((ref) => {
                    const fromDoc = PROVIDERS.find((p) => p.id === ref.fromProviderId);
                    const toDoc = PROVIDERS.find((p) => p.id === ref.toProviderId);
                    return (
                      <div key={ref.id} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 text-xs">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-[9px] uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 px-1.5 py-0.5 rounded">
                            Ref #{ref.id.split("-")[1] || "102"}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            ref.status === "accepted" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                          }`}>
                            {ref.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-405">Patient: <strong className="text-slate-700 dark:text-slate-300">{ref.patientName}</strong></p>
                        
                        <div className="mt-2.5 flex items-center justify-between text-[10px] border-t border-slate-100 dark:border-slate-850 pt-2 text-slate-550">
                          <div>
                            <p className="font-bold text-slate-700 dark:text-slate-300">{fromDoc?.name.split(',')[0]}</p>
                            <p className="text-[9px] text-slate-400">From</p>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-teal-650" />
                          <div className="text-right">
                            <p className="font-bold text-slate-700 dark:text-slate-300">{toDoc?.name.split(',')[0]}</p>
                            <p className="text-[9px] text-slate-400">{toDoc?.specialty}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">No active referrals logged.</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* PROVIDER / HOSPITAL DASHBOARD VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Panel */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Provider simulator toggle */}
            <div className="flex gap-2 p-3 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl items-center text-xs overflow-x-auto shadow-sm">
              <span className="font-bold text-slate-400 shrink-0 uppercase tracking-wider text-[9px] mr-2">Simulate Provider:</span>
              {PROVIDERS.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setActiveProviderId(doc.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold tracking-wide shrink-0 transition-colors ${
                    activeProviderId === doc.id
                      ? "bg-teal-650 text-white"
                      : "bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {doc.name.split(',')[0]}
                </button>
              ))}
            </div>

            {/* Recharts Analytics Grid */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="h-4.5 w-4.5 text-teal-650" />
                    Marketplace Traffic Analytics
                  </h3>
                  <p className="text-[10px] text-slate-400">Weekly traffic data from match queries, card views, and schedules</p>
                </div>
              </div>

              {/* Chart container */}
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="Searches" stroke="#0d9488" strokeWidth={2} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Views" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Healthcare Demand Gaps & Analytics (Recharts BarChart) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="h-4.5 w-4.5 text-teal-650" />
                  AI Healthcare Demand Analytics
                </h3>
                <p className="text-[10px] text-slate-450 mt-0.5">Highlighting geographical/specialty supply gaps. Red alerts signify high patient demand with low active providers.</p>
              </div>

              {/* Demand Chart */}
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demandGapData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="specialty" fontSize={11} tickLine={false} />
                    <YAxis fontSize={11} tickLine={false} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '10px' }} />
                    <Bar dataKey="PatientsSearched" fill="#3b82f6" name="Patients Searched" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="DoctorsAvailable" fill="#10b981" name="Providers On-call" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="p-3 bg-rose-50/50 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/40 rounded-xl text-xs text-rose-800 dark:text-rose-350 flex gap-2">
                <span className="font-bold">AI Gap Notice:</span>
                <span>Critical Dermatology & Psychiatry access gap detected. 512+ patients searched in the last 10 miles but only 3 and 1 providers are actively accepting patients.</span>
              </div>
            </div>

            {/* Upcoming Appointments schedule manager */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Upcoming Appointment Schedule ({providerAppointments.length})
              </h3>
              {providerAppointments.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {providerAppointments.map((appt) => (
                    <div key={appt.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <p className="font-bold text-xs text-slate-850 dark:text-slate-200">{appt.patientName}</p>
                        <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-3">
                          <span>Phone: {appt.patientPhone}</span>
                          <span>Email: {appt.patientEmail}</span>
                        </p>
                        <p className="text-[10px] bg-teal-50 dark:bg-teal-950/20 border border-teal-150 px-2 py-0.5 rounded font-semibold text-teal-700 dark:text-teal-400 w-fit mt-2">
                          Intake: {appt.reason}
                        </p>
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-350 mt-2">
                          Slot: {appt.dateTime}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 justify-between sm:justify-end">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                          appt.status === "confirmed"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : appt.status === "cancelled"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          {appt.status}
                        </span>

                        <div className="flex gap-1.5">
                          {appt.status === "pending" && (
                            <button
                              onClick={() => updateAppointmentStatus(appt.id, "confirmed")}
                              className="p-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                              title="Approve"
                            >
                              <CheckCircle2 className="h-4.5 w-4.5" />
                            </button>
                          )}
                          {appt.status !== "cancelled" && (
                            <button
                              onClick={() => updateAppointmentStatus(appt.id, "cancelled")}
                              className="p-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700"
                              title="Cancel slot"
                            >
                              <XCircle className="h-4.5 w-4.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">No scheduled slots booked.</p>
              )}
            </div>
          </div>

          {/* Right Column: White label panel & Referrals intake */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* White Label Customizer Sidebar panel */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Monitor className="h-4.5 w-4.5 text-teal-650" />
                White-Label Customizer
              </h3>
              <p className="text-[10px] text-slate-450 leading-relaxed">
                Toggle White Label Mode to test custom hospital networks, domains, and color themes.
              </p>

              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-850 pt-3">
                <span className="text-xs font-semibold text-slate-705 dark:text-slate-300">White Label Branding:</span>
                <button
                  type="button"
                  onClick={() => setWhiteLabelMode(!whiteLabelMode)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    whiteLabelMode ? "bg-indigo-650" : "bg-slate-200 dark:bg-slate-800"
                  }`}
                >
                  <span className={`absolute top-1 left-1 bg-white h-4 w-4 rounded-full transition-transform ${
                    whiteLabelMode ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>

              {whiteLabelMode && (
                <div className="flex flex-col gap-3 mt-1 text-xs animate-fade-in">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-black mb-1">Target Hospital Org</label>
                    <select
                      value={selectedHospital}
                      onChange={(e) => setSelectedHospital(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-indigo-500 dark:bg-slate-900"
                    >
                      <option value="Dallas Memorial Health">Dallas Memorial Health</option>
                      <option value="Texas Medical Alliance">Texas Medical Alliance</option>
                      <option value="Baylor Clinic Consortium">Baylor Clinic Consortium</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Incoming Referrals Queue */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Incoming Referrals Queue ({providerReferrals.length})
              </h3>
              {providerReferrals.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {providerReferrals.map((ref) => {
                    const fromDoc = PROVIDERS.find((p) => p.id === ref.fromProviderId);
                    return (
                      <div key={ref.id} className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-850 text-xs">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-[9px] text-slate-450 uppercase">Referral Ref#{ref.id.split("-")[1] || "102"}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            ref.status === "accepted" ? "bg-emerald-50 text-emerald-750" : "bg-amber-50 text-amber-705"
                          }`}>
                            {ref.status}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-808 dark:text-white mt-1">Patient: {ref.patientName}</p>
                        <p className="text-[10px] text-slate-450 mt-0.5">Referred by: {fromDoc?.name}</p>
                        <p className="text-[10px] italic text-slate-500 bg-slate-50 dark:bg-slate-950 p-2 rounded mt-2">
                          &ldquo;{ref.reason}&rdquo;
                        </p>

                        {ref.status === "pending" && (
                          <div className="mt-3 flex gap-2 justify-end">
                            <button
                              onClick={() => updateReferralStatus(ref.id, "accepted")}
                              className="px-2.5 py-1 rounded bg-teal-650 hover:bg-teal-600 text-white font-semibold text-[10px] cursor-pointer"
                            >
                              Accept Referral
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 py-4 text-center">No incoming patient referrals.</p>
              )}
            </div>

            {/* Outgoing Referral Sender */}
            <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Outgoing Referral Manager
              </h3>
              <p className="text-[11px] text-slate-555">Refer a patient to another specialist in the CareMatch network.</p>

              <form onSubmit={handleReferralSubmit} className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">Patient Name</label>
                  <input
                    type="text"
                    required
                    value={refPatient}
                    onChange={(e) => setRefPatient(e.target.value)}
                    placeholder="e.g. Timothy M."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Patient Phone</label>
                  <input
                    type="text"
                    required
                    value={refPhone}
                    onChange={(e) => setRefPhone(e.target.value)}
                    placeholder="555-1234"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Target Specialist</label>
                  <select
                    value={refTargetId}
                    onChange={(e) => setRefTargetId(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 dark:bg-slate-900"
                  >
                    {PROVIDERS.filter((p) => p.id !== activeProvider.id).map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 mb-1">Referral Notes / Diagnosis</label>
                  <textarea
                    required
                    value={refReason}
                    onChange={(e) => setRefReason(e.target.value)}
                    placeholder="Describe clinical requirements..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent text-xs focus:outline-teal-500 min-h-[60px]"
                  />
                </div>

                {refSubmitted && (
                  <p className="text-[10px] text-emerald-700 bg-emerald-50 border p-2 rounded">
                    Referral successfully sent to target specialist!
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Dispatch Referral
                </button>
              </form>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
