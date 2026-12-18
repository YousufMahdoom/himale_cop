"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Send,
  CheckCircle2,
  Phone,
  Building,
  Mail,
  User,
  MapPin,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { QuoteDivision } from "@/context/QuoteContext";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDivision?: QuoteDivision;
  initialMessage?: string;
}

interface QuoteModalInnerProps {
  onClose: () => void;
  initialDivision: QuoteDivision;
  initialMessage: string;
}

function QuoteModalInner({
  onClose,
  initialDivision,
  initialMessage,
}: QuoteModalInnerProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    division: initialDivision,
    district: "Kurunegala",
    message: initialMessage,
  });

  const [submitted, setSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState("");
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstInputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = "HML-" + Math.floor(100000 + Math.random() * 900000);
    setInquiryId(id);
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Himale Group,\n\nI would like to request an official quotation:\n*Name:* ${formData.name || "Client"}\n*Company:* ${formData.company || "N/A"}\n*Phone:* ${formData.phone || "N/A"}\n*Division:* ${formData.division}\n*Location:* ${formData.district}\n*Requirements:* ${formData.message || "General consultation"}`
    );
    window.open(`https://wa.me/94772956297?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div className="modal-content">
            <div className="modal-header">
              <div className="modal-badge">
                <Sparkles size={13} className="text-amber-400" />
                <span>Fast Engineering Response</span>
              </div>
              <h3 id="quote-modal-title" className="modal-title">
                Request Commercial Quotation
              </h3>
              <p className="modal-subtitle">
                Provide your requirements below. Our technical engineering team in Kurunegala
                will review your specifications and respond within 2 business hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="quote-name">
                    <User size={14} /> Full Name *
                  </label>
                  <input
                    ref={firstInputRef}
                    id="quote-name"
                    type="text"
                    required
                    placeholder="e.g. Ruwan Jayasuriya"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="quote-company">
                    <Building size={14} /> Company / Facility
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    placeholder="e.g. Jayasuriya Holdings / Residence"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="quote-phone">
                    <Phone size={14} /> Contact Phone *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    placeholder="+94 77 XXX XXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="quote-email">
                    <Mail size={14} /> Email Address
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    placeholder="client@company.lk"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="quote-division">Division of Interest *</label>
                  <select
                    id="quote-division"
                    value={formData.division}
                    onChange={(e) =>
                      setFormData({ ...formData, division: e.target.value as QuoteDivision })
                    }
                  >
                    <option value="Power Solutions">Industrial Power Generators (5–4375 kVA • Welland UK &amp; LEEGA)</option>
                    <option value="Solar Water Heater">Solar Water Heating Systems (Domestic / Commercial)</option>
                    <option value="Freezer Truck">Cold Cargo Freezer Trucks &amp; Transport</option>
                    <option value="Cool Rooms">Modular Walk-In Cool Rooms (-22°C to +8°C)</option>
                    <option value="Pharmaceuticals">Pharmaceuticals &amp; Wholesale Distribution</option>
                    <option value="Himale Trading">Himale Trading &amp; Cosmetics (Salon / Decor)</option>
                    <option value="General Inquiry">General Corporate Inquiry</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="quote-district">
                    <MapPin size={14} /> Province / District
                  </label>
                  <select
                    id="quote-district"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  >
                    <option value="Kurunegala">Kurunegala (North Western)</option>
                    <option value="Puttalam">Puttalam (North Western)</option>
                    <option value="Colombo">Colombo (Western)</option>
                    <option value="Gampaha">Gampaha (Western)</option>
                    <option value="Kandy">Kandy (Central)</option>
                    <option value="Galle">Galle / Matara (Southern)</option>
                    <option value="Anuradhapura">Anuradhapura (North Central)</option>
                    <option value="Other">Other Region (Islandwide)</option>
                  </select>
                </div>
              </div>

              <div className="form-field full-width">
                <label htmlFor="quote-message">
                  <MessageSquare size={14} /> Project Scope &amp; Specifications
                </label>
                <textarea
                  id="quote-message"
                  rows={3}
                  placeholder="Detail your capacity requirements, site location, timeline, or preferred brand..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="submit-quote-btn">
                  <span>Submit Inquiry Request</span>
                  <Send size={16} />
                </button>

                <button
                  type="button"
                  className="whatsapp-quote-btn"
                  onClick={handleWhatsAppRedirect}
                >
                  <Phone size={15} />
                  <span>Instant WhatsApp Connect</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="modal-success-card">
            <div className="success-icon-wrap">
              <CheckCircle2 size={54} className="text-emerald-400" />
            </div>
            <h3 id="quote-modal-title" className="success-title">
              Inquiry Prepared Successfully!
            </h3>
            <p className="success-ref">
              Reference ID: <strong>{inquiryId}</strong>
            </p>
            <p className="success-desc">
              Thank you, <strong>{formData.name}</strong>. Your inquiry for{" "}
              <strong>{formData.division}</strong> is ready. For fastest engineering response,
              send it directly to our Kurunegala team on WhatsApp or await our call at{" "}
              <strong>{formData.phone}</strong>.
            </p>

            <div className="success-actions">
              <button
                type="button"
                className="whatsapp-quote-btn"
                onClick={handleWhatsAppRedirect}
              >
                <span>Send via WhatsApp with Ref #{inquiryId}</span>
              </button>

              <button type="button" className="close-success-btn" onClick={onClose}>
                Back to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuoteModal({
  isOpen,
  onClose,
  initialDivision = "General Inquiry",
  initialMessage = "",
}: QuoteModalProps) {
  if (!isOpen) return null;

  return (
    <QuoteModalInner
      onClose={onClose}
      initialDivision={initialDivision}
      initialMessage={initialMessage}
    />
  );
}
