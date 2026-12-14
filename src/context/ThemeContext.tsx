"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type DayNightPhase = "dawn" | "day" | "dusk" | "night";

interface ThemeContextType {
  phase: DayNightPhase;
  hour: number; // 0 to 23.99
  isAuto: boolean;
  timeString: string;
  setHour: (hour: number) => void;
  setPhaseManually: (phase: DayNightPhase) => void;
  toggleAutoMode: () => void;
  sunMoonProgress: number; // 0 to 1 representing celestial position
  isSunVisible: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function determinePhase(hour: number): DayNightPhase {
  if (hour >= 5.5 && hour < 9) return "dawn";
  if (hour >= 9 && hour < 17) return "day";
  if (hour >= 17 && hour < 19.5) return "dusk";
  return "night";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isAuto, setIsAuto] = useState<boolean>(true);
  const [hour, setHourState] = useState<number>(14); // Default early afternoon
  const [phase, setPhase] = useState<DayNightPhase>("day");

  // Sync with real-time clock when in auto mode
  useEffect(() => {
    const updateRealTime = () => {
      const now = new Date();
      const currentHour = now.getHours() + now.getMinutes() / 60;
      if (isAuto) {
        setHourState(currentHour);
        setPhase(determinePhase(currentHour));
      }
    };

    updateRealTime();
    const interval = setInterval(updateRealTime, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, [isAuto]);

  // Apply data-theme to HTML root
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", phase);
  }, [phase]);

  const setHour = (newHour: number) => {
    setIsAuto(false);
    setHourState(newHour);
    setPhase(determinePhase(newHour));
  };

  const setPhaseManually = (newPhase: DayNightPhase) => {
    setIsAuto(false);
    setPhase(newPhase);
    switch (newPhase) {
      case "dawn":
        setHourState(7);
        break;
      case "day":
        setHourState(13);
        break;
      case "dusk":
        setHourState(18);
        break;
      case "night":
        setHourState(22);
        break;
    }
  };

  const toggleAutoMode = () => {
    if (!isAuto) {
      const now = new Date();
      const currentHour = now.getHours() + now.getMinutes() / 60;
      setHourState(currentHour);
      setPhase(determinePhase(currentHour));
      setIsAuto(true);
    } else {
      setIsAuto(false);
    }
  };

  // Celestial progress calculations (Sun: 6am to 6pm, Moon: 6pm to 6am)
  const isSunVisible = hour >= 6 && hour < 18.5;
  let sunMoonProgress = 0;
  if (isSunVisible) {
    sunMoonProgress = (hour - 6) / 12.5; // 0 at 6am to 1 at 18:30
  } else {
    // Moon progresses from 18:30 to 6am
    const moonHour = hour >= 18.5 ? hour - 18.5 : hour + 5.5;
    sunMoonProgress = moonHour / 11.5;
  }
  sunMoonProgress = Math.min(Math.max(sunMoonProgress, 0), 1);

  // Formatted string
  const h = Math.floor(hour);
  const m = Math.floor((hour % 1) * 60);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayHour = h % 12 === 0 ? 12 : h % 12;
  const timeString = `${displayHour.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${ampm}`;

  return (
    <ThemeContext.Provider
      value={{
        phase,
        hour,
        isAuto,
        timeString,
        setHour,
        setPhaseManually,
        toggleAutoMode,
        sunMoonProgress,
        isSunVisible,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
