import type { Metadata } from "next";
import Image from "next/image";
import { assetPath } from "@/lib/assetPath";
import { Zap, CheckCircle2, ShieldCheck, Cpu, Box, Globe } from "lucide-react";
import SubpageBreadcrumb from "@/components/SubpageBreadcrumb";
import DivisionSidebar from "@/components/DivisionSidebar";

export const metadata: Metadata = {
  title: "Alternative Power Solutions | Welland Power UK & LEEGA Generators Sri Lanka",
  description:
    "Himale Group imports and installs Welland Power (Made in the UK, 5–2000 kVA) and LEEGA Power (10–4375 kVA, 50Hz/60Hz) diesel generators, Deep Sea Electronics ATS/paralleling panels, and ISO containerised power boxes across Sri Lanka.",
  keywords: [
    "Welland Power Generators Sri Lanka",
    "LEEGA Diesel Generators Sri Lanka",
    "Himale Group Power Solutions",
    "Cummins Perkins Baudouin MTU Generator Kurunegala",
    "Deep Sea Electronics DSE 7120 7320 8610",
    "ISO Container Generator Sri Lanka",
  ],
};

export default function PowerSolutionsPage() {
  const engineSeriesMatrix = [
    {
      series: "Cummins G-Drive",
      freq50: "90 kVA – 3750 kVA",
      freq60: "188 kVA – 4375 kVA",
      notes: "Global heavy-duty industrial & utility standby/prime",
    },
    {
      series: "Cummins DCEC",
      freq50: "22 kVA – 550 kVA",
      freq60: "25 kVA – 600 kVA",
      notes: "Compact & mid-range commercial standby/prime",
    },
    {
      series: "Cummins CCEC",
      freq50: "275 kVA – 2000 kVA",
      freq60: "330 kVA – 1875 kVA",
      notes: "Heavy-duty factory & commercial power generation",
    },
    {
      series: "Perkins (UK / Global)",
      freq50: "10 kVA – 2750 kVA",
      freq60: "12 kVA – 2500 kVA",
      notes: "Core Welland Power (UK) & LEEGA prime mover platform",
    },
    {
      series: "Volvo Penta / Lister Petter",
      freq50: "5 kVA – 2000 kVA range",
      freq60: "50Hz / 60Hz options",
      notes: "Fuel-optimised European & British Welland Power builds",
    },
    {
      series: "Baudouin",
      freq50: "20 kVA – 4125 kVA",
      freq60: "25 kVA – 4125 kVA",
      notes: "High-output continuous & standby commercial generation",
    },
    {
      series: "MTU",
      freq50: "1100 kVA – 3300 kVA",
      freq60: "1650 kVA – 4000 kVA",
      notes: "High-horsepower critical infrastructure & data centers",
    },
    {
      series: "HD Hyundai Infracore",
      freq50: "31 kVA – 1000 kVA",
      freq60: "41 kVA – 1125 kVA",
      notes: "Compact industrial & commercial prime/standby sets",
    },
    {
      series: "Yuchai",
      freq50: "22 kVA – 3300 kVA",
      freq60: "22 kVA – 3300 kVA",
      notes: "Wide-spectrum factory & commercial power generation",
    },
    {
      series: "SDEC",
      freq50: "17 kVA – 3250 kVA",
      freq60: "23 kVA – 1100 kVA",
      notes: "Industrial, commercial & multi-sector power sets",
    },
    {
      series: "SME",
      freq50: "688 kVA – 2750 kVA",
      freq60: "50Hz series",
      notes: "High-capacity 50Hz industrial prime & standby sets",
    },
  ];

  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <SubpageBreadcrumb
            items={[
              { label: "Industrial Divisions", href: "/#divisions" },
              { label: "Power Solutions" },
            ]}
          />
          <div className="subpage-eyebrow">
            <Zap size={16} />
            <span>Industrial Alternative Power Division • Welland UK &amp; LEEGA</span>
          </div>
          <h1 className="subpage-title">
            High Capacity Power Generation &amp; Standby Systems (5–4375 kVA)
          </h1>
          <p className="subpage-lead">
            Himale Group’s alternative power division supplies British-built{" "}
            <strong>Welland Power (5–2000 kVA)</strong> and globally certified{" "}
            <strong>LEEGA Power (10–4375 kVA)</strong> diesel generating sets across Sri Lanka—supporting
            Prime, Standby, and Synchronised parallel power for factories, hospitals, hotels,
            telecoms, and infrastructure.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="image-frame">
                <Image
                  src={assetPath("/images/power-solutions.jpg")}
                  alt="Welland Power and LEEGA Industrial Diesel Generator Systems"
                  width={800}
                  height={450}
                  className="showcase-img"
                  priority
                />
              </div>

              <h3>Official Global Generator Brands Supplied by Himale</h3>
              <p>
                From compact commercial backup units to multi-megawatt ISO containerised power plants,
                Himale Group partners with two internationally recognized manufacturers so Sri Lankan
                enterprises can match exact site engineering, fuel economy, and budget requirements.
              </p>

              {/* Two Official Brand Cards */}
              <div className="catalog-partner-grid">
                <div className="catalog-partner-card">
                  <div className="catalog-partner-head">
                    <span className="catalog-brand-pill">Made in the UK • Est. 1950</span>
                    <Globe size={18} className="text-blue-500" />
                  </div>
                  <h4>Welland Power (5 – 2000 kVA)</h4>
                  <p>
                    Engineered and manufactured in Spalding, United Kingdom under ISO9001 quality
                    standards using precision Amada CNC fabrication and fuel-optimised prime movers.
                  </p>
                  <ul className="catalog-mini-list">
                    <li><strong>Engines:</strong> Perkins, Volvo Penta, Lister Petter, Cummins</li>
                    <li><strong>Alternators:</strong> Mecc Alte, Newage Stamford, Leroy-Somer</li>
                    <li><strong>Controls:</strong> UK-made Deep Sea Electronics (DSE)</li>
                    <li><strong>Acoustics:</strong> Optional attenuation down to 65 dB(A) @ 1m</li>
                    <li><strong>Monitoring:</strong> BMS interoperability, GSM &amp; Ethernet remote telemetry</li>
                  </ul>
                </div>

                <div className="catalog-partner-card">
                  <div className="catalog-partner-head">
                    <span className="catalog-brand-pill amber">ISO9001 • TUV • CSA • EPA</span>
                    <ShieldCheck size={18} className="text-amber-500" />
                  </div>
                  <h4>LEEGA Power (10 – 4375 kVA)</h4>
                  <p>
                    High-capacity 50Hz (1500 rpm) and 60Hz (1800 rpm) generating systems built for
                    airports, mines, factories, hospitals, and high-ambient tropical operation.
                  </p>
                  <ul className="catalog-mini-list">
                    <li><strong>Open Type:</strong> 6.25 – 3300 kVA (50°C tropical radiator standard)</li>
                    <li><strong>Silent Type:</strong> 6.25 – 1000 kVA galvanized powder-coated canopy</li>
                    <li><strong>ISO Power Box:</strong> 500 – 2000 kVA in 20ft / 40ft ISO containers</li>
                    <li><strong>Alternators:</strong> Stamford, Leroy-Somer, Marathon, Mecc Alte</li>
                    <li><strong>Ancillaries:</strong> IP55 ATS Switchgear &amp; 9m Mobile Lighting Towers</li>
                  </ul>
                </div>
              </div>

              <h3>Engine Series &amp; kVA Coverage Matrix (50Hz / 60Hz)</h3>
              <p>
                Sri Lanka operates on a 3-Phase <strong>50Hz (1500 rpm)</strong> supply, while 60Hz
                (1800 rpm) units are also available for export, marine, and specialized industrial loads.
              </p>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>Engine Series</th>
                    <th>50Hz (1500 rpm)</th>
                    <th>60Hz (1800 rpm)</th>
                    <th>Application Highlight</th>
                  </tr>
                </thead>
                <tbody>
                  {engineSeriesMatrix.map((row) => (
                    <tr key={row.series}>
                      <td><strong>{row.series}</strong></td>
                      <td data-label="50Hz (1500 rpm)">{row.freq50}</td>
                      <td data-label="60Hz (1800 rpm)">{row.freq60}</td>
                      <td data-label="Application">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3>Technical Specifications Matrix</h3>
              <table className="specs-table">
                <thead>
                  <tr>
                    <th>System Parameter</th>
                    <th>Engineering Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Output Capacity Range</strong></td>
                    <td>5 kVA – 2000 kVA (Welland UK) &amp; 10 kVA – 4375 kVA (LEEGA Power)</td>
                  </tr>
                  <tr>
                    <td><strong>Operating Modes</strong></td>
                    <td>Prime Power, Standby Power, Dual Mutual Standby &amp; Synchronised Parallel Power</td>
                  </tr>
                  <tr>
                    <td><strong>Brushless Alternators</strong></td>
                    <td>Mecc Alte, Newage Stamford, Leroy-Somer, Marathon (Synchronous, AVR-Controlled)</td>
                  </tr>
                  <tr>
                    <td><strong>Voltage &amp; Frequency Stability</strong></td>
                    <td>0–100% load frequency variation within ±0.25%; no-load voltage undulation ≤ 0.5%</td>
                  </tr>
                  <tr>
                    <td><strong>Enclosures &amp; Containers</strong></td>
                    <td>Open Skid (50°C radiator), Silent Galvanized Canopy (down to 65 dB(A) @ 1m opt.), 20ft/40ft ISO Power Box</td>
                  </tr>
                  <tr>
                    <td><strong>Controllers &amp; Switchgear</strong></td>
                    <td>Deep Sea Electronics (DSE 7120 MK II, DSE 7320, DSE 8610) &amp; IP55 Paralleling / ATS Panels</td>
                  </tr>
                  <tr>
                    <td><strong>Standard Rating Conditions</strong></td>
                    <td>Altitude ≤ 1,000m, Ambient Temp ≤ 40°C (50°C tropical radiator standard on Open Type)</td>
                  </tr>
                </tbody>
              </table>

              <h3>Deep Sea Electronics (UK) Control &amp; Paralleling Options</h3>
              <div className="dse-controllers-grid">
                <div className="dse-card">
                  <div className="dse-card-head">
                    <Cpu size={16} className="text-amber-500" />
                    <strong>DSE 7120 MK II</strong>
                  </div>
                  <p>
                    Icon-based display with 3-phase / single-phase monitoring (V, Hz, A, kW, kVA, kVAr)
                    and integrated mains monitoring for Automatic Mains Failure (AMF).
                  </p>
                </div>

                <div className="dse-card">
                  <div className="dse-card-head">
                    <Cpu size={16} className="text-blue-500" />
                    <strong>DSE 7320</strong>
                  </div>
                  <p>
                    Text-based display with programmable I/O, RS232 &amp; RS485 remote comms,
                    PLC functionality, and advanced engine/alternator shutdown protections.
                  </p>
                </div>

                <div className="dse-card">
                  <div className="dse-card-head">
                    <Box size={16} className="text-emerald-400" />
                    <strong>DSE 8610</strong>
                  </div>
                  <p>
                    Set-to-set and grid paralleling controller enabling multiple generators to run in
                    synchronisation for scalable, fault-tolerant prime or standby plants.
                  </p>
                </div>
              </div>

              <h3>What Sets Himale Power Solutions Apart</h3>
              <ul className="features-checklist">
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Turnkey Site Engineering:</strong> Civil foundation guidance, exhaust silencing, fuel tank sizing, IP55 ATS cabling, and load bank commissioning.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Tropical &amp; Coastal Resilience:</strong> Hot-galvanized polyester powder-coated canopies, Class 1 fire-resistant acoustic lining on ISO boxes, and 50°C radiators.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>3-Tier OEM &amp; Local Support:</strong> Backed by Himale’s 24/7 mobile teams across Kurunegala, Western, Central, Southern, and North Central provinces.</span>
                </li>
                <li className="feature-check-item">
                  <CheckCircle2 size={18} className="check-icon" />
                  <span><strong>Genuine Spare Parts &amp; Lighting Towers:</strong> In-stock OEM filters, belts, AVR modules, plus 9m telescopic mobile lighting towers for construction and mining sites.</span>
                </li>
              </ul>
            </div>

            <DivisionSidebar
              title="Request Generator Consultation"
              description="Speak with our engineering desk in Kurunegala to select between Welland Power (UK) and LEEGA Power sets, conduct load sizing, and receive formal tender quotations."
              quoteDivision="Power Solutions"
              whatsappText="Hello Himale Group, I would like to inquire about Welland Power / LEEGA Diesel Generators."
              whatsappLabel="Instant WhatsApp Quote"
              secondaryLabel="View Office Locations"
            />
          </div>
        </div>
      </section>
    </article>
  );
}
