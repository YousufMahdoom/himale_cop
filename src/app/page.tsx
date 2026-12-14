"use client";

import React, { useState } from "react";
import Hero from "@/components/Hero";
import DivisionCards from "@/components/DivisionCards";
import CosmeticsSection from "@/components/CosmeticsSection";
import PharmaSection from "@/components/PharmaSection";
import Calculator from "@/components/Calculator";
import LegacyTimeline from "@/components/LegacyTimeline";
import FaqSection from "@/components/FaqSection";
import QuoteModal from "@/components/QuoteModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState("Power Solutions");

  const handleOpenQuote = (division = "Power Solutions") => {
    setSelectedDivision(division);
    setModalOpen(true);
  };

  return (
    <>
      {/* Dynamic Celestial Hero with Visible Sun & Moon */}
      <Hero onOpenQuoteModal={() => handleOpenQuote("General Inquiry")} />

      {/* 4 Flagship Engineering Divisions */}
      <DivisionCards
        onSelectDivisionForQuote={(divTitle) => handleOpenQuote(divTitle)}
      />

      {/* Dedicated Pharmaceuticals & Wholesale Distribution Division */}
      <PharmaSection
        onQuotePharma={() => handleOpenQuote("Pharmaceutical Wholesale Distribution")}
      />

      {/* Dedicated Himale Cosmetics Showcase with auto-redirect to himale.lk */}
      <CosmeticsSection />

      {/* Interactive Equipment Sizing & Cost Estimator */}
      <Calculator
        onQuoteFromEstimate={(summary) => handleOpenQuote(summary)}
      />

      {/* Company Legacy, Provincial Expansion & Subsidiaries */}
      <LegacyTimeline />

      {/* Frequently Asked Questions */}
      <FaqSection />

      {/* Embedded Quote Modal Trigger */}
      <QuoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialDivision={selectedDivision}
      />
    </>
  );
}
