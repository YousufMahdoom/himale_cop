"use client";

import React from "react";
import Hero from "@/components/Hero";
import DivisionCards from "@/components/DivisionCards";
import CosmeticsSection from "@/components/CosmeticsSection";
import PharmaSection from "@/components/PharmaSection";
import Calculator from "@/components/Calculator";
import LegacyTimeline from "@/components/LegacyTimeline";
import FaqSection from "@/components/FaqSection";
import { useQuote } from "@/context/QuoteContext";

export default function HomePage() {
  const { openQuoteModal } = useQuote();

  return (
    <>
      {/* Dynamic Celestial Hero with Interactive Sun & Moon */}
      <Hero onOpenQuoteModal={() => openQuoteModal({ division: "General Inquiry" })} />

      {/* 4 Flagship Engineering Divisions */}
      <DivisionCards
        onSelectDivisionForQuote={(divTitle) => openQuoteModal({ division: divTitle })}
      />

      {/* Dedicated Pharmaceuticals & Wholesale Distribution Division */}
      <PharmaSection
        onQuotePharma={() =>
          openQuoteModal({
            division: "Pharmaceuticals",
            prefillMessage: "Wholesale pharmaceutical distribution & cold chain supply agreement inquiry.",
          })
        }
      />

      {/* Dedicated Himale Cosmetics Showcase with external link to himale.lk */}
      <CosmeticsSection />

      {/* Interactive Equipment Sizing & Cost Estimator */}
      <Calculator
        onQuoteFromEstimate={(division, summary) =>
          openQuoteModal({ division, prefillMessage: summary })
        }
      />

      {/* Company Legacy, Provincial Expansion & Subsidiaries */}
      <LegacyTimeline />

      {/* Frequently Asked Questions */}
      <FaqSection />
    </>
  );
}
