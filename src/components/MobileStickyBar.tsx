"use client";

import React, { useEffect, useState } from "react";
import { FileText, Send, Phone } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export default function MobileStickyBar() {
  const { isOpen, openQuoteModal } = useQuote();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible || isOpen) return null;

  return (
    <div className="mobile-sticky-dock" role="region" aria-label="Quick mobile actions">
      <a
        href="tel:+94772956297"
        className="mobile-dock-icon-btn"
        aria-label="Call Himale Group 24/7 Hotline"
      >
        <Phone size={17} />
      </a>
      <a
        href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-dock-wa-btn"
      >
        <Send size={15} />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        className="mobile-dock-quote-btn"
        onClick={() => openQuoteModal({ division: "General Inquiry" })}
      >
        <FileText size={15} />
        <span>Get a Quote</span>
      </button>
    </div>
  );
}
