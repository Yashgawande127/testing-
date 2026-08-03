import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiHeart, FiShare2, FiBookmark, FiStar, FiEye } from "react-icons/fi";
import ThreeCurated from "../../components/ThreeCurated";
import "./OutfitsPage.css";

const OUTFIT_MOODS = [
  {
    id: 1,
    title: "Sculptural Neutral Elegance",
    author: "AI Styler Studio",
    likes: 1420,
    tags: ["Minimalist", "Workwear", "Champagne Tones"],
    description: "Layered tailored blazer and wide trouser silhouette paired with structured geometric leather accessories.",
  },
  {
    id: 2,
    title: "Monochrome Midnight Glamour",
    author: "Paris Fashion Week Capsule",
    likes: 980,
    tags: ["Evening", "Silk", "Charcoal"],
    description: "Fluid silk satin dress contrasted with sharp tailored outerwear and gold metallic hardware.",
  },
  {
    id: 3,
    title: "Urban Architecture Chic",
    author: "Tokyo Minimal Collective",
    likes: 2150,
    tags: ["Streetwear", "Oversized", "Warm Beige"],
    description: "Relaxed trench silhouette blended with refined knitwear and architectural heel pumps.",
  },
];

export default function OutfitsPage() {
  const [activeMood, setActiveMood] = useState(OUTFIT_MOODS[0]);

  return (
    <div className="pageContainer outfitsPage">
      <div className="pageBackgroundGlow"></div>

      <motion.div
        className="pageHeader"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="badge">
          <FiStar /> Curated Lookbook & Moodboards
        </div>
        <h1>Handpicked Outfits Curated for You</h1>
        <p>
          Discover curated style compositions created by leading fashion AI algorithms and top luxury stylists.
        </p>
      </motion.div>

      <div className="outfitsLayout">
        {/* Top 3D Feature Banner */}
        <motion.div
          className="outfitBannerCard glassCard"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="bannerThreeSide">
            <ThreeCurated />
          </div>

          <div className="bannerTextSide">
            <span className="featuredTag">Featured Style Sculpture</span>
            <h2>{activeMood.title}</h2>
            <p>{activeMood.description}</p>
            <div className="bannerTags">
              {activeMood.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="bannerActions">
              <button className="primaryBtn"><FiEye /> Shop The Look</button>
              <button className="secondaryBtn"><FiBookmark /> Save Moodboard</button>
            </div>
          </div>
        </motion.div>

        {/* Curated Grid */}
        <div className="outfitsGrid">
          {OUTFIT_MOODS.map((outfit) => (
            <motion.div
              key={outfit.id}
              className={`outfitCard glassCard ${activeMood.id === outfit.id ? "active" : ""}`}
              onClick={() => setActiveMood(outfit)}
              whileHover={{ y: -6 }}
            >
              <div className="outfitCardTop">
                <h3>{outfit.title}</h3>
                <span className="author">{outfit.author}</span>
              </div>

              <p>{outfit.description}</p>

              <div className="outfitCardFooter">
                <div className="likes">
                  <FiHeart color="#d4af37" fill="#d4af37" /> {outfit.likes} Likes
                </div>
                <button className="shareBtn"><FiShare2 /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
