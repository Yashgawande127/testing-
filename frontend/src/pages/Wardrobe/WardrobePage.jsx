import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiPlus, FiFolder, FiCheckCircle, FiRefreshCw, FiZap } from "react-icons/fi";
import ThreeWardrobe from "../../components/ThreeWardrobe";
import "./WardrobePage.css";

const CATEGORIES = ["All", "Outerwear", "Tops", "Bottoms", "Shoes", "Accessories"];

const WARDROBE_ITEMS = [
  { id: 1, name: "Tailored Ivory Blazer", category: "Outerwear", season: "Spring/Fall", wearCount: 14, color: "#f0eae1" },
  { id: 2, name: "Pleated Silk Wide Trousers", category: "Bottoms", season: "All Season", wearCount: 22, color: "#efe8de" },
  { id: 3, name: "Cashmere Turtleneck Knit", category: "Tops", season: "Winter", wearCount: 18, color: "#383431" },
  { id: 4, name: "Pointed Leather Pumps", category: "Shoes", season: "All Season", wearCount: 9, color: "#b38b59" },
  { id: 5, name: "Minimalist Leather Tote", category: "Accessories", season: "All Season", wearCount: 31, color: "#d3b593" },
  { id: 6, name: "Structured Wool Overcoat", category: "Outerwear", season: "Winter", wearCount: 8, color: "#2b2725" },
];

export default function WardrobePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItems, setSelectedItems] = useState([1, 2]);

  const filteredItems = activeCategory === "All"
    ? WARDROBE_ITEMS
    : WARDROBE_ITEMS.filter((item) => item.category === activeCategory);

  const toggleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="pageContainer wardrobePage">
      <div className="pageBackgroundGlow"></div>

      <motion.div
        className="pageHeader"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="badge">
          <FiFolder /> Digital Wardrobe Organizer
        </div>
        <h1>Organize, Mix & Match Your Closet</h1>
        <p>
          Digitize your garments into high-res 3D assets. Track wear analytics, construct outfits effortlessly, and let AI generate fresh capsule combos.
        </p>
      </motion.div>

      <div className="wardrobeGrid">
        {/* Left Column: 3D Cabinet Showcase & Mix & Match Canvas */}
        <motion.div
          className="wardrobeLeft"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="cabinetCard glassCard">
            <div className="cabinetHeader">
              <div>
                <h3>3D Digital Wardrobe Cabinet</h3>
                <p>Real-time closet illumination & garment stack</p>
              </div>
              <button className="primaryBtn small">
                <FiPlus /> Add Item
              </button>
            </div>

            <div className="threeWardrobeWrapper">
              <ThreeWardrobe />
            </div>

            <div className="cabinetFooter">
              <span>Total Garments: <strong>48 Items</strong></span>
              <span>Capsule Score: <strong>92/100</strong></span>
            </div>
          </div>

          {/* Outfit Builder Canvas */}
          <div className="outfitBuilderCard glassCard">
            <h3><FiZap /> AI Outfit Mix & Match Canvas</h3>
            <p className="builderSubText">Selected items will be combined into a curated look.</p>

            <div className="selectedItemsRow">
              {selectedItems.map((itemId) => {
                const item = WARDROBE_ITEMS.find((i) => i.id === itemId);
                if (!item) return null;
                return (
                  <div key={item.id} className="selectedChip">
                    <span className="chipDot" style={{ background: item.color }} />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>

            <div className="builderActions">
              <button className="secondaryBtn"><FiRefreshCw /> Auto Mix</button>
              <button className="primaryBtn"><FiCheckCircle /> Generate Look</button>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Closet Inventory Grid */}
        <motion.div
          className="wardrobeRight"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="categoryFilterRow">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`catFilterBtn ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="garmentsGrid">
            {filteredItems.map((item) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  className={`garmentCard glassCard ${isSelected ? "selected" : ""}`}
                  onClick={() => toggleSelectItem(item.id)}
                  whileHover={{ y: -4 }}
                >
                  <div className="garmentHeader">
                    <span className="garmentColor" style={{ background: item.color }} />
                    <span className="garmentCategory">{item.category}</span>
                  </div>

                  <h4>{item.name}</h4>

                  <div className="garmentMeta">
                    <small>Season: {item.season}</small>
                    <small>Worn: {item.wearCount}x</small>
                  </div>

                  <div className="selectIndicator">
                    {isSelected ? "In Active Look" : "+ Select"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
