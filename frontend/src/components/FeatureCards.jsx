import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiStar, FiUser, FiTag, FiHeart, FiChevronRight } from "react-icons/fi";
import ThreeStylist from "./ThreeStylist";
import ThreeTryOn from "./ThreeTryOn";
import ThreeWardrobe from "./ThreeWardrobe";
import ThreeCurated from "./ThreeCurated";
import "./FeatureCards.css";

const CARDS_DATA = [
  {
    icon: <FiStar />,
    title: "AI Stylist",
    desc: "Get personalized outfit ideas powered by AI",
    ThreeComponent: ThreeStylist,
    path: "/ai-stylist",
  },
  {
    icon: <FiUser />,
    title: "Virtual Try On",
    desc: "Try outfits virtually before you buy",
    ThreeComponent: ThreeTryOn,
    path: "/try-on",
  },
  {
    icon: <FiTag />,
    title: "My Wardrobe",
    desc: "Organize, mix & match your clothing",
    ThreeComponent: ThreeWardrobe,
    path: "/wardrobe",
  },
  {
    icon: <FiHeart />,
    title: "Curated Outfits",
    desc: "Handpicked looks just for you",
    ThreeComponent: ThreeCurated,
    path: "/outfits",
  },
];

export default function FeatureCards() {
  const navigate = useNavigate();

  return (
    <section className="featureSection">
      {/* Section Header */}
      <div className="sectionHeader">
        <div className="titleGroup">
          <h2>
            Style made just for you <span className="plusSymbol">+</span>
          </h2>
        </div>
        <button className="viewBtn" onClick={() => navigate("/collections")}>
          View All <FiChevronRight />
        </button>
      </div>

      {/* 4 Feature Cards Grid */}
      <div className="featureGrid">
        {CARDS_DATA.map((card, index) => {
          const ThreeComp = card.ThreeComponent;
          return (
            <motion.div
              className="featureCard"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => navigate(card.path)}
              style={{ cursor: "pointer" }}
            >
              {/* Left Text & Icon Content */}
              <div className="cardTextSide">
                <div className="cardIcon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <button
                  className="cardArrowBtn"
                  aria-label="Explore feature"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(card.path);
                  }}
                >
                  <FiChevronRight />
                </button>
              </div>

              {/* Right 3D Element Showcase Container */}
              <div className="cardThreeSide">
                <ThreeComp />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
