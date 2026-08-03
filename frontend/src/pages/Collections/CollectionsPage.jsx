import React from "react";
import { motion } from "framer-motion";
import { FiLayers, FiArrowRight } from "react-icons/fi";
import ThreeCrystal from "../../components/ThreeCrystal";
import "./CollectionsPage.css";

const COLLECTIONS_LIST = [
  {
    title: "Autumn / Winter 2026 Capsule",
    season: "Fall/Winter",
    itemsCount: "18 Runway Pieces",
    desc: "Sculptural tailoring meets warm cashmere and liquid satin textures in earthy neutral palettes.",
    colorBg: "#f0eae1",
  },
  {
    title: "Minimalist Atelier Line",
    season: "Permanent Collection",
    itemsCount: "12 Essential Pieces",
    desc: "Clean lines, precision seamwork, and versatile modular layering for modern professionals.",
    colorBg: "#e8e1d7",
  },
  {
    title: "Luminous Resort 2026",
    season: "Spring/Summer",
    itemsCount: "24 Capsule Looks",
    desc: "Lightweight draped linen, sheer silk organza, and liquid gold metallic accents.",
    colorBg: "#faf7f2",
  },
];

export default function CollectionsPage() {
  return (
    <div className="pageContainer collectionsPage">
      <div className="pageBackgroundGlow"></div>

      <motion.div
        className="pageHeader"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="badge">
          <FiLayers /> High Fashion Runway Collections
        </div>
        <h1>Curated Seasonal Capsule Releases</h1>
        <p>
          Explore interactive high-fashion collections designed with luxury craftsmanship and intelligent styling algorithms.
        </p>
      </motion.div>

      <div className="collectionsLayout">
        <div className="collectionsGrid">
          {COLLECTIONS_LIST.map((col, idx) => (
            <motion.div
              key={idx}
              className="collectionCard glassCard"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
            >
              <div className="cardTop">
                <span className="seasonBadge">{col.season}</span>
                <span className="itemsBadge">{col.itemsCount}</span>
              </div>

              <h3>{col.title}</h3>
              <p>{col.desc}</p>

              <div className="cardFooter">
                <button className="exploreBtn">
                  Explore Capsule <FiArrowRight />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3D Crystal Gem Showcase Card */}
        <div className="crystalShowcase glassCard">
          <div className="crystalText">
            <h3>Atelier Craftsmanship</h3>
            <p>Every collection is analyzed for material sustainability, texture harmony, and timeless longevity.</p>
          </div>
          <div className="crystalThreeWrapper">
            <ThreeCrystal />
          </div>
        </div>
      </div>
    </div>
  );
}
