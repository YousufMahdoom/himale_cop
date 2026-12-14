import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { ThermometerSnowflake, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Modular Walk-In Cool Rooms & Cold Storage Sri Lanka | Himale Group",
  description:
    "Himale Group designs, supplies, and commissions custom walk-in cool rooms, chiller rooms (0°C to +4°C), deep-freeze storage (-22°C), and pharma cold rooms across Sri Lanka.",
  keywords: [
    "Cool Rooms Sri Lanka",
    "Walk-In Cold Room Kurunegala",
    "Chiller Room & Freezer Room Sri Lanka",
    "Cold Storage Engineering Sri Lanka",
    "Himale Group Cool Rooms",
  ],
};

export default function CoolRoomsPage() {
  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-eyebrow">
            <ThermometerSnowflake size={16} />
            <span>Cold Storage &amp; Thermal Engineering Division</span>
          </div>
          <h1 className="subpage-title">
            Modular Walk-In Cool Rooms &amp; Cold Storage
          </h1>
          <p className="subpage-lead">
            Turnkey temperature-controlled chillers, deep-freeze rooms (-22°C), and
            pharmaceutical-grade cold rooms engineered for supermarkets, seafood exporters,
            dairy processors, and agricultural logistics across Sri Lanka.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/cool-room.jpg")}
                  alt="Modular Walk-In Cool Room and Cold Storage Facility"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Unbroken Stationary Cold Chain Under Tropical Conditions</h3>
              <p>
                Preserving perishable food, seafood, dairy, and temperature-sensitive pharmaceuticals
                under Sri Lanka’s tropical ambient heat requires precision thermal insulation and
                industrial-grade refrigeration. Himale Group designs and installs custom modular
                walk-in cool rooms tailored to your exact floor footprint and product throughput.
              </p>
              <p>
                Built using interlocking cam-lock polyurethane (PUR) sandwich panels and
                high-efficiency condensing units, our cold storage facilities deliver rapid pulldown,
                minimal thermal loss, and continuous microprocessor temperature monitoring from +8°C
                pharma chillers down to -22°C blast and deep-freeze storage.
              </p>

              <h3>Technical Specifications Matrix</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Technical Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Temperature Range</strong></td>
                    <td>+2°C to +8°C (Pharma / Produce), 0°C to +4°C (Chiller), -18°C to -22°C (Deep Freeze)</td>
                  </tr>
                  <tr>
                    <td><strong>Insulated Panels</strong></td>
                    <td>80mm, 100mm &amp; 120mm High-Density Polyurethane (PUR) Cam-Lock Panels (40–42 kg/m³)</td>
                  </tr>
                  <tr>
                    <td><strong>Room Capacities</strong></td>
                    <td>Modular Walk-In Units from 10 m³ to 500+ m³ Custom Industrial Warehouses</td>
                  </tr>
                  <tr>
                    <td><strong>Refrigeration Units</strong></td>
                    <td>Heavy-Duty Hermetic / Semi-Hermetic Condensing Units (Bitzer / Copeland / Danfoss)</td>
                  </tr>
                  <tr>
                    <td><strong>Evaporators &amp; Defrost</strong></td>
                    <td>Finned-Tube Unit Coolers with Automated Electric Defrost &amp; Dual-Speed Fans</td>
                  </tr>
                  <tr>
                    <td><strong>Controls &amp; Safety</strong></td>
                    <td>Digital Microprocessor Controller, High/Low Temp Alarms &amp; Internal Safety Door Release</td>
                  </tr>
                </tbody>
              </table>

              <h3>Why Businesses Choose Himale Cool Rooms</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Zero Thermal Bridging:</strong> Eccentric cam-lock panel joinery with food-grade silicone sealing eliminates air leaks and condensation.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Heated Freezer Doors &amp; Strip Curtains:</strong> Anti-frost perimeter door heaters and PVC strip curtains minimize cold loss during loading.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Operator Safety Compliance:</strong> Glow-in-the-dark internal emergency release latches and audible entrapment alarms come standard.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>24/7 Refrigeration Support:</strong> Compressor servicing, refrigerant charging, and preventive maintenance from our Kurunegala depot.</span>
                </li>
              </ul>
            </div>

            <aside className="sidebar-card">
              <h4>Build a Cool Room at Your Facility</h4>
              <p className="text-secondary text-sm">
                Whether you need a compact restaurant chiller or a multi-bay industrial freezer warehouse, our cold chain engineers handle thermal load sizing and turnkey installation.
              </p>

              <div className="sub-contacts">
                <p>📞 <strong>Hotline:</strong> +94 37 222 5495</p>
                <p>📱 <strong>Mobile:</strong> +94 77 295 6297</p>
                <p>✉️ <strong>Email:</strong> sales@himaletrade.com</p>
              </div>

              <a
                href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20Modular%20Walk-In%20Cool%20Rooms%20and%20Cold%20Storage."
                target="_blank"
                rel="noopener noreferrer"
                className="calc-quote-action-btn"
              >
                <span>WhatsApp Cold Chain Engineer</span>
                <ArrowRight size={15} />
              </a>

              <Link href="/contact" className="showcase-details-btn text-center">
                <span>Contact Kurunegala HQ</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
