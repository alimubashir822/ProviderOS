"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { matchProviders, MatchResult } from "@/lib/matchingEngine";
import ProviderCard from "@/components/ProviderCard";
import MapView from "@/components/MapView";
import { Search, Sparkles, RefreshCw, AlertCircle } from "lucide-react";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [activeProviderId, setActiveProviderId] = useState<string>("");

  // Filters state
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [insuranceFilter, setInsuranceFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [telehealthFilter, setTelehealthFilter] = useState(false);
  const [newPatientsFilter, setNewPatientsFilter] = useState(false);

  useEffect(() => {
    setQuery(initialQuery);
    executeSearch(initialQuery);
  }, [initialQuery]);

  const executeSearch = (searchVal: string) => {
    const matched = matchProviders(searchVal);
    setResults(matched);
    if (matched.length > 0) {
      setActiveProviderId(matched[0].provider.id);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(query);
  };

  const resetFilters = () => {
    setSpecialtyFilter("all");
    setInsuranceFilter("all");
    setGenderFilter("all");
    setTelehealthFilter(false);
    setNewPatientsFilter(false);
    setQuery("");
    executeSearch("");
  };

  // Perform client side filters on match outcomes
  const filteredResults = results.filter((item) => {
    if (specialtyFilter !== "all" && item.provider.specialty !== specialtyFilter) {
      return false;
    }
    if (insuranceFilter !== "all" && !item.provider.insuranceAccepted.includes(insuranceFilter)) {
      return false;
    }
    if (genderFilter !== "all" && item.provider.gender !== genderFilter) {
      return false;
    }
    if (telehealthFilter && !item.provider.telehealth) {
      return false;
    }
    if (newPatientsFilter && !item.provider.newPatients) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-grow flex flex-col gap-6">
      
      {/* Search Input Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex-grow w-full sm:max-w-xl">
          <form onSubmit={handleSearchSubmit} className="flex gap-2 border border-slate-205 dark:border-slate-700 rounded-xl p-1 focus-within:border-teal-500/50 bg-slate-50/50 dark:bg-slate-950/20">
            <div className="flex-grow flex items-center px-2 gap-2">
              <Search className="h-4 w-4 text-slate-450 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe symptoms, e.g. 'dermatologist in Dallas accepting Aetna'..."
                className="w-full bg-transparent border-none outline-none text-xs text-slate-850 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-teal-650 hover:bg-teal-600 text-white font-bold text-xs tracking-wide transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-950 font-bold px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side Filters + Results */}
        <div className="lg:col-span-8 flex flex-col gap-5 w-full">
          
          {/* Quick Filters Row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-2xl text-xs w-full">
            {/* Specialty */}
            <div className="flex flex-col gap-1 w-full sm:w-[150px]">
              <span className="font-bold text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Specialty</span>
              <select
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-transparent text-slate-700 dark:text-slate-250 focus:outline-teal-500 dark:bg-slate-900"
              >
                <option value="all">All Specialties</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Psychiatry & Counseling">Psychiatry</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Dentistry">Dentistry</option>
              </select>
            </div>

            {/* Insurance */}
            <div className="flex flex-col gap-1 w-full sm:w-[150px]">
              <span className="font-bold text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Insurance</span>
              <select
                value={insuranceFilter}
                onChange={(e) => setInsuranceFilter(e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-transparent text-slate-705 dark:text-slate-250 focus:outline-teal-500 dark:bg-slate-900"
              >
                <option value="all">All Insurance</option>
                <option value="Aetna">Aetna</option>
                <option value="Blue Cross Blue Shield">Blue Cross</option>
                <option value="UnitedHealthcare">UnitedHealthcare</option>
                <option value="Cigna">Cigna</option>
              </select>
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-1 w-full sm:w-[130px]">
              <span className="font-bold text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Doctor Gender</span>
              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-800 rounded-lg bg-transparent text-slate-700 dark:text-slate-250 focus:outline-teal-500 dark:bg-slate-900"
              >
                <option value="all">Any Gender</option>
                <option value="female">Female doctor</option>
                <option value="male">Male doctor</option>
              </select>
            </div>

            {/* Checkbox filters */}
            <div className="flex items-center gap-4 sm:self-end h-auto sm:h-[38px] py-1.5 sm:py-0 px-1">
              <label className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={telehealthFilter}
                  onChange={(e) => setTelehealthFilter(e.target.checked)}
                  className="rounded text-teal-650 focus:ring-teal-500 h-4 w-4 cursor-pointer"
                />
                Telehealth
              </label>
              <label className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newPatientsFilter}
                  onChange={(e) => setNewPatientsFilter(e.target.checked)}
                  className="rounded text-teal-655 focus:ring-teal-505 h-4 w-4 cursor-pointer"
                />
                New Patients
              </label>
            </div>
          </div>

          {/* Results Summary Info */}
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 px-1">
            <span>
              Showing <strong className="text-slate-850 dark:text-white">{filteredResults.length}</strong> providers
            </span>
            <span className="flex items-center gap-1 font-bold text-[9px] uppercase text-teal-650 bg-teal-50 dark:bg-teal-950/20 px-2.5 py-1 rounded">
              <Sparkles className="h-3 w-3" />
              Access Index Sorted
            </span>
          </div>

          {/* Result Cards Container */}
          <div className="flex flex-col gap-4">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <div
                  key={item.provider.id}
                  onClick={() => setActiveProviderId(item.provider.id)}
                  className={`cursor-pointer transition-all ${
                    activeProviderId === item.provider.id 
                      ? "ring-2 ring-teal-500 ring-offset-2 dark:ring-offset-slate-950 rounded-2xl" 
                      : ""
                  }`}
                >
                  <ProviderCard
                    provider={item.provider}
                    clinic={item.clinic}
                    matchScore={item.score}
                    matchReasons={item.matchReasons}
                    explanation={item.explanation}
                  />
                </div>
              ))
            ) : (
              <div className="p-12 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-center flex flex-col items-center gap-3">
                <AlertCircle className="h-10 w-10 text-slate-400" />
                <h4 className="font-extrabold text-slate-800 dark:text-white text-base">No matches found</h4>
                <p className="text-xs text-slate-500 max-w-sm">
                  Try adjusting filters or modifying search keywords.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-slate-905 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side Maps Discovery Column */}
        <div className="lg:col-span-4 w-full">
          <MapView
            providers={filteredResults.map(item => item.provider)}
            activeProviderId={activeProviderId}
            onSelectProvider={setActiveProviderId}
          />
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-grow flex items-center justify-center py-24">
          <div className="flex flex-col items-center gap-3 text-sm font-semibold text-slate-500">
            <RefreshCw className="h-8 w-8 text-teal-600 animate-spin" />
            Loading Matching Engine...
          </div>
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}
