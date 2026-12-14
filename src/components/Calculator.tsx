"use client";

import React, { useState } from "react";
import {
  Calculator as CalcIcon,
  Zap,
  Sun,
  Truck,
  ThermometerSnowflake,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";

interface CalculatorProps {
  onQuoteFromEstimate: (summary: string) => void;
}

export default function Calculator({ onQuoteFromEstimate }: CalculatorProps) {
  const [activeTab, setActiveTab] = useState<"generator" | "solar" | "truck" | "coolroom">("generator");

  // Generator State
  const [genFacility, setGenFacility] = useState("industrial");
  const [genLoadKW, setGenLoadKW] = useState(75);

  // Solar State
  const [solarOccupants, setSolarOccupants] = useState(6);
  const [solarType, setSolarType] = useState("domestic");

  // Freezer Truck State
  const [truckPayload, setTruckPayload] = useState("3.5ton");
  const [truckCargo, setTruckCargo] = useState("seafood");

  // Cool Room State
  const [coolRoomType, setCoolRoomType] = useState("chiller");
  const [coolRoomVolume, setCoolRoomVolume] = useState(40);

  // Calculations
  const calculatedGenKVA = Math.round((genLoadKW * 1.25) / 5) * 5 + 10;
  const estimatedFuelLPH = (calculatedGenKVA * 0.22).toFixed(1);

  let solarCapacityLiters = 200;
  let solarTubes = 20;
  if (solarOccupants <= 4) {
    solarCapacityLiters = 150;
    solarTubes = 15;
  } else if (solarOccupants <= 7) {
    solarCapacityLiters = 250;
    solarTubes = 24;
  } else if (solarOccupants <= 12) {
    solarCapacityLiters = 350;
    solarTubes = 30;
  } else {
    solarCapacityLiters = 500;
    solarTubes = 40;
  }
  const estimatedSolarSavingsLKR = Math.round(solarOccupants * 4800).toLocaleString();

  let truckTemp = "-20°C";
  let truckBodyType = "Heavy Sub-Zero High-Density GRP";
  if (truckCargo === "pharmaceuticals") {
    truckTemp = "+2°C to +8°C Controlled Chilled";
    truckBodyType = "Pharma-Grade Multi-Sensor GRP";
  } else if (truckCargo === "dairy") {
    truckTemp = "0°C to +4°C Chilled Flow";
    truckBodyType = "Food-Grade Hygienic GRP";
  }

  let coolRoomTempRange = "0°C to +4°C Chiller";
  let coolRoomPanelSpec = "80mm High-Density PUR Cam-Lock Panels";
  let coolRoomDoorSpec = "Insulated Hinged Door with Safety Latch";
  let coolRoomTypeLabel = "Chiller Room";
  let coolRoomLoadFactor = 0.09;
  if (coolRoomType === "freezer") {
    coolRoomTempRange = "-18°C to -22°C Deep Freeze";
    coolRoomPanelSpec = "100mm High-Density PUR Cam-Lock Panels";
    coolRoomDoorSpec = "Heated Walk-In Door with Internal Release";
    coolRoomTypeLabel = "Freezer Room";
    coolRoomLoadFactor = 0.14;
  } else if (coolRoomType === "pharma") {
    coolRoomTempRange = "+2°C to +8°C Pharma Grade";
    coolRoomPanelSpec = "80mm Antimicrobial PUR Cam-Lock Panels";
    coolRoomDoorSpec = "Insulated Door with Thermal Strip Curtain";
    coolRoomTypeLabel = "Pharma Cool Room";
    coolRoomLoadFactor = 0.095;
  }
  const estimatedCoolRoomKW = Math.max(1.5, Number((coolRoomVolume * coolRoomLoadFactor).toFixed(1)));

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="section-head text-center">
          <div className="inline-badge">
            <Sparkles size={14} className="text-amber-400" />
            <span>Interactive Engineering Tool</span>
          </div>
          <h2 className="section-main-title">Instant Equipment Sizing & Cost Estimator</h2>
          <p className="section-subtitle">
            Configure your facility parameters to calculate recommended capacities,
            fuel usage, renewable energy savings, and optimal machinery models.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="calculator-box">
          {/* Tool Navigation */}
          <div className="calc-tab-nav">
            <button
              type="button"
              className={`calc-tab-btn ${activeTab === "generator" ? "active" : ""}`}
              onClick={() => setActiveTab("generator")}
            >
              <Zap size={16} />
              <span>Generator kVA</span>
            </button>
            <button
              type="button"
              className={`calc-tab-btn ${activeTab === "solar" ? "active" : ""}`}
              onClick={() => setActiveTab("solar")}
            >
              <Sun size={16} />
              <span>Solar Water Sizing</span>
            </button>
            <button
              type="button"
              className={`calc-tab-btn ${activeTab === "truck" ? "active" : ""}`}
              onClick={() => setActiveTab("truck")}
            >
              <Truck size={16} />
              <span>Cold Chain Fleet</span>
            </button>
            <button
              type="button"
              className={`calc-tab-btn ${activeTab === "coolroom" ? "active" : ""}`}
              onClick={() => setActiveTab("coolroom")}
            >
              <ThermometerSnowflake size={16} />
              <span>Cool Rooms</span>
            </button>
          </div>

          <div className="calc-body-grid">
            {/* Input Form Column */}
            <div className="calc-input-col">
              {activeTab === "generator" && (
                <div key="form-generator" className="calc-form-group tab-panel-animate">
                  <h3 className="calc-form-title">Estimate Generator Requirements</h3>
                  
                  <label className="input-field-label">Facility Category</label>
                  <div className="radio-pill-group">
                    {[
                      { id: "residential", label: "Luxury Residence / Villa" },
                      { id: "commercial", label: "Commercial Office / Hotel" },
                      { id: "industrial", label: "Factory / Manufacturing" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`radio-pill ${genFacility === item.id ? "active" : ""}`}
                        onClick={() => setGenFacility(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="slider-control-group">
                    <div className="slider-header-wrap">
                      <label className="input-field-label">Estimated Essential Load (kW)</label>
                      <span className="slider-live-value">{genLoadKW} kW</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="500"
                      step="5"
                      value={genLoadKW}
                      onChange={(e) => setGenLoadKW(parseInt(e.target.value))}
                      className="calc-range-slider"
                    />
                    <div className="range-bounds">
                      <span>10 kW (Light)</span>
                      <span>250 kW (Medium)</span>
                      <span>500 kW (Heavy Industrial)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "solar" && (
                <div key="form-solar" className="calc-form-group tab-panel-animate">
                  <h3 className="calc-form-title">Solar Hot Water Sizing</h3>
                  
                  <label className="input-field-label">Application Type</label>
                  <div className="radio-pill-group">
                    {[
                      { id: "domestic", label: "Home / Residential Villa" },
                      { id: "boutique", label: "Boutique Hotel / Guest House" },
                      { id: "hospitality", label: "Commercial Resort / Hospital" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`radio-pill ${solarType === item.id ? "active" : ""}`}
                        onClick={() => setSolarType(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="slider-control-group">
                    <div className="slider-header-wrap">
                      <label className="input-field-label">Number of Daily Hot Water Users</label>
                      <span className="slider-live-value">{solarOccupants} People / Guests</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="30"
                      step="1"
                      value={solarOccupants}
                      onChange={(e) => setSolarOccupants(parseInt(e.target.value))}
                      className="calc-range-slider"
                    />
                    <div className="range-bounds">
                      <span>2 People</span>
                      <span>15 People</span>
                      <span>30+ Guests</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "truck" && (
                <div key="form-truck" className="calc-form-group tab-panel-animate">
                  <h3 className="calc-form-title">Book Himale Cold Cargo Fleet</h3>
                  
                  <label className="input-field-label">Cold Cargo Category</label>
                  <div className="radio-pill-group">
                    {[
                      { id: "seafood", label: "Deep Frozen Seafood & Meat (-20°C)" },
                      { id: "dairy", label: "Dairy & Chilled Beverages (0°C to +4°C)" },
                      { id: "pharmaceuticals", label: "Pharma & Vaccines (+2°C to +8°C)" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`radio-pill ${truckCargo === item.id ? "active" : ""}`}
                        onClick={() => setTruckCargo(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <label className="input-field-label">Himale Fleet Class Required</label>
                  <div className="radio-pill-group">
                    {[
                      { id: "1.5ton", label: "1.5 Ton Urban Van" },
                      { id: "3.5ton", label: "3.5 Ton Intermediate Truck" },
                      { id: "5ton", label: "5.0 Ton Heavy Logistic Truck" },
                      { id: "10ton", label: "10+ Ton Long-Haul Fleet" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`radio-pill ${truckPayload === item.id ? "active" : ""}`}
                        onClick={() => setTruckPayload(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "coolroom" && (
                <div key="form-coolroom" className="calc-form-group tab-panel-animate">
                  <h3 className="calc-form-title">Cool Room Sizing &amp; Cold Storage</h3>

                  <label className="input-field-label">Temperature Classification</label>
                  <div className="radio-pill-group">
                    {[
                      { id: "chiller", label: "Chiller Room (0°C to +4°C)" },
                      { id: "freezer", label: "Freezer Room (-18°C to -22°C)" },
                      { id: "pharma", label: "Pharma / Vaccine (+2°C to +8°C)" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`radio-pill ${coolRoomType === item.id ? "active" : ""}`}
                        onClick={() => setCoolRoomType(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="slider-control-group">
                    <div className="slider-header-wrap">
                      <label className="input-field-label">Internal Room Volume (m³)</label>
                      <span className="slider-live-value">{coolRoomVolume} m³</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="200"
                      step="5"
                      value={coolRoomVolume}
                      onChange={(e) => setCoolRoomVolume(parseInt(e.target.value))}
                      className="calc-range-slider"
                    />
                    <div className="range-bounds">
                      <span>10 m³ (Walk-In)</span>
                      <span>100 m³ (Commercial)</span>
                      <span>200+ m³ (Industrial)</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Results / Recommendation Column */}
            <div className="calc-result-col">
              <div className="calc-result-card">
                <span className="result-eyebrow">Engineering Recommendation</span>

                {activeTab === "generator" && (
                  <div key="res-generator" className="result-content-body tab-panel-animate">
                    <div className="primary-result-stat">
                      <span key={calculatedGenKVA} className="result-metric metric-pop">
                        {calculatedGenKVA} kVA
                      </span>
                      <span className="result-subtext">Optimal Prime/Standby Rating</span>
                    </div>

                    <div className="result-details-list">
                      <div className="res-row">
                        <span>Acoustic Enclosure:</span>
                        <strong>Soundproof Galvanized Weather Canopy</strong>
                      </div>
                      <div className="res-row">
                        <span>ATS Synchronizing:</span>
                        <strong>Included Automated Mains Switch</strong>
                      </div>
                      <div className="res-row">
                        <span>Estimated Fuel Consumption:</span>
                        <strong>~{estimatedFuelLPH} L/hr (at 75% load)</strong>
                      </div>
                      <div className="res-row">
                        <span>Warranty & AMC:</span>
                        <strong>2 Years / 2,000 Operating Hours</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="calc-quote-action-btn"
                      onClick={() =>
                        onQuoteFromEstimate(
                          `Generator Inquiry: ${calculatedGenKVA} kVA for ${genFacility} (${genLoadKW} kW essential load)`
                        )
                      }
                    >
                      <span>Lock In Generator Pricing</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {activeTab === "solar" && (
                  <div key="res-solar" className="result-content-body tab-panel-animate">
                    <div className="primary-result-stat">
                      <span key={solarCapacityLiters} className="result-metric metric-pop">
                        {solarCapacityLiters} Liters
                      </span>
                      <span className="result-subtext">{solarTubes} Evacuated Vacuum Tubes</span>
                    </div>

                    <div className="result-details-list">
                      <div className="res-row">
                        <span>Tank Metallurgy:</span>
                        <strong>SUS304/SUS316 Food-Grade Stainless</strong>
                      </div>
                      <div className="res-row">
                        <span>Heat Retention Duration:</span>
                        <strong>72+ Hours High-Density Foam</strong>
                      </div>
                      <div className="res-row">
                        <span>Est. Electricity Savings:</span>
                        <strong className="text-emerald-400">
                          ~Rs. {estimatedSolarSavingsLKR} / month
                        </strong>
                      </div>
                      <div className="res-row">
                        <span>Backup Element:</span>
                        <strong>Included 1.5kW Intelligent Booster</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="calc-quote-action-btn"
                      onClick={() =>
                        onQuoteFromEstimate(
                          `Solar Water Heater Inquiry: ${solarCapacityLiters}L system for ${solarOccupants} occupants`
                        )
                      }
                    >
                      <span>Inquire About Solar Installation</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {activeTab === "truck" && (
                  <div key="res-truck" className="result-content-body tab-panel-animate">
                    <div className="primary-result-stat">
                      <span key={truckPayload} className="result-metric metric-pop">
                        {truckPayload.toUpperCase()}
                      </span>
                      <span className="result-subtext">{truckTemp} Operating Range</span>
                    </div>

                    <div className="result-details-list">
                      <div className="res-row">
                        <span>Body Construction:</span>
                        <strong>{truckBodyType}</strong>
                      </div>
                      <div className="res-row">
                        <span>Flooring Specification:</span>
                        <strong>Heavy-Duty T-Profile Stainless Steel</strong>
                      </div>
                      <div className="res-row">
                        <span>In-Cab Monitoring:</span>
                        <strong>Digital Telematics & Temperature Log</strong>
                      </div>
                      <div className="res-row">
                        <span>Fleet Operation:</span>
                        <strong>100% Himale-Owned Fleet (Islandwide)</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="calc-quote-action-btn"
                      onClick={() =>
                        onQuoteFromEstimate(
                          `Cold Chain Logistics Inquiry: Himale ${truckPayload} fleet for ${truckCargo} transport (${truckTemp})`
                        )
                      }
                    >
                      <span>Book Himale Cold Fleet</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                {activeTab === "coolroom" && (
                  <div key="res-coolroom" className="result-content-body tab-panel-animate">
                    <div className="primary-result-stat">
                      <span key={`${coolRoomType}-${coolRoomVolume}`} className="result-metric metric-pop">
                        {coolRoomVolume} m³
                      </span>
                      <span className="result-subtext">
                        {coolRoomTempRange} • ~{estimatedCoolRoomKW} kW Cooling Load
                      </span>
                    </div>

                    <div className="result-details-list">
                      <div className="res-row">
                        <span>Panel Insulation:</span>
                        <strong>{coolRoomPanelSpec}</strong>
                      </div>
                      <div className="res-row">
                        <span>Temperature Control:</span>
                        <strong>Digital Microprocessor + Defrost Cycle</strong>
                      </div>
                      <div className="res-row">
                        <span>Door &amp; Safety:</span>
                        <strong>{coolRoomDoorSpec}</strong>
                      </div>
                      <div className="res-row">
                        <span>Maintenance Support:</span>
                        <strong>24/7 Compressor &amp; Refrigerant Servicing</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="calc-quote-action-btn"
                      onClick={() =>
                        onQuoteFromEstimate(
                          `Cool Room Inquiry: ${coolRoomVolume} m³ ${coolRoomTypeLabel} (${coolRoomTempRange})`
                        )
                      }
                    >
                      <span>Inquire About Cool Room Installation</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
