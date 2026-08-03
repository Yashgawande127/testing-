import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiStar,
  FiSliders,
  FiUser,
  FiTag,
  FiCpu,
  FiCheckCircle
} from "react-icons/fi";
import FeatureCards from "../../components/FeatureCards";
import BottomSection from "../../components/BottomSection";
import ThreeDashboardModel from "../../components/ThreeDashboardModel";
import "../Home/Home.css";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    gender: "Female",
    bodyType: "Hourglass",
    heightCm: 168,
    proportion: "Balanced Proportions",
    skinToneName: "Light Medium",
    profession: "Corporate / Executive",
    stylePreference: "Minimalist Luxury",
  });

  useEffect(() => {
    const saved = localStorage.getItem("userStyleProfile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <main className="home dashboardPage">
      <div className="backgroundGlow one"></div>
      <div className="backgroundGlow two"></div>

      {/* ==================================================== */}
      {/* PERSONALIZED DASHBOARD HERO SECTION WITH 3D MODEL   */}
      {/* ==================================================== */}
      <section className="hero dashboardHero">
        {/* LEFT CONTENT */}
        <motion.div
          className="heroLeft fadeUp"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Welcome User Pill */}
          <div className="dashWelcomePill">
            <span className="liveDot"></span>
            <span>Welcome back, Sakshi • 3D AI Stylist Active</span>
          </div>

          <h1 className="dashHeadline">
            Your Personal <br />
            <span className="goldText">3D Fashion Universe</span>
          </h1>

          <p className="heroSubtitle">
            Tailored specifically for your <strong>{profile.bodyType}</strong> body structure and{" "}
            <strong>{profile.stylePreference}</strong> aesthetic.
          </p>

          {/* User Profile Tags */}
          <div className="profileTagsRow">
            <span className="pTag"><FiUser className="pTagIcon" /> {profile.gender} ({profile.bodyType})</span>
            <span className="pTag"><FiTag className="pTagIcon" /> {profile.skinToneName}</span>
            <span className="pTag"><FiCpu className="pTagIcon" /> {profile.heightCm} cm</span>
            <span className="pTag"><FiCheckCircle className="pTagIcon" /> {profile.stylePreference}</span>
          </div>

          <div className="heroButtons">
            <button className="primaryBtn" onClick={() => navigate("/try-on")}>
              Virtual Try On <FiStar style={{ marginLeft: 8 }} />
            </button>

            <button className="secondaryBtn" onClick={() => navigate("/quiz")}>
              Update Profile <FiSliders style={{ marginLeft: 8 }} />
            </button>
          </div>
        </motion.div>

        {/* CENTER SECTION - PERSONALIZED 3D MODEL CANVAS */}
        <div className="heroCenter dashHeroCenter">
          <div className="heroGlow"></div>

          {/* Floating AI Match Score Card */}
          <motion.div
            className="glassCard scoreCard floating"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="scoreBadge">99.4%</div>
            <div>
              <p className="cardTitle">Fit Precision</p>
              <p className="cardSub">{profile.proportion}</p>
            </div>
          </motion.div>

          {/* Personalized 3D Model Canvas */}
          <div className="threeCanvasWrapper">
            <ThreeDashboardModel />
          </div>

          {/* Floating Outfit Recommendation Card */}
          <motion.div
            className="glassCard recommendationCard floatingDelay"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="recHeader">
              <span className="recSparkle">✦</span>
              <span>AI Recommendation</span>
            </div>
            <p className="recTitle">{profile.profession} Ensemble</p>
            <p className="recDesc">Tailored white blazer &amp; nude accessories</p>
          </motion.div>
        </div>
      </section>

      {/* FEATURE CARDS (Same Layout & Color Palette as Home) */}
      <FeatureCards />

      {/* BOTTOM SECTION (Same Layout & Color Palette as Home) */}
      <BottomSection />
    </main>
  );
}
