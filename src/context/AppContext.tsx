"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Appointment, Referral, INITIAL_APPOINTMENTS, INITIAL_REFERRALS } from "@/lib/mockData";

interface AppContextType {
  appointments: Appointment[];
  referrals: Referral[];
  currentRole: "patient" | "provider";
  activeProviderId: string;
  toggleRole: () => void;
  setActiveProviderId: (id: string) => void;
  addAppointment: (appointment: Omit<Appointment, "id" | "status">) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment["status"]) => void;
  addReferral: (referral: Omit<Referral, "id" | "status" | "date">) => Referral;
  updateReferralStatus: (id: string, status: Referral["status"]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [currentRole, setCurrentRole] = useState<"patient" | "provider">("patient");
  const [activeProviderId, setActiveProviderId] = useState<string>("p1");

  useEffect(() => {
    // Load initial data from localStorage if available, otherwise use initial sets
    const storedAppts = localStorage.getItem("carematch_appointments");
    const storedRefs = localStorage.getItem("carematch_referrals");

    if (storedAppts) {
      setAppointments(JSON.parse(storedAppts));
    } else {
      setAppointments(INITIAL_APPOINTMENTS);
      localStorage.setItem("carematch_appointments", JSON.stringify(INITIAL_APPOINTMENTS));
    }

    if (storedRefs) {
      setReferrals(JSON.parse(storedRefs));
    } else {
      setReferrals(INITIAL_REFERRALS);
      localStorage.setItem("carematch_referrals", JSON.stringify(INITIAL_REFERRALS));
    }
  }, []);

  const toggleRole = () => {
    setCurrentRole(prev => (prev === "patient" ? "provider" : "patient"));
  };

  const addAppointment = (newAppt: Omit<Appointment, "id" | "status">) => {
    const created: Appointment = {
      ...newAppt,
      id: `appt-${Date.now()}`,
      status: "confirmed"
    };
    const updated = [created, ...appointments];
    setAppointments(updated);
    localStorage.setItem("carematch_appointments", JSON.stringify(updated));
    return created;
  };

  const updateAppointmentStatus = (id: string, status: Appointment["status"]) => {
    const updated = appointments.map(appt => 
      appt.id === id ? { ...appt, status } : appt
    );
    setAppointments(updated);
    localStorage.setItem("carematch_appointments", JSON.stringify(updated));
  };

  const addReferral = (newRef: Omit<Referral, "id" | "status" | "date">) => {
    const created: Referral = {
      ...newRef,
      id: `ref-${Date.now()}`,
      status: "pending",
      date: new Date().toISOString().split("T")[0]
    };
    const updated = [created, ...referrals];
    setReferrals(updated);
    localStorage.setItem("carematch_referrals", JSON.stringify(updated));
    return created;
  };

  const updateReferralStatus = (id: string, status: Referral["status"]) => {
    const updated = referrals.map(ref => 
      ref.id === id ? { ...ref, status } : ref
    );
    setReferrals(updated);
    localStorage.setItem("carematch_referrals", JSON.stringify(updated));
  };

  return (
    <AppContext.Provider
      value={{
        appointments,
        referrals,
        currentRole,
        activeProviderId,
        toggleRole,
        setActiveProviderId,
        addAppointment,
        updateAppointmentStatus,
        addReferral,
        updateReferralStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
