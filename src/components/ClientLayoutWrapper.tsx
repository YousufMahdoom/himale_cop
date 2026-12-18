"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/context/ThemeContext";
import { QuoteProvider, useQuote } from "@/context/QuoteContext";
import CelestialAtmosphere from "./CelestialAtmosphere";
import Header from "./Header";
import Footer from "./Footer";
import QuoteModal from "./QuoteModal";
import MobileStickyBar from "./MobileStickyBar";
import DesktopBackToTop from "./DesktopBackToTop";

function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isOpen, openCount, initialDivision, initialMessage, openQuoteModal, closeQuoteModal } =
    useQuote();
  const [scrollProgress, setScrollProgress] = useState(0);

  // Top scroll progress indicator (rAF-throttled)
  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Progressive scroll-reveal choreography across pages
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-head, .division-showcase-panel, .calculator-box, .cosmetics-card-wrapper, .pharma-pillar-card, .pharma-banner-card, .timeline-card, .subsidiaries-banner, .faq-item-card, .sidebar-card, .sub-card"
      )
    );

    if (!targets.length) return;

    const foldThreshold = window.innerHeight * 0.94;
    const hiddenTargets: HTMLElement[] = [];

    targets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > foldThreshold) {
        el.setAttribute("data-reveal", "hidden");
        el.style.setProperty("--reveal-delay", `${(idx % 4) * 70}ms`);
        hiddenTargets.push(el);
      } else {
        el.setAttribute("data-reveal", "visible");
      }
    });

    if (!hiddenTargets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -36px 0px" }
    );

    hiddenTargets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="site-wrapper">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <CelestialAtmosphere />
      <Header onOpenQuoteModal={() => openQuoteModal({ division: "General Inquiry" })} />
      <main id="main-content" key={pathname} className="main-content-flow page-enter">
        {children}
      </main>
      <Footer />
      <MobileStickyBar />
      <DesktopBackToTop />
      <QuoteModal
        key={openCount}
        isOpen={isOpen}
        onClose={closeQuoteModal}
        initialDivision={initialDivision}
        initialMessage={initialMessage}
      />
    </div>
  );
}

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <QuoteProvider>
        <LayoutShell>{children}</LayoutShell>
      </QuoteProvider>
    </ThemeProvider>
  );
}
