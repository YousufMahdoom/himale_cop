"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What capacity and brands of generators does Himale Group supply in Sri Lanka?",
      a: "Himale Group supplies Prime, Standby, and Synchronised diesel generators from 5 kVA up to 4375 kVA through our official partnerships with Welland Power (Made in the UK, 5–2000 kVA) and LEEGA Power (10–4375 kVA, 50Hz/60Hz). Depending on your load, units are powered by Perkins, Cummins, Volvo Penta, Lister Petter, Baudouin, MTU, Hyundai, Yuchai, SDEC, or SME engines paired with Stamford, Mecc Alte, Leroy-Somer, or Marathon brushless alternators and UK-made Deep Sea Electronics (DSE 7120 MK II, DSE 7320, DSE 8610) controllers in Open, Silent, or ISO 20ft/40ft containerised builds.",
    },
    {
      q: "How efficient are Solar Water Heaters during overcast or monsoon weather?",
      a: "Our systems utilize 3-layer borosilicate glass evacuated vacuum tubes. The vacuum layer acts as a thermos, eliminating conductive heat loss to outside ambient air, which enables solar heat absorption even under diffused UV light on cloudy days. Additionally, each system includes an intelligent electric backup element for extended rainy spells.",
    },
    {
      q: "How does Himale Group handle cold chain logistics — can clients use their own vehicles?",
      a: "All cold chain and refrigerated cargo logistics are operated exclusively using Himale Group's own in-house fleet of temperature-controlled freezer trucks (from 1.5-ton urban vans up to 10+ ton heavy haulers). Clients cannot use their own vehicles and we do not fabricate or modify client-supplied chassis—our trained drivers, digital telemetry, and -20°C to +8°C fleet handle every pickup and islandwide delivery end-to-end.",
    },
    {
      q: "What temperature ranges and sizes do Himale Group cool rooms support?",
      a: "We design and commission modular walk-in cool rooms from compact 10 m³ hospitality chillers up to 500+ m³ industrial cold storage warehouses. Depending on your inventory, rooms are engineered for +2°C to +8°C pharmaceutical/produce storage, 0°C to +4°C dairy and beverage chilling, or -18°C to -22°C deep-freeze meat and seafood preservation using 80mm–120mm high-density PUR cam-lock panels.",
    },
    {
      q: "Where does Himale Group provide engineering maintenance and spare parts?",
      a: "While our primary headquarters and engineering depots are located in Kurunegala (North Western Province), we maintain active technical service teams and supply channels spanning the Western, Central, Southern, and North Central provinces. We provide customized Annual Maintenance Contracts (AMC), genuine spare parts, and 24/7 emergency breakdown support.",
    },
  ];

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-head text-center">
          <div className="inline-badge">
            <HelpCircle size={14} className="text-amber-400" />
            <span>Customer Knowledge Base</span>
          </div>
          <h2 className="section-main-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about our equipment specifications, delivery across
            Sri Lanka, warranty coverage, and maintenance procedures.
          </p>
        </div>

        <div className="faq-accordion-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div
                key={faq.q}
                className={`faq-item-card ${isOpen ? "open" : ""}`}
              >
                <button
                  id={btnId}
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="faq-question-left">
                    <span className="faq-num-badge">0{idx + 1}</span>
                    <span className="faq-question-text">{faq.q}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron ${isOpen ? "rotated" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`faq-answer-collapse ${isOpen ? "open" : ""}`}
                >
                  <div className="faq-answer-inner">
                    <div className="faq-answer-panel">
                      <p className="faq-answer-text">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
