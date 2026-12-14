"use client";

import React, { useState } from "react";
import { useTheme, DayNightPhase } from "@/context/ThemeContext";
import { Sun, Moon, Sunrise, Sunset, Clock, SlidersHorizontal, Sparkles } from "lucide-react";

export default function CelestialController() {
  const { phase, hour, isAuto, timeString, setHour, setPhaseManually, toggleAutoMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="celestial-controller-wrapper">
      <div className="celestial-pill-bar">
        {/* Time display with current state indicator */}
        <div className="time-indicator" title={`Local Time: ${timeString}`}>
          <span className="live-pulse" />
          <span className="time-text">{timeString}</span>
          <span className="phase-badge">{phase.toUpperCase()}</span>
        </div>

        {/* Quick Phase Buttons */}
        <div className="quick-phase-btns">
          <button
            type="button"
            className={`phase-btn ${phase === "dawn" && !isAuto ? "active" : ""}`}
            onClick={() => setPhaseManually("dawn")}
            title="Sunrise / Dawn (07:00 AM)"
            aria-label="Switch to Dawn"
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
          >
            <Moon size={15} />
            <span className="btn-label">Night</span>
          </button>

          {/* Auto Mode Toggle */}
          <button
            type="button"
            className={`phase-btn auto-btn ${isAuto ? "active" : ""}`}
            onClick={toggleAutoMode}
            title={isAuto ? "Real-time clock active" : "Enable real-time clock"}
            aria-label="Toggle Auto Mode"
          >
            <Clock size={15} />
            <span className="btn-label">Auto</span>
          </button>
        </div>

        {/* Expand Slider Toggle */}
        <button
          type="button"
          className="slider-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          title="Custom time scrub slider"
          aria-label="Toggle time slider"
        >
          <SlidersHorizontal size={14} />
        </button>
      </div>

      {/* Expanded Interactive Time Slider */}
      {isOpen && (
        <div className="celestial-slider-drawer">
          <div className="slider-header">
            <span className="slider-title">
              <Sparkles size={13} className="text-amber-400" />
              Interactive Celestial Simulator (Drag to rotate Sun & Moon)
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
            />
            <span className="slider-label">23:59</span>
          </div>
          <div className="slider-ticks">
            <span>Midnight 🌙</span>
            <span>Dawn 🌅</span>
            <span>Noon ☀️</span>
            <span>Sunset 🌇</span>
            <span>Night 🌌</span>
          </div>
        </div>
      )}
    </div>
  );
}
