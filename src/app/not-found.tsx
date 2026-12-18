import Link from "next/link";
import {
  Home,
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  Pill,
  Phone,
  Compass,
} from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container">
        <div className="not-found-card">
          <div className="inline-badge">
            <Compass size={14} className="text-amber-400" />
            <span>Page Not Found • 404</span>
          </div>

          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-title">We couldn&apos;t find that page</h2>
          <p className="not-found-desc">
            The division page or resource you requested may have moved. Explore our core
            industrial divisions, healthcare services, or return to the Himale Group homepage.
          </p>

          <div className="not-found-actions">
            <Link href="/" className="hero-primary-btn">
              <Home size={16} />
              <span>Return to Homepage</span>
            </Link>
            <Link href="/contact" className="hero-secondary-btn">
              <Phone size={16} />
              <span>Contact Kurunegala HQ</span>
            </Link>
          </div>

          <div className="not-found-links">
            <Link href="/power-solutions" className="not-found-pill">
              <Zap size={14} /> <span>Power Solutions</span>
            </Link>
            <Link href="/solar-water-heater" className="not-found-pill">
              <Sun size={14} /> <span>Solar Water Heaters</span>
            </Link>
            <Link href="/freezer-truck" className="not-found-pill">
              <Truck size={14} /> <span>Freezer Cargo Fleet</span>
            </Link>
            <Link href="/cool-rooms" className="not-found-pill">
              <ThermometerSnowflake size={14} /> <span>Cool Rooms</span>
            </Link>
            <Link href="/pharmaceuticals" className="not-found-pill">
              <Pill size={14} /> <span>Pharmaceuticals</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
