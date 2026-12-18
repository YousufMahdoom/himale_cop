"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

export default function CelestialAtmosphere() {
  const { phase } = useTheme();

  return (
    <div className={`celestial-backdrop phase-${phase}`} aria-hidden="true">
      <div className="sky-gradient-layer" />

      {/* Subtle twinkling starfield during night & dusk */}
      <div className={`stars-layer ${phase === "night" || phase === "dusk" ? "active" : ""}`}>
        <div className="star s1" />
        <div className="star s2" />
        <div className="star s3" />
        <div className="star s4" />
        <div className="star s5" />
        <div className="star s6" />
        <div className="star s7" />
        <div className="star s8" />
        <div className="star s9" />
        <div className="star s10" />
        <div className="star s11" />
        <div className="star s12" />
      </div>

      {/* Subtle horizon atmospheric glow */}
      <div className={`horizon-glow glow-${phase}`} />
    </div>
  );
}
