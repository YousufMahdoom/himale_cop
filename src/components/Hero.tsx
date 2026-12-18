"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { assetPath } from "@/lib/assetPath";
import {
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Sparkles,
  ExternalLink,
  Pill,
} from "lucide-react";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const { phase, timeString, isSunVisible, sunMoonProgress, setPhaseManually } = useTheme();

  // Celestial horizontal and vertical arc calculations
  // x: 6% (left horizon) -> 50% (zenith) -> 94% (right horizon)
  const xPercent = 6 + sunMoonProgress * 88;
  // y: 76% (near horizon) -> 8% (zenith peak at midday / midnight)
  const yPercent = 76 - 68 * Math.sin(sunMoonProgress * Math.PI);

  const handleCyclePhase = () => {
    if (phase === "dawn") setPhaseManually("day");
    else if (phase === "day") setPhaseManually("dusk");
    else if (phase === "dusk") setPhaseManually("night");
    else setPhaseManually("dawn");
  };

  const handleOrbKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCyclePhase();
    }
  };

  return (
    <section className="hero-section" id="hero-banner">
      {/* Background Hero Image with Dynamic Overlay */}
      <div className="hero-media-wrapper">
        <Image
          src={assetPath("/images/hero-banner.jpg")}
          alt="Himale Group Industrial Infrastructure"
          fill
          priority
          sizes="100vw"
          className="hero-bg-image"
        />
        <div className={`hero-lighting-overlay overlay-${phase}`} />
        <div className="hero-mesh-gradient" />
        <div className="hero-blueprint-grid" aria-hidden="true" />
      </div>

      {/* Celestial Sky Arc (Interactive Sun & Moon Glide) */}
      <div className="hero-sky-celestial-track-container" aria-label="Celestial Sky Arc">
        <svg
          className="celestial-arc-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 6 76 Q 50 -10 94 76"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.35"
            strokeDasharray="1.5 2"
          />
        </svg>
        <div
          className={`moving-celestial-traveler ${isSunVisible ? "is-sun" : "is-moon"}`}
          style={{
            left: `${xPercent}%`,
            top: `${yPercent}%`,
          }}
          onClick={handleCyclePhase}
          onKeyDown={handleOrbKeyDown}
          title="Click to cycle atmospheric time (Dawn → Day → Dusk → Night)"
          aria-label={`Current atmosphere: ${phase} at ${timeString}. Activate to cycle time of day.`}
          role="button"
          tabIndex={0}
        >
          {isSunVisible ? (
            <div className={`celestial-sun-sphere sun-phase-${phase}`}>
              <div className="sun-inner-core" />
              <div className="sun-middle-corona" />
              <div className="sun-outer-flare" />
            </div>
          ) : (
            <div className="celestial-moon-sphere">
              <div className="moon-lunar-core">
                <div className="lunar-crater cr-1" />
                <div className="lunar-crater cr-2" />
                <div className="lunar-crater cr-3" />
              </div>
              <div className="moon-ambient-halo" />

              <div className="orbiting-star st-1">✦</div>
              <div className="orbiting-star st-2">★</div>
              <div className="orbiting-star st-3">✦</div>
            </div>
          )}

          <span className={`celestial-orbiting-tooltip ${isSunVisible ? "" : "moon-tooltip"}`}>
            <span className="tooltip-title">{phase.toUpperCase()}</span>
            <span className="tooltip-time">{timeString}</span>
          </span>
        </div>
      </div>

      <div className="container hero-container">
        {/* Top Floating Badge */}
        <div className="hero-badge-wrap hero-anim-badge">
          <div className="hero-pill-badge">
            <Sparkles size={14} className="badge-sparkle-icon" />
            <span className="badge-text">
              Trusted Partner of Sri Lankan Industry, Logistics &amp; Healthcare Since 2012
            </span>
            <span className="badge-status-dot" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="hero-title hero-anim-title">
          Engineering Resilient Solutions in{" "}
          <span className="title-gradient-accent">
            Power, Cold Chain, Cool Rooms &amp; Healthcare
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-description hero-anim-desc">
          From North Western Province origins in Kurunegala to nationwide industrial &amp; retail expansion.
          Himale Group delivers high-capacity backup generators, advanced solar water heaters,
          refrigerated freezer trucks, modular walk-in cool rooms, wholesale pharmaceutical distribution,
          and luxury cosmetics.
        </p>

        {/* Action Buttons */}
        <div className="hero-cta-group hero-anim-cta">
          <button
            type="button"
            className="hero-primary-btn"
            onClick={onOpenQuoteModal}
            id="hero-request-quote-btn"
          >
            <span>Request Fast Quote</span>
            <ArrowRight size={18} />
          </button>

          <a href="#calculator" className="hero-secondary-btn">
            <Calculator size={18} />
            <span>Facility Sizing Calculator</span>
          </a>

          <a
            href="https://himale.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cosmetics-highlight-btn"
          >
            <Sparkles size={16} />
            <span>Himale Cosmetics (himale.lk)</span>
            <ExternalLink size={14} />
          </a>
        </div>

        {/* 6 Flagship Service Mini-Cards */}
        <div className="hero-mini-pillars hero-anim-pillars">
          <Link href="/power-solutions" className="mini-pillar-card accent-power">
            <div className="mini-icon-box power-accent">
              <Zap size={20} />
            </div>
            <div className="mini-content">
              <h4>Power Solutions</h4>
              <p>5kVA – 4375kVA Welland &amp; LEEGA</p>
            </div>
            <ArrowUpRight size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </Link>

          <Link href="/solar-water-heater" className="mini-pillar-card accent-solar">
            <div className="mini-icon-box solar-accent">
              <Sun size={20} />
            </div>
            <div className="mini-content">
              <h4>Solar Water Heating</h4>
              <p>Evacuated Tube Tech (Est. 2012)</p>
            </div>
            <ArrowUpRight size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </Link>

          <Link href="/freezer-truck" className="mini-pillar-card accent-truck">
            <div className="mini-icon-box truck-accent">
              <Truck size={20} />
            </div>
            <div className="mini-content">
              <h4>Cold Cargo Fleet</h4>
              <p>-20°C Himale-Owned Trucks</p>
            </div>
            <ArrowUpRight size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </Link>

          <Link href="/cool-rooms" className="mini-pillar-card accent-coolroom">
            <div className="mini-icon-box coolroom-accent">
              <ThermometerSnowflake size={20} />
            </div>
            <div className="mini-content">
              <h4>Cool Rooms</h4>
              <p>Walk-In Chiller &amp; Freezer Storage</p>
            </div>
            <ArrowUpRight size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </Link>

          <Link href="/pharmaceuticals" className="mini-pillar-card accent-pharma">
            <div className="mini-icon-box pharma-accent">
              <Pill size={20} />
            </div>
            <div className="mini-content">
              <h4>Pharmaceuticals</h4>
              <p>Retail &amp; Wholesale Supply</p>
            </div>
            <ArrowUpRight size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </Link>

          <a
            href="https://himale.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="mini-pillar-card accent-cosmetics cosmetics-border-accent"
          >
            <div className="mini-icon-box cosmetics-accent">
              <Sparkles size={20} />
            </div>
            <div className="mini-content">
              <h4>Himale Cosmetics</h4>
              <p>Visit himale.lk Store</p>
            </div>
            <ExternalLink size={14} className="mini-pillar-arrow" aria-hidden="true" />
          </a>
        </div>

        {/* Live Metrics Ribbon */}
        <div className="hero-stats-bar hero-anim-stats">
          <div className="stat-item">
            <span className="stat-number">12+</span>
            <span className="stat-label">Years of Proven Industry Track Record</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">1,500+</span>
            <span className="stat-label">Industrial &amp; Domestic Installations</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">Provinces Served Across Sri Lanka</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">On-Call Technical &amp; Breakdown Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
