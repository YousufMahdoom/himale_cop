"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import {
  Zap,
  Sun,
  Truck,
  CheckCircle,
  ArrowRight,
  ThermometerSnowflake,
} from "lucide-react";

interface DivisionCardsProps {
  onSelectDivisionForQuote: (division: string) => void;
}

export default function DivisionCards({ onSelectDivisionForQuote }: DivisionCardsProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const divisions = [
    {
      id: "power-solutions",
      title: "Industrial Power Solutions",
      subtitle: "Welland Power (UK) & LEEGA Diesel Generators",
      icon: Zap,
      accentClass: "power",
      image: assetPath("/images/power-solutions.jpg"),
      href: "/power-solutions",
      established: "Started 2014 • Welland UK & LEEGA Range",
      badge: "5 kVA - 4375 kVA",
      description:
        "Himale Group’s core multi-dimensional engineering division supplies British-built Welland Power (5–2000 kVA) and LEEGA Power (10–4375 kVA) diesel generating sets across Sri Lanka. Engineered for Prime, Standby, and Synchronised multi-set power with Deep Sea Electronics controllers, brushless AVR alternators, and acoustic canopies or ISO containers.",
      specs: [
        { label: "Capacity Range", value: "5 kVA to 4375 kVA (50Hz / 60Hz)" },
        { label: "Engine Platforms", value: "Cummins, Perkins, Volvo Penta, Baudouin, MTU, Yuchai" },
        { label: "Alternators", value: "Stamford, Mecc Alte, Leroy-Somer, Marathon (AVR)" },
        { label: "Controls & Enclosures", value: "Deep Sea DSE 7120 / 7320 / 8610 • Silent & ISO Boxes" },
      ],
      features: [
        "UK-built Welland Power (5–2000 kVA) & LEEGA Power (10–4375 kVA) gensets",
        "Deep Sea Electronics AMF/ATS & DSE 8610 set-to-set or grid paralleling switchgear",
        "Open Type, Galvanized Silent Canopies (down to 65 dB(A) @ 1m), & 20ft/40ft ISO Power Boxes",
        "ISO9001 certified builds with 24/7 breakdown support & genuine OEM spare parts",
      ],
    },
    {
      id: "solar-water-heater",
      title: "Solar Water Heating Systems",
      subtitle: "Evacuated Tube Renewable Energy Technology",
      icon: Sun,
      accentClass: "solar",
      image: assetPath("/images/solar-heater.jpg"),
      href: "/solar-water-heater",
      established: "Pioneer Venture Started in 2012",
      badge: "150L - 1000L+",
      description:
        "The group’s foundational venture began in 2012, introducing high-efficiency solar thermal water heating to households and hospitality ventures. Utilizing triple-layer vacuum evacuated tubes, our systems convert ambient solar radiation into hot water even during cloudy monsoon weather, slashing electrical costs by up to 70%.",
      specs: [
        { label: "Tank Capacity", value: "150L, 200L, 300L, 500L & Commercial Banks" },
        { label: "Collector Tech", value: "3-Layer ALN-SS-CU Borosilicate Vacuum Tubes" },
        { label: "Inner Tank", value: "Food-Grade SUS304 / SUS316 Stainless Steel" },
        { label: "Heat Retention", value: "72+ Hours Polyurethane High-Density Foam" },
      ],
      features: [
        "Zero electricity bills for residential bathing and commercial laundry",
        "Backup intelligent electric heating element for prolonged overcast weather",
        "Over 12 years of proven longevity across thousands of Sri Lankan roofs",
        "Trusted after-sales service and rapid plumbing installation support",
      ],
    },
    {
      id: "freezer-truck",
      title: "Freezer Truck & Cold Chain Logistics",
      subtitle: "Himale-Owned Refrigerated Fleet & Sub-Zero Logistics",
      icon: Truck,
      accentClass: "truck",
      image: assetPath("/images/freezer-truck.jpg"),
      href: "/freezer-truck",
      established: "Launched 2014 • In-House Operated Fleet",
      badge: "-20°C to +10°C",
      description:
        "Our second multi-dimensional venture operates an in-house fleet of imported sub-zero freezer trucks and refrigerated cargo vehicles. All client cold-chain logistics are executed exclusively using Himale Group’s own vehicles—clients do not use their own trucks—guaranteeing unbroken thermal compliance for seafood exporters, dairy corporations, meat processors, and pharmaceutical distribution.",
      specs: [
        { label: "Temp Range", value: "-20°C Deep Freeze to +10°C Chilled Cargo" },
        { label: "Fleet Classes", value: "1.5 Ton, 3.5 Ton, 5 Ton to 10+ Ton Himale Trucks" },
        { label: "Logistics Model", value: "100% Himale-Owned Fleet (No Client Vehicles)" },
        { label: "Cooling & Body", value: "High-Density GRP Panels & Standby Refrigeration" },
      ],
      features: [
        "All pickups and deliveries handled strictly by Himale’s own vehicles and drivers",
        "In-cab digital temperature controllers with real-time logging",
        "Heavy-duty stainless steel non-slip floor pans and internal safety release",
        "Dedicated cold chain dispatch across Western, Southern, Central & North Central regions",
      ],
    },
    {
      id: "cool-rooms",
      title: "Cool Rooms & Cold Storage",
      subtitle: "Modular Walk-In Chiller & Freezer Rooms",
      icon: ThermometerSnowflake,
      accentClass: "coolroom",
      image: assetPath("/images/cool-room.jpg"),
      href: "/cool-rooms",
      established: "Turnkey Cold Storage Engineering",
      badge: "-22°C to +8°C",
      description:
        "Himale Group engineers and commissions custom modular walk-in cool rooms for supermarkets, seafood exporters, dairy processors, hospitality kitchens, and pharmaceutical warehouses. Built with high-density interlocking polyurethane (PUR) panels and industrial condensing units, our rooms maintain rock-solid sub-zero or chilled temperatures under Sri Lanka's tropical climate.",
      specs: [
        { label: "Temp Range", value: "-22°C Deep Freeze to +8°C Pharma / Chiller" },
        { label: "Insulation", value: "80mm–120mm High-Density PUR Cam-Lock Panels" },
        { label: "Room Volume", value: "10 m³ Walk-In to 500+ m³ Industrial Bays" },
        { label: "Controls", value: "Digital Microprocessor + Auto Defrost & Alarms" },
      ],
      features: [
        "Eccentric cam-lock panel joinery eliminates thermal bridging and condensation",
        "Heavy-duty Bitzer / Copeland condensing units with finned-tube evaporators",
        "Heated freezer doors, PVC strip curtains, and internal safety release latches",
        "24/7 compressor maintenance, gas charging, and thermal calibration support",
      ],
    },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % divisions.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + divisions.length) % divisions.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = divisions.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section className="divisions-section" id="divisions">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-eyebrow">Our 4 Core Industrial Pillars</span>
          <h2 className="section-main-title">
            Specialized Equipment &amp; Engineering Infrastructure
          </h2>
          <p className="section-subtitle">
            Explore the multi-dimensional operations of Himale Group. From alternative energy
            and solar thermal systems to refrigerated transport and modular cool rooms.
          </p>
        </div>

        <div className="division-tab-nav" role="tablist" aria-label="Industrial Divisions">
          {divisions.map((div, idx) => {
            const Icon = div.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={div.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${div.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${div.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`div-tab-btn ${isActive ? "active" : ""} tab-${div.accentClass}`}
                onClick={() => setActiveTab(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <Icon size={18} />
                <span className="tab-btn-title">{div.title}</span>
                <span className="tab-btn-badge">{div.badge}</span>
              </button>
            );
          })}
        </div>

        {divisions.map((item, idx) => {
          if (idx !== activeTab) return null;
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              id={`panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${item.id}`}
              className={`division-showcase-panel active-panel panel-${item.accentClass}`}
            >
              <div className="showcase-grid tab-panel-animate">
                <div className="showcase-visual-col">
                  <div className="image-frame">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={800}
                      height={500}
                      className="showcase-img"
                      priority
                    />
                    <div className="image-overlay-card">
                      <div className="overlay-badge">
                        <Icon size={16} />
                        <span>{item.badge}</span>
                      </div>
                      <span className="overlay-established">{item.established}</span>
                    </div>
                  </div>

                  <div className="specs-card-grid">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="spec-tile">
                        <span className="spec-label">{spec.label}</span>
                        <span className="spec-value">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="showcase-details-col">
                  <div className="division-meta-row">
                    <div className={`division-meta-tag tag-${item.accentClass}`}>
                      <Icon size={16} />
                      <span>{item.subtitle}</span>
                    </div>
                    <span className="division-index-pill">
                      0{idx + 1} / 0{divisions.length}
                    </span>
                  </div>

                  <h3 className="showcase-h3">{item.title}</h3>
                  <p className="showcase-desc">{item.description}</p>

                  <h4 className="features-h4">Key Capabilities &amp; Features:</h4>
                  <ul className="features-checklist">
                    {item.features.map((feat) => (
                      <li key={feat} className="feature-check-item">
                        <CheckCircle size={17} className="check-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="showcase-cta-group">
                    <button
                      type="button"
                      className="showcase-quote-btn"
                      onClick={() => onSelectDivisionForQuote(item.title)}
                    >
                      <span>Inquire About {item.title}</span>
                      <ArrowRight size={16} />
                    </button>

                    <Link href={item.href} className="showcase-details-btn">
                      <span>Full Technical Specifications</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
