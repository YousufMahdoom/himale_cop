"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Smartphone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building,
  HeartPulse,
  Store,
} from "lucide-react";
import SubpageBreadcrumb from "@/components/SubpageBreadcrumb";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    division: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = "HML-CNT-" + Math.floor(100000 + Math.random() * 900000);
    setRefId(id);
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Himale Group,\n\nI have submitted an inquiry:\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Subject:* ${formData.subject}\n*Division:* ${formData.division}\n*Message:* ${formData.message}`
    );
    window.open(`https://wa.me/94772956297?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="subpage-wrapper">
      <section className="subpage-hero">
        <div className="container">
          <SubpageBreadcrumb items={[{ label: "Contact & Offices" }]} />
          <div className="subpage-eyebrow">
            <MapPin size={16} />
            <span>Connect with Himale Group</span>
          </div>
          <h1 className="subpage-title">Contact &amp; Office Locations</h1>
          <p className="subpage-lead">
            Reach out to our engineering depots and retail branches in Kurunegala.
            Our technical support team is standing by to assist your industrial or domestic needs.
          </p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="container">
          <div className="subpage-grid-2col">
            <div className="rich-content-block">
              <div className="calculator-box">
                {!submitted ? (
                  <>
                    <h3 className="text-xl font-bold mb-2">Send Us an Official Inquiry</h3>
                    <p className="text-secondary text-sm mb-6">
                      All submissions are routed directly to the appropriate technical department.
                    </p>

                    <form onSubmit={handleSubmit} className="modal-form">
                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="contact-name">Full Name *</label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="contact-phone">Contact Phone *</label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            placeholder="+94 77 XXX XXXX"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-field">
                          <label htmlFor="contact-email">Email Address *</label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                        <div className="form-field">
                          <label htmlFor="contact-division">Inquiry Division</label>
                          <select
                            id="contact-division"
                            value={formData.division}
                            onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                          >
                            <option value="Power Solutions">Industrial Power Generators (5–4375 kVA)</option>
                            <option value="Solar Water Heater">Solar Water Heating Units</option>
                            <option value="Freezer Truck">Cold Cargo Freezer Trucks</option>
                            <option value="Cool Rooms">Modular Walk-In Cool Rooms</option>
                            <option value="New Western Pharmacy">New Western Pharmacy</option>
                            <option value="Himale Trading">Himale Trading (Beauty / Decor)</option>
                            <option value="General Inquiry">General Corporate Inquiry</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-field">
                        <label htmlFor="contact-subject">Subject *</label>
                        <input
                          id="contact-subject"
                          type="text"
                          required
                          placeholder="e.g. Quotation for 100kVA Generator in Kurunegala"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="contact-message">Message / Specifications *</label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          placeholder="Provide details about your project, timeline, and delivery location..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <div className="modal-actions">
                        <button type="submit" className="submit-quote-btn">
                          <span>Send Message</span>
                          <Send size={16} />
                        </button>
                        <button
                          type="button"
                          className="whatsapp-quote-btn"
                          onClick={handleWhatsApp}
                        >
                          <span>Chat via WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="modal-success-card">
                    <div className="success-icon-wrap">
                      <CheckCircle2 size={50} className="text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold">Message Prepared!</h3>
                    <p className="text-amber-500 font-mono text-sm my-2">Ref: {refId}</p>
                    <p className="text-secondary text-sm mb-4">
                      Thank you, {formData.name}. Forward your inquiry to WhatsApp for immediate engineering dispatch or expect a reply shortly.
                    </p>
                    <div className="flex gap-3 flex-wrap justify-center w-full">
                      <button
                        type="button"
                        className="whatsapp-quote-btn"
                        onClick={handleWhatsApp}
                      >
                        Forward to WhatsApp
                      </button>
                      <button
                        type="button"
                        className="close-success-btn"
                        onClick={() => setSubmitted(false)}
                      >
                        New Message
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <aside className="sidebar-card sidebar-sticky">
              <div className="sub-header">
                <Building size={20} className="text-amber-400" />
                <h3 className="text-lg font-bold">Himale Group Head Office</h3>
              </div>
              <p className="text-secondary text-sm">
                Primary executive headquarters, logistics depot, and technical engineering center.
              </p>

              <div className="sub-contacts">
                <div className="sub-contact-item">
                  <MapPin size={14} className="text-amber-400 shrink-0" />
                  <span>#.53 Parakumba Street, Kurunegala, Sri Lanka</span>
                </div>
                <div className="sub-contact-item">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <span>
                    <strong>Phone 1:</strong> <a href="tel:+94372225495">+94 37 222 5495</a>
                  </span>
                </div>
                <div className="sub-contact-item">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <span>
                    <strong>Phone 2:</strong> <a href="tel:+94372054547">+94 37 205 4547</a>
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
                    <strong>Email:</strong> <a href="mailto:sales@himaletrade.com">sales@himaletrade.com</a>
                  </span>
                </div>
              </div>

              <div className="footer-operating-hours mt-2">
                <Clock size={16} className="text-amber-400" />
                <span>Mon - Sat: 8:30 AM - 6:00 PM</span>
              </div>

              <div className="sidebar-divider my-2" />

              <div className="sub-header">
                <HeartPulse size={18} className="text-rose-400" />
                <h4 className="font-bold">New Western Pharmacy</h4>
              </div>
              <div className="sub-contacts text-sm">
                <div className="sub-contact-item">
                  <MapPin size={14} className="text-rose-400 shrink-0" />
                  <span>39, Maliyadewa Street, Kurunegala</span>
                </div>
                <div className="sub-contact-item">
                  <Phone size={14} className="text-rose-400 shrink-0" />
                  <a href="tel:+94372223364">+94 37 222 3364</a>
                </div>
                <div className="sub-contact-item">
                  <Mail size={14} className="text-rose-400 shrink-0" />
                  <a href="mailto:sales@himaletrade.com">sales@himaletrade.com</a>
                </div>
              </div>

              <div className="sidebar-divider my-2" />

              <div className="sub-header">
                <Store size={18} className="text-amber-400" />
                <h4 className="font-bold">Himale Trading (Beauty &amp; Saloon)</h4>
              </div>
              <div className="sub-contacts text-sm">
                <div className="sub-contact-item">
                  <MapPin size={14} className="text-amber-400 shrink-0" />
                  <span>#53, Parakumba Street, Kurunegala</span>
                </div>
                <div className="sub-contact-item">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <a href="tel:+94372225495">+94 37 222 5495</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
