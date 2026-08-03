import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiRefreshCw, FiBookmark, FiUserCheck, FiSliders, FiArrowRight } from "react-icons/fi";
import ThreeCrystal from "./ThreeCrystal";
import "./BottomSection.css";

const BOTTOM_FEATURES = [
  {
    icon: <FiRefreshCw />,
    title: "Smart Recommendations",
    desc: "AI learns your style",
    path: "/ai-stylist",
  },
  {
    icon: <FiBookmark />,
    title: "Save Your Looks",
    desc: "Save and revisit your favorite outfits",
    path: "/saved-looks",
  },
  {
    icon: <FiUserCheck />,
    title: "Stay on Trend",
    desc: "Trend alerts & style updates for you",
    path: "/outfits",
  },
  {
    icon: <FiSliders />,
    title: "Seamless Experience",
    desc: "From discovery to try-on — all in one place",
    path: "/try-on",
  },
];

export default function BottomSection() {
  const navigate = useNavigate();

  return (
    <section className="bottomBannerSection">
      <div className="bannerContainer">
        {/* Left Side: 4 Micro Feature Columns */}
        <div className="microFeaturesGrid">
          {BOTTOM_FEATURES.map((item, idx) => (
            <div
              className="microFeatureItem"
              key={idx}
              onClick={() => navigate(item.path)}
              style={{ cursor: "pointer" }}
            >
              <div className="microIconWrapper">{item.icon}</div>
              <div className="microText">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Dark Callout Banner with 3D Crystal Gem */}
        <motion.div
          className="discoverDarkCard"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onClick={() => navigate("/quiz")}
          style={{ cursor: "pointer" }}
        >
          <div className="discoverTextSide">
            <h3>Discover your authentic style</h3>
            <p>Take our quick style quiz and let AI create looks that are you.</p>
            <button
              className="quizArrowBtn"
              aria-label="Take Quiz"
              onClick={(e) => {
                e.stopPropagation();
                navigate("/quiz");
              }}
            >
              <FiArrowRight />
            </button>
          </div>

          <div className="discoverThreeSide">
            <ThreeCrystal />
          </div>
        </motion.div>
      </div>
    </section>
  );
}