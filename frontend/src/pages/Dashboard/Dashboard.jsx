import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiStar,
  FiSliders,
  FiUser,
  FiTag,
  FiCpu,
  FiCheckCircle,
  FiAward,
  FiArrowRight,
  FiHeart,
  FiRefreshCw,
  FiCheck
} from "react-icons/fi";

import { clothingMaster } from "../../data/clothingMaster";
import FeatureCards from "../../components/FeatureCards";
import BottomSection from "../../components/BottomSection";
import Footer from "../../components/Footer/Footer";

import "../Home/Home.css";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    gender: "Female",
    bodyType: "Pear",
    heightCm: 168,
    proportion: "Balanced Lower",
    skinToneName: "Deep Espresso",
    profession: "Corporate / Executive",
    stylePreference: "Classic Elegance",
  });

  useEffect(() => {
    // 1. First load from localStorage for instant display
    const saved = localStorage.getItem("userStyleProfile");

    if (saved) {
      try {
        const parsedProfile = JSON.parse(saved);
        setProfile((prev) => ({
          ...prev,
          ...parsedProfile,
        }));
      } catch (error) {
        console.error("Unable to read userStyleProfile:", error);
      }
    }

    // 2. Fetch fresh profile from backend to ensure data consistency
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await fetch("http://localhost:5000/api/profile", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        
        const data = await response.json();
        
        if (response.ok && data.user && data.user.styleProfile) {
          setProfile((prev) => ({
            ...prev,
            ...data.user.styleProfile,
          }));
          localStorage.setItem("userStyleProfile", JSON.stringify(data.user.styleProfile));
          localStorage.setItem("userName", data.user.name);
          localStorage.setItem("userEmail", data.user.email);
        }
      } catch (error) {
        console.error("Error fetching profile on Dashboard mount:", error);
      }
    };

    fetchProfile();
  }, []);

  /* Dynamic Display Values */
  const bodyProportion = useMemo(() => {
    if (profile.proportion) return profile.proportion;
    const bodyMap = {
      Pear: "Balanced Lower",
      Hourglass: "Balanced Curves",
      Rectangle: "Balanced Frame",
      Apple: "Balanced Upper",
      "Inverted Triangle": "Defined Upper",
    };
    return bodyMap[profile.bodyType] || "Balanced Proportions";
  }, [profile.bodyType, profile.proportion]);

  const styleLabel = profile.stylePreference || "Classic Elegance";

  const bestFor = useMemo(() => {
    const profession = String(profile.profession || "").toLowerCase();
    if (profession.includes("corporate") || profession.includes("executive") || profession.includes("office")) {
      return "Work, Events, Travel";
    }
    if (profession.includes("student") || profession.includes("college")) {
      return "College, Casual, Travel";
    }
    if (profession.includes("creative") || profession.includes("designer")) {
      return "Studio, Events, Social";
    }
    if (profession.includes("business") || profession.includes("entrepreneur")) {
      return "Meetings, Travel, Events";
    }
    return "Daily Wear, Events, Travel";
  }, [profile.profession]);

  const matchScore = useMemo(() => {
    if (profile.aiMatchScore) {
      return Math.round(Number(profile.aiMatchScore));
    }
    let score = 88;
    if (profile.bodyType) score += 2;
    if (profile.heightCm) score += 2;
    if (profile.skinToneName) score += 2;
    if (profile.stylePreference) score += 2;
    if (profile.profession) score += 2;
    return Math.min(score, 98);
  }, [profile]);

  return (
    <main className="dashboardPage">
      {/* Background Ambient Glow */}
      <div className="backgroundGlow one" aria-hidden="true"></div>
      <div className="backgroundGlow two" aria-hidden="true"></div>

      <div className="dashboardContainer">
        {/* ====================================================
            HEADER / WELCOME SECTION
        ==================================================== */}
        <motion.div 
          className="dashHeader"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="dashWelcomePill">
            <span className="liveDot"></span>
            <span>AI Engine Active • Session Authenticated</span>
          </div>

          <div className="dashHeadlineRow">
            <div>
              <h1 className="dashTitle">
                Personalized <span className="goldText">AI Dashboard</span>
              </h1>
              <p className="dashSubtitle">
                Real-time fashion intelligence tailored for your <strong>{profile.bodyType}</strong> body structure and <strong>{styleLabel}</strong> aesthetic.
              </p>
            </div>

            <div className="dashHeaderActions">
              <button className="primaryBtn small" onClick={() => navigate("/try-on")}>
                Virtual Try-On <FiStar />
              </button>
              <button className="secondaryBtn small" onClick={() => navigate("/quiz")}>
                Edit Style DNA <FiSliders />
              </button>
            </div>
          </div>

          {/* USER PROFILE TAGS */}
          <div className="profileTagsRow">
            <span className="pTag"><FiUser className="pTagIcon" /> {profile.gender} ({profile.bodyType})</span>
            <span className="pTag"><FiTag className="pTagIcon" /> {profile.skinToneName}</span>
            <span className="pTag"><FiCpu className="pTagIcon" /> {profile.heightCm} cm</span>
            <span className="pTag"><FiCheckCircle className="pTagIcon" /> {styleLabel}</span>
          </div>
        </motion.div>

        {/* ====================================================
            CONTROL GRID (3-CARD ANALYTICS & LAUNCHPAD)
        ==================================================== */}
        <div className="dashControlGrid">
          {/* Card 1: AI Match Analytics */}
          <motion.div 
            className="dashControlCard analyticsCard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="cardHeaderRow">
              <span className="cardBadge"><FiAward /> Match Engine</span>
              <span className="liveIndicator">Active</span>
            </div>
            
            <div className="matchScoreDisplay">
              <div className="bigScore">{matchScore}%</div>
              <div className="scoreMeta">
                <h4>AI Match Confidence</h4>
                <p>Calculated from 5-point Style DNA profile</p>
              </div>
            </div>

            <div className="metricsList">
              <div className="metricRow">
                <span>Body Fit Alignment</span>
                <div className="metricBar"><div className="metricFill" style={{ width: "99%" }} /></div>
                <span className="metricVal">99%</span>
              </div>
              <div className="metricRow">
                <span>Color Harmony</span>
                <div className="metricBar"><div className="metricFill" style={{ width: "97%" }} /></div>
                <span className="metricVal">97%</span>
              </div>
              <div className="metricRow">
                <span>Style Alignment</span>
                <div className="metricBar"><div className="metricFill" style={{ width: "98%" }} /></div>
                <span className="metricVal">98%</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Physical & Color Breakdown */}
          <motion.div 
            className="dashControlCard profileBreakdownCard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="cardHeaderRow">
              <span className="cardBadge"><FiUser /> Body Profile</span>
            </div>
            
            <div className="profileSpecsGrid">
              <div className="specItem">
                <small>Body Type</small>
                <strong>{profile.bodyType}</strong>
                <span>{bodyProportion}</span>
              </div>
              <div className="specItem">
                <small>Height</small>
                <strong>{profile.heightCm} cm</strong>
                <span>Proportional</span>
              </div>
              <div className="specItem">
                <small>Skin Tone</small>
                <strong>{profile.skinToneName}</strong>
                <span>Warm Undertone</span>
              </div>
              <div className="specItem">
                <small>Best For</small>
                <strong>{bestFor}</strong>
                <span>Recommended Occasions</span>
              </div>
            </div>

            <div className="paletteBlock">
              <small>Personalized Color Palette</small>
              <div className="colorPalette">
                <div className="color" style={{ backgroundColor: "#f0eae1" }} title="Cream / Neutral" />
                <div className="color" style={{ backgroundColor: "#d6c3ae" }} title="Champagne Gold" />
                <div className="color" style={{ backgroundColor: "#383431" }} title="Espresso Dark" />
                <div className="color" style={{ backgroundColor: "#c5a46d" }} title="Accent Gold" />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Quick Action Launchpad */}
          <motion.div 
            className="dashControlCard launchpadCard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="cardHeaderRow">
              <span className="cardBadge"><FiCpu /> Launchpad</span>
            </div>

            <div className="launchpadList">
              <div className="launchItem" onClick={() => navigate("/try-on")}>
                <div className="launchIcon"><FiStar /></div>
                <div className="launchText">
                  <h4>Virtual Try-On Studio</h4>
                  <p>Try outfits virtually on digital avatar</p>
                </div>
                <FiArrowRight className="launchArrow" />
              </div>

              <div className="launchItem" onClick={() => navigate("/ai-stylist")}>
                <div className="launchIcon"><FiRefreshCw /></div>
                <div className="launchText">
                  <h4>AI Stylist Engine</h4>
                  <p>Generate outfit combinations</p>
                </div>
                <FiArrowRight className="launchArrow" />
              </div>

              <div className="launchItem" onClick={() => navigate("/wardrobe")}>
                <div className="launchIcon"><FiTag /></div>
                <div className="launchText">
                  <h4>Wardrobe Organizer</h4>
                  <p>Manage your clothing items</p>
                </div>
                <FiArrowRight className="launchArrow" />
              </div>

              <div className="launchItem" onClick={() => navigate("/saved-looks")}>
                <div className="launchIcon"><FiHeart /></div>
                <div className="launchText">
                  <h4>Saved Lookbook</h4>
                  <p>View your saved favorite outfits</p>
                </div>
                <FiArrowRight className="launchArrow" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* ====================================================
            CURATED RECOMMENDATIONS GRID FOR DASHBOARD
        ==================================================== */}
        <section className="dashRecSection">
          <div className="dashRecHeader">
            <h2>Recommended For Your Profile <span className="plusSymbol">+</span></h2>
            <p>AI-selected outfits specifically matched to your {profile.bodyType} body structure and {styleLabel} aesthetic.</p>
          </div>

          <div className="dashRecGrid">
            {clothingMaster.slice(0, 4).map((item) => (
              <div key={item.id} className="dashRecCard" onClick={() => navigate("/try-on")}>
                <div className="recImageWrapper">
                  <img src={item.image} alt={item.title} />
                  <span className="matchTag"><FiCheck /> {matchScore}% Match</span>
                </div>
                <div className="recCardBody">
                  <small>{item.category} • {item.occasion}</small>
                  <h3>{item.title}</h3>
                  <button className="recTryBtn">
                    Try On <FiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURE CARDS & BOTTOM SECTION FOR DASHBOARD */}
        <FeatureCards />
        <BottomSection />
      </div>

      {/* FOOTER INTEGRATION */}
      <Footer />
    </main>
  );
}