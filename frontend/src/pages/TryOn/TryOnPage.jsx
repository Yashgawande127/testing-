import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiCamera, FiRotateCw, FiSliders, FiCheck, FiShoppingBag } from "react-icons/fi";
import ThreeTryOn from "../../components/ThreeTryOn";
import "./TryOnPage.css";

const OUTFIT_OPTIONS = [
  { id: 1, name: "Ivory Cropped Blazer & Wide Pants", category: "Formal", color: "#f0eae1" },
  { id: 2, name: "Charcoal Silk Evening Gown", category: "Evening", color: "#2b2826" },
  { id: 3, name: "Linen Trench & Pleated Midi", category: "Casual Chic", color: "#d6c3ae" },
  { id: 4, name: "Cashmere Knit & Leather Trousers", category: "Minimal", color: "#7e746b" },
];

const FABRIC_PRESETS = [
  { name: "Linen Silk Blend", texture: "Smooth Gloss" },
  { name: "Structured Wool", texture: "Matte Grain" },
  { name: "Fluid Satin", texture: "High Shine" },
  { name: "Organic Cotton", texture: "Soft Weave" },
];

export default function TryOnPage() {
  const [selectedOutfit, setSelectedOutfit] = useState(OUTFIT_OPTIONS[0]);
  const [selectedFabric, setSelectedFabric] = useState(FABRIC_PRESETS[0]);
  const [accentColor, setAccentColor] = useState("#f0eae1");
  const [arActive, setArActive] = useState(false);

  return (
    <div className="pageContainer tryOnPage">
      <div className="pageBackgroundGlow"></div>

      <motion.div
        className="pageHeader"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="badge">
          <FiCamera /> 3D & AR Virtual Fitting Room
        </div>
        <h1>Visualize Outfits on Your Digital Avatar</h1>
        <p>
          Experience precision 3D garment rendering. Select pieces, customize fabrics and colors, and see photorealistic drape and fit before making a decision.
        </p>
      </motion.div>

      <div className="tryOnGrid">
        {/* Left Control Panel: Outfit Selection & Customization */}
        <motion.div
          className="tryOnControls"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="controlCard glassCard">
            <h3><FiSliders /> Select Outfit to Try On</h3>
            <div className="outfitList">
              {OUTFIT_OPTIONS.map((item) => (
                <div
                  key={item.id}
                  className={`outfitItem ${selectedOutfit.id === item.id ? "selected" : ""}`}
                  onClick={() => {
                    setSelectedOutfit(item);
                    setAccentColor(item.color);
                  }}
                >
                  <span className="outfitColor" style={{ background: item.color }} />
                  <div className="outfitInfo">
                    <h4>{item.name}</h4>
                    <small>{item.category}</small>
                  </div>
                  {selectedOutfit.id === item.id && <FiCheck className="checkIcon" />}
                </div>
              ))}
            </div>
          </div>

          <div className="controlCard glassCard">
            <h3>Fabric & Shade Customizer</h3>
            <div className="fabricGrid">
              {FABRIC_PRESETS.map((fab) => (
                <button
                  key={fab.name}
                  className={`fabricChip ${selectedFabric.name === fab.name ? "active" : ""}`}
                  onClick={() => setSelectedFabric(fab)}
                >
                  <strong>{fab.name}</strong>
                  <small>{fab.texture}</small>
                </button>
              ))}
            </div>

            <div className="colorPickerSection">
              <small>Custom Color Tint</small>
              <div className="swatchRow">
                {["#f0eae1", "#d6c3ae", "#383431", "#8c7247", "#5c544d", "#ffffff"].map((hex) => (
                  <button
                    key={hex}
                    className={`swatch ${accentColor === hex ? "active" : ""}`}
                    style={{ background: hex }}
                    onClick={() => setAccentColor(hex)}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Stage: 3D Interactive Fitting Studio */}
        <motion.div
          className="tryOnStudio"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="studioCard glassCard">
            <div className="studioTopBar">
              <div>
                <h3>{selectedOutfit.name}</h3>
                <p>Fabric: {selectedFabric.name} • Color: {accentColor}</p>
              </div>
              <button
                className={`arToggleBtn ${arActive ? "active" : ""}`}
                onClick={() => setArActive(!arActive)}
              >
                <FiCamera /> {arActive ? "Exit Live AR" : "Live AR Camera"}
              </button>
            </div>

            <div className="studioCanvasContainer">
              <ThreeTryOn />
              {arActive && (
                <div className="arOverlay">
                  <div className="arGuideBox">
                    <p>Live AR Tracker Active: Align shoulders within frame</p>
                  </div>
                </div>
              )}
            </div>

            <div className="studioBottomBar">
              <div className="fitMetrics">
                <span>Fit Score: <strong>98% Perfect Match</strong></span>
                <span>Shoulder Width: 38cm | Waist: 68cm</span>
              </div>
              <div className="studioActions">
                <button className="secondaryBtn"><FiRotateCw /> Reset View</button>
                <button className="primaryBtn"><FiShoppingBag /> Add to Cart</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
