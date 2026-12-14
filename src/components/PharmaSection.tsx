"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import {
  HeartPulse,
  Pill,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  ThermometerSnowflake,
} from "lucide-react";

interface PharmaSectionProps {
  onQuotePharma: () => void;
}

export default function PharmaSection({ onQuotePharma }: PharmaSectionProps) {
  return (
    <section className="pharma-section" id="pharmaceuticals">
      <div className="container">
        <div className="section-head text-center">
          <div className="inline-badge">
            <HeartPulse size={14} className="text-rose-400" />
            <span>Healthcare & Life Sciences Division</span>
          </div>
          <h2 className="section-main-title">
            Pharmaceuticals & Wholesale Distribution
          </h2>
          <p className="section-subtitle">
            Ensuring reliable, temperature-monitored pharmaceutical supply chains across Sri Lanka.
            From our retail flagship New Western Pharmacy in Kurunegala to regional wholesale distribution.
          </p>
        </div>

        {/* 2 Flagship Healthcare Pillars */}
        <div className="pharma-two-pillars-grid">
          {/* Pillar 1: New Western Pharmacy (Retail) */}
          <div className="pharma-pillar-card">
            <div className="pharma-card-header">
              <div className="pharma-icon-badge retail-badge">
                <HeartPulse size={24} />
              </div>
              <div>
                <span className="pharma-type-tag">Retail Community Pharmacy</span>
                <h3 className="pharma-pillar-title">New Western Pharmacy</h3>
                <p className="pharma-location-text">📍 39, Maliyadewa Street, Kurunegala</p>
              </div>
            </div>

            <p className="pharma-card-description">
              An established community healthcare institution in Kurunegala providing genuine
              prescription pharmaceuticals, OTC medicines, surgical supplies, diagnostic devices,
              and professional pharmacist consultation.
            </p>

            <ul className="pharma-features-list">
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>100% genuine registered pharmaceuticals sourced from authorized agents</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Qualified and registered dispensing pharmacists on duty</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Mother & baby care nutrition, baby formulas, and pediatric supplies</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Direct prescription hotline: <strong>+94 37 222 3364</strong></span>
              </li>
            </ul>

            <div className="pharma-card-actions">
              <a href="tel:+94372223364" className="pharma-call-btn">
                <span>Call Pharmacy: +94 37 222 3364</span>
              </a>
            </div>
          </div>

          {/* Pillar 2: Pharmaceutical Distribution (Wholesale) */}
          <div className="pharma-pillar-card">
            <div className="pharma-card-header">
              <div className="pharma-icon-badge wholesale-badge">
                <Truck size={24} />
              </div>
              <div>
                <span className="pharma-type-tag">Wholesale Supply & Logistics</span>
                <h3 className="pharma-pillar-title">Himale Pharma Distribution</h3>
                <p className="pharma-location-text">📍 Central Cold Chain Depot, Kurunegala</p>
              </div>
            </div>

            <p className="pharma-card-description">
              Wholesale distribution partner supplying pharmacies, private hospitals, nursing homes,
              and rural healthcare clinics across North Western, Central, and North Central provinces
              with certified, temperature-monitored pharmaceutical logistics.
            </p>

            <ul className="pharma-features-list">
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Strict 2°C – 8°C cold chain logistics for insulin, vaccines, and biologics</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Climate-controlled central warehousing meeting NMRA regulations</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Scheduled distribution routes to hospitals & regional pharmacies</span>
              </li>
              <li>
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Wholesale bulk inquiries: <strong>sales@himaletrade.com</strong></span>
              </li>
            </ul>

            <div className="pharma-card-actions">
              <Link href="/pharmaceuticals" className="pharma-details-btn">
                <span>Full Distribution Network Details</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Visual Banner of Warehouse */}
        <div className="pharma-banner-card mt-6">
          <div className="pharma-banner-grid">
            <div className="pharma-banner-img-wrap">
              <Image
                src={assetPath("/images/pharma-distribution.jpg")}
                alt="Pharmaceutical Distribution Warehouse and Cold Storage"
                width={700}
                height={400}
                className="pharma-banner-img"
              />
            </div>
            <div className="pharma-banner-content">
              <span className="section-eyebrow">Islandwide Cold Chain Integrity</span>
              <h3>Certified Storage & Distribution Standards</h3>
              <p>
                Pharmaceutical safety is non-negotiable. Combined with Himale Group’s in-house
                fleet of temperature-controlled freezer trucks, our pharmaceutical distribution division
                delivers uninterrupted thermal compliance from manufacturer to patient.
              </p>
              <div className="flex gap-3 flex-wrap mt-4">
                <button
                  type="button"
                  className="showcase-quote-btn"
                  onClick={onQuotePharma}
                >
                  <span>Request Wholesale Supply Agreement</span>
                  <ArrowRight size={16} />
                </button>
                <Link href="/pharmaceuticals" className="showcase-details-btn">
                  <span>Explore Healthcare Division</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
