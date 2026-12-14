"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import {
  MapPin,
  Phone,
  Mail,
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  HeartPulse,
  Store,
  ArrowUp,
  Clock,
  Sparkles,
  ExternalLink,
  Pill,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="main-footer" id="footer-section">
      {/* Top Footer Banner */}
      <div className="footer-cta-banner">
        <div className="container cta-banner-inner">
          <div className="cta-banner-text">
            <h3>Need Emergency Power, Cold Chain or Pharma Distribution?</h3>
            <p>Our rapid breakdown and logistics assistance team is available 24/7 across Sri Lanka.</p>
          </div>
          <div className="cta-banner-btns">
            <a href="tel:+94772956297" className="banner-phone-btn">
              <Phone size={16} />
              <span>+94 77 295 6297</span>
            </a>
            <a
              href="https://wa.me/94772956297"
              target="_blank"
              rel="noopener noreferrer"
              className="banner-wa-btn"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-main-content">
        <div className="footer-grid">
          {/* Col 1: Brand & Legacy */}
          <div className="footer-col col-brand">
            <div className="footer-logo">
              <Image
                src={assetPath("/images/himaletrade_original_logo.png")}
                alt="Himale Group"
                width={240}
                height={38}
                className="brand-official-logo footer-brand-logo"
              />
            </div>
            <p className="footer-about-text">
              Looking forward to becoming the most trusted, reliable, and uninterrupted business partner
              for alternative power supply, cold cargo freezing, modular walk-in cool rooms, pharmaceutical
              distribution, and cosmetics in Sri Lanka.
            </p>
            <div className="footer-operating-hours">
              <Clock size={15} className="text-amber-400" />
              <span>Head Office: Mon - Sat 8:30 AM - 6:00 PM</span>
            </div>
          </div>

          {/* Col 2: Core Engineering Divisions */}
          <div className="footer-col">
            <h4 className="footer-col-title">Core Divisions</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/power-solutions" className="footer-link">
                  <Zap size={14} className="link-icon" />
                  <span>Alternative Power Solutions</span>
                </Link>
              </li>
              <li>
                <Link href="/solar-water-heater" className="footer-link">
                  <Sun size={14} className="link-icon" />
                  <span>Solar Water Heating Systems</span>
                </Link>
              </li>
              <li>
                <Link href="/freezer-truck" className="footer-link">
                  <Truck size={14} className="link-icon" />
                  <span>Freezer Truck & Cold Logistics</span>
                </Link>
              </li>
              <li>
                <Link href="/cool-rooms" className="footer-link">
                  <ThermometerSnowflake size={14} className="link-icon" />
                  <span>Modular Walk-In Cool Rooms</span>
                </Link>
              </li>
              <li>
                <Link href="/pharmaceuticals" className="footer-link">
                  <Pill size={14} className="link-icon" />
                  <span>Pharmaceuticals & Distribution</span>
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="footer-link">
                  <span>About Himale Group Legacy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Subsidiaries & Retail */}
          <div className="footer-col">
            <h4 className="footer-col-title">Retail, Beauty & Healthcare</h4>

            {/* Himale Cosmetics */}
            <div className="footer-subsidiary-block mb-3">
              <div className="sub-header">
                <Sparkles size={16} className="text-rose-400" />
                <strong>Himale Cosmetics</strong>
              </div>
              <p className="sub-detail">Beauty Care & Salon Equipment</p>
              <a
                href="https://himale.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="sub-contact text-amber-500 flex items-center gap-1 mt-1"
              >
                <span>Visit himale.lk Online Store</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* New Western Pharmacy */}
            <div className="footer-subsidiary-block mb-3">
              <div className="sub-header">
                <HeartPulse size={16} className="text-rose-400" />
                <strong>New Western Pharmacy</strong>
              </div>
              <p className="sub-detail">39 Maliyadewa St, Kurunegala</p>
              <p className="sub-contact">📞 +94 37 222 3364</p>
            </div>

            {/* Himale Trading */}
            <div className="footer-subsidiary-block">
              <div className="sub-header">
                <Store size={16} className="text-amber-400" />
                <strong>Himale Trading</strong>
              </div>
              <p className="sub-detail">#53 Parakumba St, Kurunegala</p>
              <p className="sub-contact">📞 +94 37 222 5495</p>
            </div>
          </div>

          {/* Col 4: Head Office Contact */}
          <div className="footer-col col-contact">
            <h4 className="footer-col-title">Headquarters</h4>
            <ul className="contact-details-list">
              <li>
                <MapPin size={17} className="contact-icon text-amber-400" />
                <span>#.53 Parakumba Street, Kurunegala, Sri Lanka</span>
              </li>
              <li>
                <Phone size={17} className="contact-icon text-amber-400" />
                <div>
                  <a href="tel:+94372225495">+94 37 222 5495</a>
                  <br />
                  <a href="tel:+94372054547">+94 37 205 4547</a>
                  <br />
                  <a href="tel:+94772956297">+94 77 295 6297 (Mobile / WA)</a>
                </div>
              </li>
              <li>
                <Mail size={17} className="contact-icon text-amber-400" />
                <a href="mailto:sales@himaletrade.com">sales@himaletrade.com</a>
              </li>
            </ul>

            <div className="provinces-badge-row">
              <span className="prov-tag">North Western</span>
              <span className="prov-tag">Western</span>
              <span className="prov-tag">Central</span>
              <span className="prov-tag">Southern</span>
              <span className="prov-tag">North Central</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright and Back-to-Top */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {new Date().getFullYear()} Himale Group. All Rights Reserved. Trusted Partner of Industry Solutions, Logistics & Healthcare.
          </p>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
