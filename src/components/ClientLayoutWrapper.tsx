"use client";

import React, { useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import CelestialAtmosphere from "./CelestialAtmosphere";
import Header from "./Header";
import Footer from "./Footer";
import QuoteModal from "./QuoteModal";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [initialDivision, setInitialDivision] = useState("Power Solutions");

  const openQuoteModal = (division = "Power Solutions") => {
    setInitialDivision(division);
    setIsQuoteOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteOpen(false);
  };

  return (
    <ThemeProvider>
      <div className="site-wrapper">
        <CelestialAtmosphere />
        <Header onOpenQuoteModal={() => openQuoteModal("General Inquiries")} />
        <main className="main-content-flow">{children}</main>
        <Footer />
        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={closeQuoteModal}
          initialDivision={initialDivision}
        />
      </div>
    </ThemeProvider>
  );
}
