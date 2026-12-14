import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { Sun, CheckCircle2, ArrowRight, ShieldCheck, Flame, Droplet, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Solar Water Heater Systems Sri Lanka | Evacuated Tube Tech",
  description:
    "Himale Group’s pioneer venture (est. 2012). Premium solar power water heating units with 3-layer evacuated vacuum tubes and food-grade stainless steel tanks. Slash electricity bills across Sri Lanka.",
  keywords: [
    "Solar Water Heater Sri Lanka",
    "Himale Group Solar Heater",
    "Solar Geyser Kurunegala",
    "Vacuum Tube Solar Water Heater",
    "Hot Water Systems Sri Lanka",
  ],
};

export default function SolarWaterHeaterPage() {
  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-eyebrow">
            <Sun size={16} />
            <span>Renewable Thermal Division • Established 2012</span>
          </div>
          <h1 className="subpage-title">
            Solar Power Water Heating Systems
          </h1>
          <p className="subpage-lead">
            The group’s foundational venture began in 2012. Delivering high-efficiency,
            eco-friendly hot water systems to residential villas, hotels, and hospitals
            across North Western, Western, Central, and Southern provinces.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/solar-heater.jpg")}
                  alt="Rooftop Evacuated Tube Solar Water Heater"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>12+ Years of Solar Hot Water Excellence</h3>
              <p>
                Water heating accounts for one of the highest recurring electricity expenses for
                Sri Lankan homes and hospitality businesses. Himale Group’s advanced vacuum tube solar
                thermal units harness the tropical sun to provide pressurized, piping-hot water 24 hours
                a day without relying on high-cost grid electricity.
              </p>
              <p>
                Our systems are engineered specifically to resist corrosion from hard water and coastal
                saline environments, featuring food-grade SUS304 / SUS316 inner tanks and heavy-duty
                polyurethane insulation that retains heat for over 72 hours.
              </p>

              <h3>Technical Specifications Matrix</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Engineering Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Available Sizes</strong></td>
                    <td>150 Liters (2-4 persons), 200L, 300L, 500L, and Centralized Commercial Banks</td>
                  </tr>
                  <tr>
                    <td><strong>Collector Tube Type</strong></td>
                    <td>3-Target ALN/AIN-SS/CU Evacuated Borosilicate Glass (58mm x 1800mm)</td>
                  </tr>
                  <tr>
                    <td><strong>Inner Tank Material</strong></td>
                    <td>SUS304-2B / SUS316L Food-Grade Stainless Steel (1.2mm - 1.5mm)</td>
                  </tr>
                  <tr>
                    <td><strong>Thermal Insulation</strong></td>
                    <td>High-Density Polyurethane Foam (55mm thickness, 72+ hour heat retention)</td>
                  </tr>
                  <tr>
                    <td><strong>Outer Shell</strong></td>
                    <td>PVDF Coated Galvanized Anti-Corrosion Sheet / Stainless Steel</td>
                  </tr>
                  <tr>
                    <td><strong>Auxiliary Booster</strong></td>
                    <td>Intelligent 1.5kW / 2.0kW Electric Heating Element with Thermostat for Monsoon</td>
                  </tr>
                </tbody>
              </table>

              <h3>Key Advantages of Himale Solar Heaters</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Zero Electricity Consumption:</strong> Save up to 70% on monthly domestic or hotel electricity utility bills.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>High Absorption Efficiency:</strong> 93% solar absorption rate ensures hot water even during cloudy and rainy days.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Rapid Professional Plumbing:</strong> Installed by Himale Group certified technicians with safety pressure valves.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Long-Term Warranty:</strong> Backed by 5-year tank warranty and 10-year collector tube structural guarantee.</span>
                </li>
              </ul>
            </div>

            <aside className="sidebar-card">
              <h4>Get a Solar Installation Quote</h4>
              <p className="text-secondary text-sm">
                Get an instant roof assessment and cost-benefit breakdown from our team in Kurunegala.
              </p>

              <div className="sub-contacts">
                <p>📞 <strong>Hotline:</strong> +94 37 222 5495</p>
                <p>📱 <strong>Mobile:</strong> +94 77 295 6297</p>
                <p>✉️ <strong>Email:</strong> sales@himaletrade.com</p>
              </div>

              <a
                href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20Solar%20Water%20Heater%20installation."
                target="_blank"
                rel="noopener noreferrer"
                className="calc-quote-action-btn"
              >
                <span>WhatsApp Solar Specialist</span>
                <ArrowRight size={15} />
              </a>

              <Link href="/contact" className="showcase-details-btn text-center">
                <span>View Showroom Location</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
