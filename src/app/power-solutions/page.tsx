import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { Zap, ShieldCheck, CheckCircle2, ArrowRight, Phone, Gauge, Settings, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Alternative Power Solutions | Industrial Generators Sri Lanka",
  description:
    "Himale Group imports and installs high-capacity diesel generators (10 kVA to 2500 kVA), soundproof canopies, and automated ATS synchronizing panels across Sri Lanka.",
  keywords: [
    "Diesel Generators Sri Lanka",
    "Himale Group Power Solutions",
    "Cummins Generator Kurunegala",
    "Industrial Standby Generator",
    "Soundproof Generator Canopy",
    "ATS Panel Sri Lanka",
  ],
};

export default function PowerSolutionsPage() {
  return (
    <article className="subpage-wrapper">
      {/* Subpage Hero */}
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-eyebrow">
            <Zap size={16} />
            <span>Industrial Alternative Power Division</span>
          </div>
          <h1 className="subpage-title">
            High Capacity Power Generation & Standby Systems
          </h1>
          <p className="subpage-lead">
            Himale Group’s third multi-dimensional venture was established in North Western
            Province in 2014 to cater to the unmet energy continuity needs of Sri Lankan
            industries, hotels, hospitals, and infrastructure projects.
          </p>
        </div>
      </section>

      {/* Main Body */}
      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/power-solutions.jpg")}
                  alt="Industrial Power Generator Standby System"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Uninterrupted Industrial Reliability Across Sri Lanka</h3>
              <p>
                In a demanding tropical climate with fluctuating grid power conditions, reliable
                prime and backup power is mission-critical. Himale Group delivers turnkey diesel
                generator sets designed for high ambient temperatures, sustained continuous duty,
                and immediate automated start-up upon grid disruption.
              </p>
              <p>
                From our Kurunegala base, we have successfully expanded supply and engineering
                installations to the Southern Province, Western Province, and North Central
                Province, ensuring complete mechanical and electrical synchronisation.
              </p>

              <h3>Technical Specifications Matrix</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Specification Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Power Output</strong></td>
                    <td>10 kVA to 2500 kVA (Prime / Standby)</td>
                  </tr>
                  <tr>
                    <td><strong>Engine Platforms</strong></td>
                    <td>Cummins, Perkins, Baudouin, Ricardo Heavy Duty Diesel</td>
                  </tr>
                  <tr>
                    <td><strong>Alternators</strong></td>
                    <td>Stamford / Leroy-Somer Brushless, 100% Copper Winding</td>
                  </tr>
                  <tr>
                    <td><strong>Acoustic Canopy</strong></td>
                    <td>Galvanized Powder-Coated Steel, Soundproof &lt;68 dB(A) @ 7m</td>
                  </tr>
                  <tr>
                    <td><strong>Control Panel</strong></td>
                    <td>DeepSea / ComAp Smart Digital AMF/ATS Auto-Start</td>
                  </tr>
                  <tr>
                    <td><strong>Fuel Autonomy</strong></td>
                    <td>8 to 24 Hour Base Tank with External Fuel Transfer Ports</td>
                  </tr>
                </tbody>
              </table>

              <h3>What Sets Himale Power Solutions Apart</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Full Turnkey Installation:</strong> Civil foundation guidance, exhaust piping, acoustic ducting, and electrical cabling.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Automated Mains Failure (AMF/ATS):</strong> Automated switchover within 8-12 seconds of power outage.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>24/7 Breakdown Hotline:</strong> Mobile technical teams ready to dispatch across Kurunegala, Puttalam, Kandy, and Colombo.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Genuine Spare Parts:</strong> In-stock filters, injectors, belts, and AVR modules for zero downtime.</span>
                </li>
              </ul>
            </div>

            {/* Sidebar Column */}
            <aside className="sidebar-card">
              <h4>Request Generator Consultation</h4>
              <p className="text-secondary text-sm">
                Speak directly with an electrical engineer in Kurunegala to conduct site load calculations and obtain formal tender quotations.
              </p>

              <div className="sub-contacts">
                <p>📞 <strong>Hotline:</strong> +94 37 222 5495</p>
                <p>📱 <strong>Mobile:</strong> +94 77 295 6297</p>
                <p>✉️ <strong>Email:</strong> sales@himaletrade.com</p>
              </div>

              <a
                href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20Industrial%20Power%20Generators."
                target="_blank"
                rel="noopener noreferrer"
                className="calc-quote-action-btn"
              >
                <span>Instant WhatsApp Quote</span>
                <ArrowRight size={15} />
              </a>

              <Link href="/contact" className="showcase-details-btn text-center">
                <span>View Office Locations</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
