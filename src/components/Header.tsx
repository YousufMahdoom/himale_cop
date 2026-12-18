"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CelestialController from "./CelestialController";
import { assetPath } from "@/lib/assetPath";
import {
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  Phone,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Send,
  ExternalLink,
  Sparkles,
  MapPin,
  Mail,
} from "lucide-react";

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [dropdownOpenPath, setDropdownOpenPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileMenuOpen = mobileOpenPath === pathname;
  const divisionsDropdownOpen = dropdownOpenPath === pathname;

  const setMobileMenuOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  const setDivisionsDropdownOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setDropdownOpenPath((prev) => {
      const currentOpen = prev === pathname;
      const nextOpen = typeof open === "function" ? open(currentOpen) : open;
      return nextOpen ? pathname : null;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 15;
      setIsScrolled(scrolled);
      if (scrolled) {
        setDropdownOpenPath(null);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpenPath(pathname);
  };

  const handleDropdownLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDropdownOpenPath(null);
    }, 220);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setDropdownOpenPath(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const industrialDivisions = [
    {
      href: "/power-solutions",
      title: "Power Solutions",
      subtitle: "5 kVA – 4375 kVA • Welland UK & LEEGA",
      icon: Zap,
      accentClass: "power",
    },
    {
      href: "/solar-water-heater",
      title: "Solar Water Heaters",
      subtitle: "Evacuated Vacuum Tube Tech (Est. 2012)",
      icon: Sun,
      accentClass: "solar",
    },
    {
      href: "/freezer-truck",
      title: "Freezer Cargo Trucks",
      subtitle: "-20°C Himale-Owned Refrigerated Fleet",
      icon: Truck,
      accentClass: "truck",
    },
    {
      href: "/cool-rooms",
      title: "Cool Rooms",
      subtitle: "Modular Walk-In Cold Storage (-22°C to +8°C)",
      icon: ThermometerSnowflake,
      accentClass: "coolroom",
    },
  ];

  const isDivisionsActive = [
    "/power-solutions",
    "/solar-water-heater",
    "/freezer-truck",
    "/cool-rooms",
  ].includes(pathname);

  return (
    <>
      {/* Top Corporate Status Ribbon */}
      <div className="top-utility-bar">
        <div className="container utility-content">
          <div className="utility-left">
            <span className="hq-tag">
              <span className="live-dot" />
              <span>
                Kurunegala HQ<span className="hq-service-suffix"> • Islandwide Service</span>
              </span>
            </span>
            <span className="utility-divider" aria-hidden="true">|</span>
            <span className="utility-hotline">
              <Phone size={12} className="text-amber-400 shrink-0" aria-hidden="true" />
              <span className="hotline-prefix">Hotlines:</span>
              <a href="tel:+94372225495">+94 37 222 5495</a>
              <span className="hotline-sep" aria-hidden="true">/</span>
              <a href="tel:+94772956297">+94 77 295 6297</a>
            </span>
          </div>

          <div className="utility-right">
            <CelestialController />
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className={`main-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container header-container">
          <Link href="/" className="brand-official-logo-link" aria-label="Himale Group Home">
            <Image
              src={assetPath("/images/himaletrade_original_logo.png")}
              alt="Himale Group - Trusted Partner in Industry Solutions & Logistics"
              width={260}
              height={42}
              priority
              className="brand-official-logo"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              <li className="nav-item">
                <Link
                  href="/"
                  className={`nav-link ${pathname === "/" ? "active" : ""}`}
                >
                  Home
                  {pathname === "/" && <span className="nav-active-pill" />}
                </Link>
              </li>

              <li
                className="nav-item dropdown-item"
                ref={dropdownRef}
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  className={`nav-link dropdown-toggle-btn ${isDivisionsActive ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (timeoutRef.current) clearTimeout(timeoutRef.current);
                    setDivisionsDropdownOpen((prev) => !prev);
                  }}
                  aria-expanded={divisionsDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>Industrial Divisions</span>
                  <ChevronDown
                    size={14}
                    className={`dropdown-arrow ${divisionsDropdownOpen ? "rotated" : ""}`}
                  />
                  {isDivisionsActive && <span className="nav-active-pill" />}
                </button>

                {divisionsDropdownOpen && (
                  <div
                    className="divisions-dropdown-menu"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <div className="dropdown-header-label">
                      <span>Turnkey Engineering &amp; Cold Chain</span>
                      <span className="dropdown-header-badge">4 Core Pillars</span>
                    </div>
                    <div className="dropdown-grid">
                      {industrialDivisions.map((div) => {
                        const Icon = div.icon;
                        const isCurrent = pathname === div.href;
                        return (
                          <Link
                            key={div.href}
                            href={div.href}
                            className={`dropdown-division-card ${isCurrent ? "current" : ""}`}
                            onClick={() => {
                              if (timeoutRef.current) clearTimeout(timeoutRef.current);
                              setDivisionsDropdownOpen(false);
                            }}
                          >
                            <div className={`dropdown-icon-box ${div.accentClass}`}>
                              <Icon size={18} />
                            </div>
                            <div className="dropdown-card-text">
                              <span className="dropdown-card-title">{div.title}</span>
                              <span className="dropdown-card-subtitle">{div.subtitle}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>

              <li className="nav-item">
                <Link
                  href="/pharmaceuticals"
                  className={`nav-link ${pathname === "/pharmaceuticals" ? "active" : ""}`}
                >
                  <span>Pharmaceuticals</span>
                  {pathname === "/pharmaceuticals" && <span className="nav-active-pill" />}
                </Link>
              </li>

              <li className="nav-item">
                <a
                  href="https://himale.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link nav-cosmetics-highlight"
                  title="Visit Himale Cosmetics official online store (himale.lk)"
                >
                  <Sparkles size={13} className="cosmetics-sparkle" />
                  <span>Himale Cosmetics</span>
                  <ExternalLink size={11} className="cosmetics-ext-icon" />
                </a>
              </li>

              <li className="nav-item">
                <Link
                  href="/about-us"
                  className={`nav-link ${pathname === "/about-us" ? "active" : ""}`}
                >
                  About Us
                  {pathname === "/about-us" && <span className="nav-active-pill" />}
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/contact"
                  className={`nav-link ${pathname === "/contact" ? "active" : ""}`}
                >
                  Contact
                  {pathname === "/contact" && <span className="nav-active-pill" />}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
              title="Quick WhatsApp Consultation"
              aria-label="Chat on WhatsApp"
            >
              <Send size={14} />
              <span className="wa-text">WhatsApp</span>
            </a>

            <button
              type="button"
              className="quote-btn"
              onClick={onOpenQuoteModal}
              id="header-quote-button"
            >
              <span>Get a Quote</span>
              <ChevronRight size={15} />
            </button>

            <button
              type="button"
              className="mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu-drawer">
            <div className="mobile-menu-inner">
              <ul className="mobile-nav-list">
                <li>
                  <Link
                    href="/"
                    className={`mobile-nav-link ${pathname === "/" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>Home</span>
                    <ChevronRight size={16} />
                  </Link>
                </li>

                <li className="mobile-section-label">Industrial Divisions</li>
                {industrialDivisions.map((div) => (
                  <li key={div.href}>
                    <Link
                      href={div.href}
                      className={`mobile-nav-link ${pathname === div.href ? "active" : ""}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{div.title}</span>
                      <ChevronRight size={16} />
                    </Link>
                  </li>
                ))}

                <li className="mobile-section-label">Healthcare &amp; Beauty</li>
                <li>
                  <Link
                    href="/pharmaceuticals"
                    className={`mobile-nav-link ${pathname === "/pharmaceuticals" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>Pharmaceuticals (Retail &amp; Wholesale)</span>
                    <ChevronRight size={16} />
                  </Link>
                </li>

                <li>
                  <a
                    href="https://himale.lk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-nav-link mobile-cosmetics-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="inline-flex-icon">
                      <Sparkles size={15} className="text-amber-400" />
                      Himale Cosmetics (himale.lk)
                    </span>
                    <ExternalLink size={16} />
                  </a>
                </li>

                <li className="mobile-section-label">Company</li>
                <li>
                  <Link
                    href="/about-us"
                    className={`mobile-nav-link ${pathname === "/about-us" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>About Us</span>
                    <ChevronRight size={16} />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className={`mobile-nav-link ${pathname === "/contact" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>Contact &amp; Offices</span>
                    <ChevronRight size={16} />
                  </Link>
                </li>
              </ul>

              <div className="mobile-menu-footer">
                <button
                  type="button"
                  className="mobile-quote-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteModal?.();
                  }}
                >
                  Request Industrial Quote
                </button>
                <a
                  href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-whatsapp-btn"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Send size={15} />
                  <span>Chat on WhatsApp</span>
                </a>
                <div className="mobile-contact-info">
                  <p className="mobile-contact-line">
                    <MapPin size={14} /> <span>#53 Parakumba Street, Kurunegala</span>
                  </p>
                  <p className="mobile-contact-line">
                    <Phone size={14} /> <span>+94 37 222 5495 / +94 77 295 6297</span>
                  </p>
                  <p className="mobile-contact-line">
                    <Mail size={14} /> <span>sales@himaletrade.com</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
