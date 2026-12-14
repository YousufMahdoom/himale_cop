import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { Truck, CheckCircle2, ArrowRight, ThermometerSnowflake, ShieldCheck, Gauge } from "lucide-react";

export const metadata: Metadata = {
  title: "Freezer Truck & Cold Chain Logistics Sri Lanka | Himale Group",
  description:
    "Himale Group provides islandwide cold chain logistics exclusively using our own in-house fleet of sub-zero freezer trucks (-20°C) and temperature-controlled transport vehicles across Sri Lanka since 2014.",
  keywords: [
    "Freezer Truck Sri Lanka",
    "Refrigerated Truck Body Kurunegala",
    "Cold Chain Logistics Sri Lanka",
    "Cold Cargo Transporting Equipment",
    "Himale Trading Freezer Truck",
  ],
};

export default function FreezerTruckPage() {
  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-eyebrow">
            <Truck size={16} />
            <span>Cold Chain Logistics Division • Established 2014</span>
          </div>
          <h1 className="subpage-title">
            Freezer Truck & Temperature-Controlled Transport
          </h1>
          <p className="subpage-lead">
            The group’s second multi-dimensional business approach began in 2014 in North Western
            Province. All cold cargo transport and logistics are handled directly by Himale Group’s
            own in-house freezer truck fleet for supermarket distribution chains, seafood exporters,
            and dairy suppliers—clients do not use their own vehicles.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/freezer-truck.jpg")}
                  alt="Refrigerated Freezer Cargo Truck"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Preserving Perishable Integrity with Our Own Dedicated Fleet</h3>
              <p>
                Maintaining an unbroken cold chain is essential for food safety, pharmaceutical potency,
                and export compliance in Sri Lanka. Himale Group operates an in-house fleet of imported,
                insulated freezer trucks and multi-temperature delivery vehicles—handling every leg of
                transport directly rather than using client-owned vehicles or third-party haulers.
              </p>
              <p>
                Dispatched from our Kurunegala logistics hub across North Western, Western, Southern,
                and North Central provinces, our own vehicles provide precision cooling down to -20°C
                for deep frozen cargo or +2°C to +8°C for sensitive medical and dairy distribution.
              </p>

              <h3>Technical Specifications Matrix</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Specification Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Temperature Spectrum</strong></td>
                    <td>-20°C Deep Freeze to +10°C Chilled Distribution</td>
                  </tr>
                  <tr>
                    <td><strong>Himale Fleet Classes</strong></td>
                    <td>1.5 Ton Light Commercial Vans, 3.5 Ton, 5.0 Ton, and 10+ Ton Heavy Haulers (Company-Operated)</td>
                  </tr>
                  <tr>
                    <td><strong>Logistics Policy</strong></td>
                    <td>100% Himale-Owned &amp; Operated Fleet (Clients Cannot Use Own Vehicles)</td>
                  </tr>
                  <tr>
                    <td><strong>Insulation Technology</strong></td>
                    <td>High-Density Rigid Polyurethane Foam (80mm - 100mm) Sandwiched GRP</td>
                  </tr>
                  <tr>
                    <td><strong>Flooring System</strong></td>
                    <td>Heavy-Duty T-Profile Extruded Aluminum / Stainless Steel Non-Slip Floor</td>
                  </tr>
                  <tr>
                    <td><strong>Refrigeration Drive</strong></td>
                    <td>Direct Vehicle Engine Driven (Vehicle PTO) + Standby 380V/220V Electric Plug-in</td>
                  </tr>
                  <tr>
                    <td><strong>Monitoring & Controls</strong></td>
                    <td>In-Cab Microprocessor Display with Real-Time USB Temperature Logging</td>
                  </tr>
                </tbody>
              </table>

              <h3>Why Logistics Leaders Choose Himale’s In-House Fleet</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>100% Company-Operated Fleet:</strong> All logistics are executed strictly using Himale Group’s own vehicles and trained drivers—clients never need to use their own vehicles.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Zero Thermal Bridging:</strong> Seamless GRP panel joinery prevents temperature leaks and condensation.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Dual Standby Electric Plugin:</strong> Pre-cool the cargo body overnight using facility electricity without running truck fuel.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Safety Internal Door Release:</strong> Internal glow-in-the-dark emergency release latch protects operators from entrapment.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Full Refrigeration Servicing:</strong> Compressor oil changes, gas refilling (R404a/R134a), and condenser maintenance in Kurunegala.</span>
                </li>
              </ul>
            </div>

            <aside className="sidebar-card">
              <h4>Book Himale Cold Chain Fleet</h4>
              <p className="text-secondary text-sm">
                Discuss your cargo payload, temperature range, and delivery route with our logistics dispatch team. All transport is performed using Himale’s own fleet.
              </p>

              <div className="sub-contacts">
                <p>📞 <strong>Hotline:</strong> +94 37 222 5495</p>
                <p>📱 <strong>Mobile:</strong> +94 77 295 6297</p>
                <p>✉️ <strong>Email:</strong> sales@himaletrade.com</p>
              </div>

              <a
                href="https://wa.me/94772956297?text=Hello%20Himale%20Group,%20I%20would%20like%20to%20inquire%20about%20Freezer%20Trucks%20and%20Refrigerated%20Bodies."
                target="_blank"
                rel="noopener noreferrer"
                className="calc-quote-action-btn"
              >
                <span>WhatsApp Fleet Specialist</span>
                <ArrowRight size={15} />
              </a>

              <Link href="/contact" className="showcase-details-btn text-center">
                <span>Contact Engineering Team</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
