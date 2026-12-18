import type { Metadata } from "next";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { Pill, HeartPulse, Truck, CheckCircle2, MapPin } from "lucide-react";
import SubpageBreadcrumb from "@/components/SubpageBreadcrumb";
import DivisionSidebar from "@/components/DivisionSidebar";

export const metadata: Metadata = {
  title: "Pharmaceuticals & Wholesale Distribution Sri Lanka | New Western Pharmacy",
  description:
    "Himale Group operates New Western Pharmacy (#39 Maliyadewa St, Kurunegala) and provincial wholesale pharmaceutical distribution with certified 2°C-8°C cold chain logistics.",
  keywords: [
    "Pharmaceutical Distribution Sri Lanka",
    "New Western Pharmacy Kurunegala",
    "Wholesale Medicine Supply Kurunegala",
    "Cold Chain Pharmaceutical Logistics",
    "Himale Group Healthcare",
  ],
};

export default function PharmaceuticalsPage() {
  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <SubpageBreadcrumb items={[{ label: "Pharmaceuticals & Healthcare" }]} />
          <div className="subpage-eyebrow">
            <Pill size={16} />
            <span>Healthcare &amp; Life Sciences Division</span>
          </div>
          <h1 className="subpage-title">
            Pharmaceuticals &amp; Wholesale Distribution
          </h1>
          <p className="subpage-lead">
            Delivering trusted healthcare solutions for Sri Lanka. Combining our reputable retail
            outlet New Western Pharmacy in Kurunegala with expansive provincial wholesale pharmaceutical
            distribution and cold chain storage.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/pharma-distribution.jpg")}
                  alt="Pharmaceutical Distribution Warehouse and Cold Chain Storage"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Comprehensive Healthcare Supply Chain</h3>
              <p>
                Himale Group’s pharmaceutical division operates at the intersection of public health,
                certified inventory management, and specialized cold chain transport. We ensure that
                essential prescription medicines, vaccines, critical injectables, and hospital consumables
                are distributed under strict temperature-controlled standards.
              </p>

              <h3>Two Pillars of Our Healthcare Division</h3>

              <div className="timeline-card mb-4">
                <div className="timeline-top">
                  <span className="font-bold text-rose-500 text-lg">1. New Western Pharmacy (Retail Outlet)</span>
                  <HeartPulse size={22} className="text-rose-500" />
                </div>
                <div className="timeline-location">
                  <MapPin size={14} />
                  <span>39, Maliyadewa Street, Kurunegala | Phone: +94 37 222 3364</span>
                </div>
                <p className="timeline-card-desc">
                  Serving the citizens of Kurunegala for years with trusted prescription dispensing,
                  patient healthcare advice, surgical sundries, diagnostic monitors (BP, blood glucose),
                  baby formulas, and high-quality vitamins.
                </p>
              </div>

              <div className="timeline-card">
                <div className="timeline-top">
                  <span className="font-bold text-blue-500 text-lg">2. Himale Wholesale Pharmaceutical Distribution</span>
                  <Truck size={22} className="text-blue-500" />
                </div>
                <div className="timeline-location">
                  <MapPin size={14} />
                  <span>Central Logistics Hub, Kurunegala • Serving North Western &amp; Neighboring Provinces</span>
                </div>
                <p className="timeline-card-desc">
                  Supplying registered pharmacies, private hospitals, medical centers, and dispensaries.
                  Equipped with dedicated 2°C – 8°C cold room storage and insulated transport vehicles
                  to safeguard biological potency.
                </p>
              </div>

              <h3>Quality Standards &amp; Distribution Capabilities</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>Standard / Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Regulatory Adherence</strong></td>
                    <td>NMRA (National Medicines Regulatory Authority) Good Distribution Practices (GDP)</td>
                  </tr>
                  <tr>
                    <td><strong>Cold Chain Range</strong></td>
                    <td>2°C to 8°C Monitored Refrigeration with Digital Data Loggers</td>
                  </tr>
                  <tr>
                    <td><strong>Distribution Fleet</strong></td>
                    <td>Himale In-House Refrigerated Transport Vehicles with Continuous Temperature Tracking</td>
                  </tr>
                  <tr>
                    <td><strong>Supply Coverage</strong></td>
                    <td>Kurunegala, Puttalam, Kandy, Matale, Anuradhapura, Polonnaruwa, and Western Province</td>
                  </tr>
                  <tr>
                    <td><strong>Product Categories</strong></td>
                    <td>Prescription Medications, Vaccines, Antibiotics, IV Fluids, Surgical Disposables</td>
                  </tr>
                </tbody>
              </table>

              <h3>Why Healthcare Providers Partner with Us</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Unbroken Thermal Chain:</strong> Zero risk of temperature spikes during transit through tropical conditions.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>100% Genuine Provenance:</strong> Sourced directly from certified pharmaceutical importers and manufacturers.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Dependable Delivery Schedules:</strong> Daily and weekly recurring distribution routes for pharmacies and hospitals.</span>
                </li>
              </ul>
            </div>

            <DivisionSidebar
              title="Healthcare Inquiries"
              description="For retail prescriptions or wholesale institutional supply agreements, contact our healthcare team."
              quoteDivision="Pharmaceuticals"
              whatsappText="Hello Himale Group, I would like to inquire about Pharmaceutical Wholesale Distribution."
              whatsappLabel="WhatsApp Pharma Team"
              secondaryLabel="View All Branches"
              extraContacts={[
                {
                  label: "Retail Pharmacy",
                  value: "39 Maliyadewa St, Kurunegala",
                  icon: "pin",
                },
                {
                  label: "Pharmacy Phone",
                  value: "+94 37 222 3364",
                  href: "tel:+94372223364",
                  icon: "phone",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </article>
  );
}
