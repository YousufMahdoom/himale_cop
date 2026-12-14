import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { Award, Compass, Target, MapPin, CheckCircle2, ArrowRight, Building2, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Himale Group Sri Lanka - Vision, Mission & Legacy",
  description:
    "Learn about Himale Group (est. 2012), founded in Kurunegala, North Western Province. Discover our vision and mission as Sri Lanka’s trusted industrial partner for power, logistics, and cold storage.",
  keywords: [
    "About Himale Group",
    "Himale Trading Company History",
    "Kurunegala Industrial Suppliers",
    "Sri Lanka Engineering Group",
  ],
};

export default function AboutUsPage() {
  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-eyebrow">
            <Award size={16} />
            <span>Corporate Profile & Vision</span>
          </div>
          <h1 className="subpage-title">
            About Himale Group
          </h1>
          <p className="subpage-lead">
            Headquartered in Kurunegala since 2012, Himale Group has grown into a leading
            multi-dimensional trading, logistics, and engineering entity dedicated to powering
            Sri Lanka’s industrial resilience and public health.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/hero-banner.jpg")}
                  alt="Himale Group Headquarters and Operations"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Our Corporate Vision</h3>
              <p>
                The group looks forward to becoming the most trusted, reliable, and uninterrupted
                business partner for alternative power supply, company-operated cold cargo freezing
                and freight logistics, and commercial cold storage across Sri Lanka through our
                dedicated Modular Walk-In Cool Rooms and thermal engineering solutions.
              </p>

              <h3>Our Corporate Mission</h3>
              <p>
                To become truly trusted across national industries by importing, commissioning,
                and maintaining high-capacity generator equipment, operating our own dedicated cold
                cargo freezer truck fleet for all client logistics, delivering turnkey walk-in cool
                rooms and freezer storage facilities, and supplying solar water heating systems to
                cater to the emerging needs of Sri Lankan industry and commercial enterprises.
              </p>

              <h3>Strategic Expansion Journey</h3>
              <div className="timeline-grid mt-4">
                <div className="timeline-card">
                  <div className="timeline-year-badge">2012</div>
                  <h4 className="font-bold text-base mt-1">Solar Thermal Launch</h4>
                  <p className="text-secondary text-sm mt-1">
                    Commenced commercial operations in North Western Province with evacuated tube solar water heating units.
                  </p>
                </div>

                <div className="timeline-card">
                  <div className="timeline-year-badge">2014</div>
                  <h4 className="font-bold text-base mt-1">Cold Chain & Generators</h4>
                  <p className="text-secondary text-sm mt-1">
                    Launched our in-house fleet of sub-zero refrigerated freezer trucks for client cold-chain logistics alongside heavy-duty industrial backup diesel generators.
                  </p>
                </div>

                <div className="timeline-card">
                  <div className="timeline-year-badge">2018+</div>
                  <h4 className="font-bold text-base mt-1">Cool Rooms &amp; Expansion</h4>
                  <p className="text-secondary text-sm mt-1">
                    Deployed modular walk-in cool rooms and cold storage facilities, expanding service to Southern, Central, and North Central provinces.
                  </p>
                </div>
              </div>

              <h3>Group Core Principles</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Engineering Rigor:</strong> We only import globally certified machinery that withstands tropical conditions.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Customer-Centric After-Sales:</strong> 24/7 on-call technical support with genuine spare parts depots.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>End-to-End Cold Chain:</strong> Delivering seamless thermal continuity from stationary cool rooms to refrigerated transport.</span>
                </li>
              </ul>
            </div>

            <aside className="sidebar-card">
              <h4>Kurunegala Head Office</h4>
              <p className="text-secondary text-sm">
                Visit our central operations depot or speak with senior company management.
              </p>

              <div className="sub-contacts">
                <p>📍 <strong>Address:</strong> #.53 Parakumba St, Kurunegala, Sri Lanka</p>
                <p>📞 <strong>Phone:</strong> +94 37 222 5495</p>
                <p>📱 <strong>Mobile:</strong> +94 77 295 6297</p>
                <p>✉️ <strong>Email:</strong> sales@himaletrade.com</p>
              </div>

              <div className="sidebar-divider my-2" />

              <h4>Group Subsidiaries</h4>
              <p className="text-xs text-secondary">
                <strong>New Western Pharmacy:</strong> 39 Maliyadewa St, Kurunegala (+94 37 222 3364)
              </p>
              <p className="text-xs text-secondary mt-1">
                <strong>Himale Trading:</strong> Beauty & Saloon Decor (+94 37 222 5495)
              </p>

              <Link href="/contact" className="calc-quote-action-btn mt-3 text-center">
                <span>Contact Leadership</span>
                <ArrowRight size={15} />
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
