"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuote } from "@/context/QuoteContext";
import {
  ArrowRight,
  Phone,
  Smartphone,
  Mail,
  MapPin,
  FileText,
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  Pill,
} from "lucide-react";

interface DivisionSidebarProps {
  title: string;
  description: string;
  quoteDivision: string;
  whatsappText: string;
  whatsappLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  extraContacts?: { label: string; value: string; href?: string; icon?: "pin" | "phone" }[];
}

const DIVISIONS_NAV = [
  { href: "/power-solutions", label: "Power Solutions", icon: Zap },
  { href: "/solar-water-heater", label: "Solar Water Heaters", icon: Sun },
  { href: "/freezer-truck", label: "Freezer Cargo Fleet", icon: Truck },
  { href: "/cool-rooms", label: "Modular Cool Rooms", icon: ThermometerSnowflake },
  { href: "/pharmaceuticals", label: "Pharmaceuticals", icon: Pill },
];

export default function DivisionSidebar({
  title,
  description,
  quoteDivision,
  whatsappText,
  whatsappLabel,
  secondaryHref = "/contact",
  secondaryLabel = "View Office Locations",
  extraContacts,
}: DivisionSidebarProps) {
  const pathname = usePathname();
  const { openQuoteModal } = useQuote();

  return (
    <aside className="sidebar-card sidebar-sticky">
      <div>
        <span className="sidebar-eyebrow">Direct Engineering Desk</span>
        <h4 className="sidebar-title">{title}</h4>
      </div>

      <p className="text-secondary text-sm">{description}</p>

      <div className="sub-contacts">
        {extraContacts?.map((item) => (
          <div key={item.label} className="sub-contact-item">
            {item.icon === "pin" ? (
              <MapPin size={14} className="text-amber-400 shrink-0" />
            ) : (
              <Phone size={14} className="text-amber-400 shrink-0" />
            )}
            <span>
              <strong>{item.label}:</strong>{" "}
              {item.href ? <a href={item.href}>{item.value}</a> : item.value}
            </span>
          </div>
        ))}
        <div className="sub-contact-item">
          <Phone size={14} className="text-amber-400 shrink-0" />
          <span>
            <strong>Hotline:</strong> <a href="tel:+94372225495">+94 37 222 5495</a>
          </span>
        </div>
        <div className="sub-contact-item">
          <Smartphone size={14} className="text-amber-400 shrink-0" />
          <span>
            <strong>Mobile (24/7):</strong> <a href="tel:+94772956297">+94 77 295 6297</a>
          </span>
        </div>
        <div className="sub-contact-item">
          <Mail size={14} className="text-amber-400 shrink-0" />
          <span>
            <strong>Email:</strong>{" "}
            <a href="mailto:sales@himaletrade.com">sales@himaletrade.com</a>
          </span>
        </div>
      </div>

      <div className="sidebar-cta-stack">
        <button
          type="button"
          className="calc-quote-action-btn"
          onClick={() => openQuoteModal({ division: quoteDivision })}
        >
          <FileText size={15} />
          <span>Request Formal Quote</span>
          <ArrowRight size={15} />
        </button>

        <a
          href={`https://wa.me/94772956297?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-quote-btn w-full"
        >
          <span>{whatsappLabel}</span>
        </a>

        <Link href={secondaryHref} className="showcase-details-btn justify-center">
          <span>{secondaryLabel}</span>
        </Link>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-divisions-nav">
        <span className="sidebar-nav-heading">Explore Other Divisions</span>
        <ul className="sidebar-nav-list">
          {DIVISIONS_NAV.map((item) => {
            const Icon = item.icon;
            const isCurrent = pathname === item.href || pathname === `${item.href}/`;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`sidebar-nav-link ${isCurrent ? "current" : ""}`}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
