"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type QuoteDivision =
  | "Power Solutions"
  | "Solar Water Heater"
  | "Freezer Truck"
  | "Cool Rooms"
  | "Pharmaceuticals"
  | "Himale Trading"
  | "General Inquiry";

export interface OpenQuoteOptions {
  division?: string;
  prefillMessage?: string;
}

interface QuoteContextType {
  isOpen: boolean;
  openCount: number;
  initialDivision: QuoteDivision;
  initialMessage: string;
  openQuoteModal: (options?: string | OpenQuoteOptions) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

/**
 * Normalizes arbitrary division labels from cards, calculators, or pages
 * into the canonical select options used by QuoteModal.
 */
export function normalizeQuoteDivision(raw?: string): QuoteDivision {
  if (!raw) return "General Inquiry";
  const lower = raw.toLowerCase();
  if (lower.includes("power") || lower.includes("generator")) return "Power Solutions";
  if (lower.includes("solar")) return "Solar Water Heater";
  if (lower.includes("truck") || lower.includes("cold chain fleet") || lower.includes("cold cargo")) {
    return "Freezer Truck";
  }
  if (lower.includes("cool room") || lower.includes("cold storage")) return "Cool Rooms";
  if (lower.includes("pharma") || lower.includes("pharmacy")) return "Pharmaceuticals";
  if (lower.includes("cosmetic") || lower.includes("trading") || lower.includes("salon")) {
    return "Himale Trading";
  }
  return "General Inquiry";
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const [initialDivision, setInitialDivision] = useState<QuoteDivision>("General Inquiry");
  const [initialMessage, setInitialMessage] = useState("");

  const openQuoteModal = useCallback((options?: string | OpenQuoteOptions) => {
    if (typeof options === "string") {
      setInitialDivision(normalizeQuoteDivision(options));
      setInitialMessage("");
    } else if (options) {
      setInitialDivision(normalizeQuoteDivision(options.division));
      setInitialMessage(options.prefillMessage ?? "");
    } else {
      setInitialDivision("General Inquiry");
      setInitialMessage("");
    }
    setOpenCount((c) => c + 1);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteContext.Provider
      value={{
        isOpen,
        openCount,
        initialDivision,
        initialMessage,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return ctx;
}
