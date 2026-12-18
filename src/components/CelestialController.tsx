"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Sunrise, Sunset, Clock, SlidersHorizontal, Sparkles } from "lucide-react";

export default function CelestialController() {
  const { phase, hour, isAuto, timeString, setHour, setPhaseManually, toggleAutoMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="celestial-controller-wrapper" ref={wrapperRef}>
      <div className="celestial-pill-bar">
        <div className="time-indicator" title={`Local Time: ${timeString}`}>
          <span className="live-pulse" />
          <span className="time-text">{timeString}</span>
          <span className="phase-badge">{phase.toUpperCase()}</span>
        </div>

        <div className="quick-phase-btns" role="group" aria-label="Time of day theme presets">
          <button
            type="button"
            className={`phase-btn ${phase === "dawn" && !isAuto ? "active" : ""}`}
            onClick={() => setPhaseManually("dawn")}
            title="Sunrise / Dawn (07:00 AM)"
            aria-label="Switch to Dawn"
            aria-pressed={phase === "dawn" && !isAuto}
          >
            <Sunrise size={15} />
            <span className="btn-label">Dawn</span>
          </button>

          <button
            type="button"
            className={`phase-btn ${phase === "day" && !isAuto ? "active" : ""}`}
            onClick={() => setPhaseManually("day")}
            title="Daylight (01:00 PM)"
            aria-label="Switch to Day"
            aria-pressed={phase === "day" && !isAuto}
          >
            <Sun size={15} />
            <span className="btn-label">Day</span>
          </button>

          <button
            type="button"
            className={`phase-btn ${phase === "dusk" && !isAuto ? "active" : ""}`}
            onClick={() => setPhaseManually("dusk")}
            title="Sunset / Dusk (06:00 PM)"
            aria-label="Switch to Dusk"
            aria-pressed={phase === "dusk" && !isAuto}
          >
            <Sunset size={15} />
            <span className="btn-label">Dusk</span>
          </button>

          <button
            type="button"
            className={`phase-btn ${phase === "night" && !isAuto ? "active" : ""}`}
            onClick={() => setPhaseManually("night")}
            title="Night / Starlight (10:00 PM)"
            aria-label="Switch to Night"
            aria-pressed={phase === "night" && !isAuto}
          >
            <Moon size={15} />
            <span className="btn-label">Night</span>
          </button>

          <button
            type="button"
            className={`phase-btn auto-btn ${isAuto ? "active" : ""}`}
            onClick={toggleAutoMode}
            title={isAuto ? "Real-time clock active" : "Enable real-time clock"}
            aria-label="Toggle Auto Mode"
            aria-pressed={isAuto}
          >
            <Clock size={15} />
            <span className="btn-label">Auto</span>
          </button>
        </div>

        <button
          type="button"
          className={`slider-toggle-btn ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          title="Custom time scrub slider"
          aria-label="Toggle time slider"
          aria-expanded={isOpen}
        >
          <SlidersHorizontal size={14} />
        </button>
      </div>

      {isOpen && (
        <div className="celestial-slider-drawer" role="region" aria-label="Celestial Time Simulator">
          <div className="slider-header">
            <span className="slider-title">
              <Sparkles size={13} className="text-amber-400" />
              Celestial Simulator (Drag to glide Sun &amp; Moon)
            </span>
            <span className="slider-val">{timeString}</span>
          </div>
          <div className="slider-input-container">
            <span className="slider-label">00:00</span>
            <input
              type="range"
              min="0"
              max="23.9"
              step="0.1"
              value={hour}
              onChange={(e) => setHour(parseFloat(e.target.value))}
              className="celestial-range-input"
              aria-label="Time of day hour slider"
            />
            <span className="slider-label">23:59</span>
          </div>
          <div className="slider-ticks">
            <span>Midnight</span>
            <span>Dawn</span>
            <span>Noon</span>
            <span>Sunset</span>
            <span>Night</span>
          </div>
        </div>
      )}
    </div>
  );
}
