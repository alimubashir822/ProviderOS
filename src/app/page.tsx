"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Sparkles, Calendar, ShieldCheck, MapPin, Compass, ArrowRight, Brain, Table } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const sampleQueries = [
    "Female dermatologist in Dallas accepting Aetna",
    "Cardiologist in Plano who accepts Blue Cross",
    "Therapist in Dallas open on Saturday",
    "Spanish speaking pediatrician in Fort Worth"
  ];

  const ecosystemProducts = [
    { name: "CareMatch AI", role: "Finds the right provider, services, and care journeys", badge: "Core Discovery" },
    { name: "CarePortal AI", role: "Sleek patient digital portal & records synchronization", badge: "Patient Exp" },
    { name: "CareVoice AI", role: "Real-time AI voice assistants & clinical communications", badge: "Voice Tech" },
    { name: "CareFlow AI", role: "Automates provider workflows & documentation tasks", badge: "Automation" },
    { name: "CareAgent AI", role: "Autonomous clinical workforce & intake support agents", badge: "AI Workforce" },
    { name: "CareDocs", role: "Enterprise medical knowledge & document repository", badge: "Knowledge" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 border-b border-slate-100 dark:border-slate-850">
        <div className="absolute top-0 right-1/4 h-[350px] w-[350px] bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/50 text-teal-750 dark:text-teal-350 text-xs font-bold mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Healthcare Decision & Access Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6">
            Don&apos;t just search doctors.<br />
            <span className="bg-gradient-to-r from-teal-600 to-emerald-400 bg-clip-text text-transparent">
              Navigate your care journey.
            </span>
          </h1>

          <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm sm:text-base mb-10 leading-relaxed">
            CareMatch AI is the intelligent healthcare navigation platform that connects patients with the right providers, services, and care journeys.
          </p>

          {/* AI Search Container */}
          <form
            onSubmit={handleSearchSubmit}
            className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-2 shadow-lg shadow-slate-100 dark:shadow-slate-950/40 flex flex-col sm:flex-row gap-2 transition-all focus-within:border-teal-500/50"
          >
            <div className="flex-grow flex items-center px-3 gap-2">
              <Search className="h-5 w-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe your care needs (e.g. 'I need a female dermatologist accepting Aetna close to Dallas')..."
                className="w-full py-3 bg-transparent border-none outline-none text-xs text-slate-800 dark:text-white placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 text-white font-semibold text-xs tracking-wide transition-all shadow-md shadow-teal-600/10 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Match Care Journey</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Suggested Queries */}
          <div className="mt-6 w-full max-w-2xl text-left">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider mb-2">
              Conversational Search Examples:
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleQueries.map((q) => (
                <button
                  key={q}
                  onClick={() => router.push(`/search?q=${encodeURIComponent(q)}`)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-350 transition-all font-medium cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Decision vs Listing Comparison */}
      <section className="py-16 max-w-5xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-teal-600 dark:text-teal-400 font-bold text-xs uppercase tracking-wider">A New Paradigm</span>
            <h3 className="text-2xl font-black text-slate-905 dark:text-white mt-1">Decision & Access Intelligence</h3>
            <p className="text-xs text-slate-550 dark:text-slate-400 mt-3 leading-relaxed">
              Directories show you lists of hundreds of doctors, placing the burden of choice, insurance screening, and coordination on you. CareMatch AI maps out your entire treatment journey.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 flex gap-3">
              <span className="font-extrabold text-rose-600 shrink-0 text-sm">✕</span>
              <div>
                <p className="font-bold text-xs text-slate-800 dark:text-slate-200">The Commodity Way</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Static doctor lists, star counts, and external links that send patients away.</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-950/10 border border-teal-100 dark:border-teal-900/30 flex gap-3">
              <span className="font-extrabold text-teal-600 shrink-0 text-sm">✓</span>
              <div>
                <p className="font-bold text-xs text-slate-850 dark:text-slate-200">The CareMatch Intelligence Way</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Visual care paths, multi-dimensional quality scores, out-of-pocket guidance, and B2B B2C scheduling integrations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Ecosystem Matrix */}
      <section className="bg-slate-100 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-850 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <Brain className="h-6 w-6 text-teal-650" />
              The Healthcare Operating System
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              CareMatch AI serves as the discovery and access layer of a larger connected digital health environment.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full min-w-[600px] sm:min-w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Product Module</th>
                  <th className="px-6 py-4">Platform Role</th>
                  <th className="px-6 py-4 text-right">Ecosystem Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                {ecosystemProducts.map((prod) => (
                  <tr key={prod.name} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                    <td className="px-6 py-4 font-bold text-slate-850 dark:text-white flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-teal-500" />
                      {prod.name}
                    </td>
                    <td className="px-6 py-4 text-slate-550 dark:text-slate-455">{prod.role}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-350 border border-teal-100 dark:border-teal-900/50">
                        {prod.badge}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
