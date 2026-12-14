"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import {
  Zap,
  Sun,
  Truck,
  CheckCircle,
  ArrowRight,
  Shield,
  Gauge,
  ThermometerSnowflake,
  Activity,
} from "lucide-react";

interface DivisionCardsProps {
  onSelectDivisionForQuote: (division: string) => void;
}

export default function DivisionCards({ onSelectDivisionForQuote }: DivisionCardsProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const divisions = [
    {
      id: "power-solutions",
      title: "Industrial Power Solutions",
      subtitle: "High Capacity Diesel Generators & Standby Systems",
      icon: Zap,
      accentClass: "power",
      image: assetPath("/images/power-solutions.jpg"),
      href: "/power-solutions",
      established: "Started 2014 in North Western Province",
      badge: "10 kVA - 2500 kVA",
      description:
        "Himale Group’s core multi-dimensional engineering effort delivers turnkey alternative power generation to cater to unmet industrial demands across Sri Lanka. We supply, commission, and service premium diesel generator units with computerized ATS synchronization, acoustic canopies, and round-the-clock emergency support.",
      specs: [
        { label: "Capacity Range", value: "10 kVA to 2500 kVA Prime / Standby" },
        { label: "Engine Options", value: "Cummins, Perkins, Baudouin, Ricardo" },
        { label: "Acoustic Rating", value: "Super Silent Soundproof (<68 dB @ 7m)" },
        { label: "Control Panels", value: "Smart Digital DeepSea / ComAp ATS Sync" },
      ],
      features: [
        "Automatic Transfer Switches (ATS) with instantaneous mains failure response",
        "Weatherproof galvanized steel sound-attenuated enclosures",
        "Preventive Maintenance Contracts (AMC) with genuine spare parts supply",
        "Expanding deployment across North Western, Southern & Central industrial zones",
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

  return (
    <section className="divisions-section" id="divisions">
      <div className="container">
        {/* Section Header */}
        <div className="section-head text-center">
          <span className="section-eyebrow">Our 4 Core Industrial Pillars</span>
          <h2 className="section-main-title">
            Specialized Equipment & Engineering Infrastructure
          </h2>
          <p className="section-subtitle">
            Explore the multi-dimensional operations of Himale Group. From alternative energy
            and solar thermal systems to refrigerated transport and modular cool rooms.
          </p>
        </div>

        {/* Division Tab Switcher */}
        <div className="division-tab-nav" role="tablist">
          {divisions.map((div, idx) => {
            const Icon = div.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={div.id}
                role="tab"
                aria-selected={isActive}
                className={`div-tab-btn ${isActive ? "active" : ""} tab-${div.accentClass}`}
                onClick={() => setActiveTab(idx)}
              >
                <Icon size={18} />
                <span className="tab-btn-title">{div.title}</span>
                <span className="tab-btn-badge">{div.badge}</span>
              </button>
            );
          })}
        </div>

        {/* Active Division Feature Showcase */}
        {divisions.map((item, idx) => {
          if (idx !== activeTab) return null;
          const Icon = item.icon;
          return (
            <div key={item.id} className="division-showcase-panel active-panel">
              <div className="showcase-grid tab-panel-animate">
                {/* Visual Media Column */}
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

                  {/* Quick Specs Grid */}
                  <div className="specs-card-grid">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="spec-tile">
                        <span className="spec-label">{spec.label}</span>
                        <span className="spec-value">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content & Details Column */}
                <div className="showcase-details-col">
                  <div className="division-meta-tag">
                    <Icon size={16} />
                    <span>{item.subtitle}</span>
                  </div>

                  <h3 className="showcase-h3">{item.title}</h3>
                  <p className="showcase-desc">{item.description}</p>

                  <h4 className="features-h4">Key Capabilities & Features:</h4>
                  <ul className="features-checklist">
                    {item.features.map((feat) => (
                      <li key={feat} className="feature-check-item">
                        <CheckCircle size={17} className="check-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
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
