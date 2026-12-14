"use client";

import React from "react";
import {
  Calendar,
  MapPin,
  TrendingUp,
  Award,
  Store,
  Sparkles,
  HeartPulse,
  Sun,
  Truck,
  Zap,
  ThermometerSnowflake,
} from "lucide-react";

export default function LegacyTimeline() {
  const milestones = [
    {
      year: "2012",
      title: "Founding Venture: Solar Power Water Heating",
      province: "North Western Province (Kurunegala HQ)",
      description:
        "Himale Group was established with its maiden commercial operation: importing and installing state-of-the-art evacuated tube Solar Power Water Heating systems. Successfully serving domestic homeowners and boutique resorts across North Western Province.",
      icon: Sun,
    },
    {
      year: "2014",
      title: "Logistics & Industrial Power Expansion",
      province: "Expansion into Southern & Central Provinces",
      description:
        "Launched the second and third business dimensions: importing cold cargo freezer trucks for supermarket supply chains and high-capacity industrial diesel generators to address national energy continuity challenges.",
      icon: Truck,
    },
    {
      year: "2018",
      title: "Modular Cool Rooms & Cold Storage Division",
      province: "North Central, Western & Islandwide",
      description:
        "Expanded our cold chain engineering beyond transport into turnkey walk-in cool rooms, chiller bays, and -22°C deep-freeze storage facilities for supermarkets, seafood exporters, dairy plants, and medical supply depots.",
      icon: ThermometerSnowflake,
    },
    {
      year: "Today",
      title: "Turnkey Industrial Partner & Retail Group",
      province: "Islandwide Operations Across All 9 Provinces",
      description:
        "Consolidated into a premier multi-dimensional trading and engineering powerhouse with specialized engineering divisions, 24/7 technical breakdown units, and established retail pharmaceutical & trading subsidiaries.",
      icon: Zap,
    },
  ];

  return (
    <section className="legacy-section" id="legacy">
      <div className="container">
        <div className="section-head text-center">
          <div className="inline-badge">
            <Award size={14} className="text-amber-400" />
            <span>Our Journey of Excellence</span>
          </div>
          <h2 className="section-main-title">A Legacy Built on Trust, Quality & Growth</h2>
          <p className="section-subtitle">
            From our founding headquarters in Kurunegala in 2012 to delivering high-impact industrial
            power, solar energy, and cold storage infrastructure across Sri Lanka.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="timeline-grid">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={m.year} className="timeline-card">
                <div className="timeline-top">
                  <div className="timeline-year-badge">{m.year}</div>
                  <div className="timeline-icon-box">
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="timeline-card-title">{m.title}</h3>
                <div className="timeline-location">
                  <MapPin size={14} />
                  <span>{m.province}</span>
                </div>
                <p className="timeline-card-desc">{m.description}</p>
                <div className="timeline-card-accent" />
              </div>
            );
          })}
        </div>

        {/* Corporate Subsidiaries & Sister Ventures */}
        <div className="subsidiaries-banner">
          <div className="subsidiary-intro">
            <span className="sub-badge">Retail & Healthcare Divisions</span>
            <h3 className="sub-title">Himale Group Commercial Entities</h3>
            <p className="sub-desc">
              Beyond industrial engineering, our group operates trusted consumer and healthcare
              outlets serving the citizens of Kurunegala and beyond.
            </p>
          </div>

          <div className="subsidiaries-cards">
            {/* New Western Pharmacy */}
            <div className="sub-card">
              <div className="sub-icon-box pharma-icon">
                <HeartPulse size={24} />
              </div>
              <div className="sub-info">
                <h4>New Western Pharmacy</h4>
                <p className="sub-address">39, Maliyadewa Street, Kurunegala</p>
                <p className="sub-desc-text">
                  Premier retail pharmaceutical provider delivering genuine prescription medications,
                  infant nutrition, surgical supplies, and patient healthcare counseling.
                </p>
                <div className="sub-contacts">
                  <span>📞 +94 37 222 3364</span>
                  <span>✉️ pharmacy@himaletrade.com</span>
                </div>
              </div>
            </div>

            {/* Himale Trading */}
            <div className="sub-card">
              <div className="sub-icon-box trade-icon">
                <Store size={24} />
              </div>
              <div className="sub-info">
                <h4>Himale Trading (Retail & Decor)</h4>
                <p className="sub-address">#53, Parakumba Street, Kurunegala</p>
                <p className="sub-desc-text">
                  Direct importers of professional beauty care products, salon equipment,
                  and modern interior decor collections for businesses and homes.
                </p>
                <div className="sub-contacts">
                  <span>📞 +94 37 222 5495</span>
                  <span>✉️ trading@himaletrade.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
