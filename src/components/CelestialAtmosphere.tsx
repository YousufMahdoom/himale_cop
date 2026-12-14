"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";

export default function CelestialAtmosphere() {
  const { phase, sunMoonProgress, isSunVisible, hour } = useTheme();

  // Celestial horizontal and vertical arc
  // Progress 0 = East horizon (left), 0.5 = Zenith (high center), 1 = West horizon (right)
  const leftPercent = 10 + sunMoonProgress * 80;
  // Parabolic arc for height: peak at progress = 0.5
  const topPercent = 65 - Math.sin(sunMoonProgress * Math.PI) * 45;

  return (
    <div className={`celestial-backdrop phase-${phase}`} aria-hidden="true">
      {/* Sky dynamic gradient layer */}
      <div className="sky-gradient-layer" />

      {/* Night stars layer */}
      <div className={`stars-layer ${phase === "night" ? "active" : ""}`}>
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

      {/* Sun or Moon Celestial Body */}
      <div
        className="celestial-orb-container"
        style={{
          left: `${leftPercent}%`,
          top: `${topPercent}%`,
        }}
      >
        {isSunVisible ? (
          <div className={`sun-orb sun-${phase}`}>
            <div className="sun-core" />
            <div className="sun-corona" />
            <div className="sun-rays" />
            <div className="sun-lens-flare" />
          </div>
        ) : (
          <div className="moon-orb">
            <div className="moon-core">
              <div className="moon-crater c1" />
              <div className="moon-crater c2" />
              <div className="moon-crater c3" />
            </div>
            <div className="moon-glow" />
            <div className="moon-halo" />
          </div>
        )}
      </div>

      {/* Floating subtle ambient clouds */}
      <div className="cloud-layer">
        <div className="cloud c-slow" />
        <div className="cloud c-fast" />
      </div>

      {/* Subtle horizon glow */}
      <div className={`horizon-glow glow-${phase}`} />
    </div>
  );
}
