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
  Pill,
  Building2,
  HeartPulse,
} from "lucide-react";

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [divisionsDropdownOpen, setDivisionsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 15;
      setIsScrolled(scrolled);
      if (scrolled) {
        setDivisionsDropdownOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hover handlers with debounce grace period
  const handleDropdownEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDivisionsDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDivisionsDropdownOpen(false);
    }, 220);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setDivisionsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDivisionsDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const industrialDivisions = [
    {
      href: "/power-solutions",
      title: "Power Solutions",
      subtitle: "10 kVA – 2500 kVA Heavy Duty Generators",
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
              Kurunegala HQ • Islandwide Service
            </span>
            <span className="utility-divider">|</span>
            <span className="utility-hotline">
              <Phone size={13} className="text-amber-400" />
              Hotlines: <a href="tel:+94372225495">+94 37 222 5495</a> / <a href="tel:+94772956297">+94 77 295 6297</a>
            </span>
          </div>

          <div className="utility-right">
            {/* Celestial Controller in Top Bar */}
            <CelestialController />
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className={`main-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container header-container">
          {/* Official Himale Group Logo */}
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

          {/* Desktop Navigation - Organized with UI/UX Dropdown Hierarchy */}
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

              {/* Categorized Industrial Divisions Dropdown */}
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
                >
                  <span>Industrial Divisions</span>
                  <ChevronDown
                    size={14}
                    className={`dropdown-arrow ${divisionsDropdownOpen ? "rotated" : ""}`}
                  />
                  {isDivisionsActive && <span className="nav-active-pill" />}
                </button>

                {/* Dropdown Menu */}
                {divisionsDropdownOpen && (
                  <div
                    className="divisions-dropdown-menu"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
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

              {/* Healthcare & Pharmaceuticals */}
              <li className="nav-item">
                <Link
                  href="/pharmaceuticals"
                  className={`nav-link ${pathname === "/pharmaceuticals" ? "active" : ""}`}
                >
                  <span>Pharmaceuticals</span>
                  {pathname === "/pharmaceuticals" && <span className="nav-active-pill" />}
                </Link>
              </li>

              {/* Himale Cosmetics (highlighted external link to himale.lk) */}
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

              {/* About Us */}
              <li className="nav-item">
                <Link
                  href="/about-us"
                  className={`nav-link ${pathname === "/about-us" ? "active" : ""}`}
                >
                  About Us
                  {pathname === "/about-us" && <span className="nav-active-pill" />}
                </Link>
              </li>

              {/* Contact */}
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

          {/* Header Action Buttons */}
          <div className="header-actions">
            <a
              href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
              title="Quick WhatsApp Consultation"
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

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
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

                {/* Mobile Industrial Divisions Group */}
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

                <li className="mobile-section-label">Healthcare & Beauty</li>
                <li>
                  <Link
                    href="/pharmaceuticals"
                    className={`mobile-nav-link ${pathname === "/pharmaceuticals" ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>Pharmaceuticals (Retail & Wholesale)</span>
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
                    <span>✨ Himale Cosmetics (himale.lk)</span>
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
                    <span>Contact & Offices</span>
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
                    onOpenQuoteModal && onOpenQuoteModal();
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
                  <p>📍 #53 Parakumba Street, Kurunegala</p>
                  <p>📞 +94 37 222 5495 / +94 77 295 6297</p>
                  <p>✉️ sales@himaletrade.com</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
