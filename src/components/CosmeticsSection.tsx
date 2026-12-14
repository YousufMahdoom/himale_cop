"use client";

import React from "react";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { Sparkles, ExternalLink, ArrowRight, CheckCircle2, ShieldCheck, HeartHandshake } from "lucide-react";

export default function CosmeticsSection() {
  return (
    <section className="cosmetics-section" id="himale-cosmetics">
      <div className="container">
        <div className="cosmetics-card-wrapper">
          <div className="cosmetics-grid">
            {/* Visual Column */}
            <div className="cosmetics-visual-col">
              <div className="cosmetics-image-frame">
                <Image
                  src={assetPath("/images/himale-cosmetics.jpg")}
                  alt="Himale Cosmetics & Professional Salon Equipment"
                  width={800}
                  height={500}
                  className="cosmetics-hero-img"
                  priority
                />
                <div className="cosmetics-floating-badge">
                  <Sparkles size={16} className="text-amber-400" />
                  <span>Direct Importers • Wholesale & Retail</span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="cosmetics-content-col">
              <div className="cosmetics-eyebrow">
                <Sparkles size={15} />
                <span>Subsidiary Division • himale.lk</span>
              </div>

              <h2 className="cosmetics-main-title">
                Himale Cosmetics & Saloon Equipment
              </h2>

              <p className="cosmetics-lead">
                Elevating Sri Lanka’s aesthetic and professional salon industry. Himale Cosmetics
                imports and distributes premium beauty care brands, advanced skincare formulas,
                hair styling technologies, and ergonomic salon workstations.
              </p>

              <div className="cosmetics-features-grid">
                <div className="cos-feature-item">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <strong>Luxury Skincare & Serums</strong>
                    <p>Dermatologically tested facial oils, moisturizers, and organic treatments.</p>
                  </div>
                </div>

                <div className="cos-feature-item">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <strong>Professional Salon Workstations</strong>
                    <p>Hydraulic styling chairs, wash units, facial steamers, and sterilizers.</p>
                  </div>
                </div>

                <div className="cos-feature-item">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <strong>Hair Care & Electrical Tools</strong>
                    <p>High-performance dryers, ceramic straighteners, and restorative keratin hair spas.</p>
                  </div>
                </div>

                <div className="cos-feature-item">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <strong>Kurunegala Flagship Showroom</strong>
                    <p>Visit our showroom at #53, Parakumba Street or browse our complete digital catalogue.</p>
                  </div>
                </div>
              </div>

              {/* Big Redirect CTA to himale.lk */}
              <div className="cosmetics-cta-wrapper">
                <a
                  href="https://himale.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cosmetics-visit-store-btn"
                  title="Redirect to official Himale Cosmetics online store (himale.lk)"
                >
                  <Sparkles size={18} />
                  <span>Visit himale.lk Online Store</span>
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://wa.me/94772956297?text=Hello%20Himale%20Cosmetics,%20I%20would%20like%20to%20inquire%20about%20salon%20equipment%20and%20beauty%20care%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cosmetics-inquire-btn"
                >
                  <span>WhatsApp Showroom</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
