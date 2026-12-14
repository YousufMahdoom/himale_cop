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
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Pill,
  Moon,
  Sunrise,
  Sunset,
} from "lucide-react";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const { phase, timeString, isSunVisible, sunMoonProgress, setPhaseManually, hour } = useTheme();

  // Celestial horizontal and vertical arc calculations
  // Matches the user's drawn curve across the top of the hero
  // x: 6% (left horizon) -> 50% (zenith) -> 94% (right horizon)
  const xPercent = 6 + sunMoonProgress * 88;
  // y: 76% (near horizon) -> 8% (zenith peak at midday / midnight)
  const yPercent = 76 - 68 * Math.sin(sunMoonProgress * Math.PI);


  // Cycle to next phase when clicking celestial body
  const handleCyclePhase = () => {
    if (phase === "dawn") setPhaseManually("day");
    else if (phase === "day") setPhaseManually("dusk");
    else if (phase === "dusk") setPhaseManually("night");
    else setPhaseManually("dawn");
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
      </div>

      {/* ========================================================
          INVISIBLE CELESTIAL SKY ARC (NATURAL SUN & MOON GLIDE)
          Travels smoothly along the invisible curved trajectory
         ======================================================== */}
      <div className="hero-sky-celestial-track-container" aria-label="Celestial Sky Arc">
        {/* THE TRAVELING CELESTIAL BODY (SUN OR MOON) ALONG THE INVISIBLE CURVE */}
        <div
          className={`moving-celestial-traveler ${isSunVisible ? "is-sun" : "is-moon"}`}
          style={{
            left: `${xPercent}%`,
            top: `${yPercent}%`,
          }}
          onClick={handleCyclePhase}
          title="Click to cycle atmospheric time (Dawn → Day → Dusk → Night)"
          role="button"
          tabIndex={0}
        >
          {isSunVisible ? (
            /* GLOWING NATURAL SUN */
            <div className={`celestial-sun-sphere sun-phase-${phase}`}>
              <div className="sun-inner-core" />
              <div className="sun-middle-corona" />
              <div className="sun-outer-flare" />
              <div className="sun-light-rays" />
              <div className="sun-lens-burst" />
            </div>
          ) : (
            /* GLOWING NATURAL MOON */
            <div className="celestial-moon-sphere">
              <div className="moon-lunar-core">
                <div className="lunar-crater cr-1" />
                <div className="lunar-crater cr-2" />
                <div className="lunar-crater cr-3" />
              </div>
              <div className="moon-ambient-halo" />
              <div className="moon-starlight-glow" />

              {/* Orbiting Starlight Particles */}
              <div className="orbiting-star st-1">✦</div>
              <div className="orbiting-star st-2">★</div>
              <div className="orbiting-star st-3">✦</div>
            </div>
          )}
        </div>
      </div>

      <div className="container hero-container">
        {/* Top Floating Badge */}
        <div className="hero-badge-wrap hero-anim-badge">
          <div className="hero-pill-badge">
            <Sparkles size={14} className="badge-sparkle-icon" />
            <span className="badge-text">
              Trusted Partner of Sri Lankan Industry, Logistics & Healthcare Since 2012
            </span>
            <span className="badge-status-dot" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="hero-title hero-anim-title">
          Engineering Resilient Solutions in{" "}
          <span className="title-gradient-accent">
            Power, Cold Chain, Cool Rooms & Healthcare
          </span>
        </h1>

        {/* Subtitle with legacy details */}
        <p className="hero-description hero-anim-desc">
          From North Western Province origins in Kurunegala to nationwide industrial & retail expansion. 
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
          <Link href="/power-solutions" className="mini-pillar-card">
            <div className="mini-icon-box power-accent">
              <Zap size={20} />
            </div>
            <div className="mini-content">
              <h4>Power Solutions</h4>
              <p>10kVA - 2500kVA Generators</p>
            </div>
          </Link>

          <Link href="/solar-water-heater" className="mini-pillar-card">
            <div className="mini-icon-box solar-accent">
              <Sun size={20} />
            </div>
            <div className="mini-content">
              <h4>Solar Water Heating</h4>
              <p>Evacuated Tube Tech (Est. 2012)</p>
            </div>
          </Link>

          <Link href="/freezer-truck" className="mini-pillar-card">
            <div className="mini-icon-box truck-accent">
              <Truck size={20} />
            </div>
            <div className="mini-content">
              <h4>Cold Cargo Fleet</h4>
              <p>-20°C Himale-Owned Trucks</p>
            </div>
          </Link>

          <Link href="/cool-rooms" className="mini-pillar-card">
            <div className="mini-icon-box coolroom-accent">
              <ThermometerSnowflake size={20} />
            </div>
            <div className="mini-content">
              <h4>Cool Rooms</h4>
              <p>Walk-In Chiller & Freezer Storage</p>
            </div>
          </Link>

          <Link href="/pharmaceuticals" className="mini-pillar-card">
            <div className="mini-icon-box pharma-accent">
              <Pill size={20} />
            </div>
            <div className="mini-content">
              <h4>Pharmaceuticals</h4>
              <p>Retail & Wholesale Supply</p>
            </div>
          </Link>

          <a
            href="https://himale.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="mini-pillar-card cosmetics-border-accent"
          >
            <div className="mini-icon-box cosmetics-accent">
              <Sparkles size={20} />
            </div>
            <div className="mini-content">
              <h4>Himale Cosmetics</h4>
              <p>Visit himale.lk Store ↗</p>
            </div>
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
            <span className="stat-label">Industrial & Domestic Installations</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">Provinces Served Across Sri Lanka</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">On-Call Technical & Breakdown Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
