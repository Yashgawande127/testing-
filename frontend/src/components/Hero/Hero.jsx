import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiStar,
  FiSliders,
  FiUser,
  FiTag,
  FiCpu,
} from "react-icons/fi";

import "./Hero.css";
import stageImage from "../../assets/fashion_ai_login_stage.png";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      {/* LEFT CONTENT */}
      <motion.div
        className="heroLeft fadeUp"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>
          Your Style.
          <span className="goldText">Reimagined by AI.</span>
        </h1>

        <p className="heroSubtitle">
          AI Styler is your personal fashion companion.
          <br />
          Discover, try on, and style looks that
          <br />
          truly reflect you.
        </p>

        <div className="heroButtons">
          <button
            type="button"
            className="primaryBtn"
            onClick={() => navigate("/try-on")}
          >
            Virtual Try On
            <FiStar style={{ marginLeft: 8 }} />
          </button>

          <button
            type="button"
            className="secondaryBtn"
            onClick={() => navigate("/quiz")}
          >
            Get Your Style
            <FiSliders style={{ marginLeft: 8 }} />
          </button>
        </div>
      </motion.div>

      {/* CENTER SECTION: HIGH FASHION STAGE */}
      <div className="heroCenter">
        <div className="heroGlow" aria-hidden="true"></div>

        {/* HIGH FASHION STAGE IMAGE CONTAINER */}
        <motion.div
          className="stageImageWrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          <img
            src={stageImage}
            alt="AI Styler Studio Stage"
            className="heroStageImage"
          />
          <div className="stageGlassOverlay" />
        </motion.div>

        {/* FLOATING GLASS CARDS OVERLAY */}
        <div className="heroCards">
          {/* AI MATCH SCORE CARD */}
          <motion.div
            className="heroGlassCard dashboard-card scoreCard floating"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            onClick={() => navigate("/profile")}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                navigate("/profile");
              }
            }}
          >
            <div className="scoreContent">
              <small className="scoreTitle">AI Match Score</small>
              <h2 className="scoreValue">98%</h2>
            </div>

            <div className="scoreArrow" aria-hidden="true">
              <svg
                viewBox="0 0 460 60"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="
                    M6 46
                    C65 20, 120 47, 188 34
                    C242 24, 278 8, 326 16
                    C368 23, 402 31, 440 24
                  "
                  stroke="var(--gold)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M440 24 L427 17"
                  stroke="var(--gold)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M440 24 L430 36"
                  stroke="var(--gold)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* STYLE PROFILE CARD */}
          <motion.div
            className="heroGlassCard dashboard-card profileCard styleProfile floatingSlow"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            onClick={() => navigate("/profile")}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                navigate("/profile");
              }
            }}
          >
            <h4>Style Profile</h4>

            <p>Minimal • Modern • Elegant</p>

            <div className="colorPalette">
              <div
                className="color"
                style={{ backgroundColor: "#f0eae1" }}
              />
              <div
                className="color"
                style={{ backgroundColor: "#d6c3ae" }}
              />
              <div
                className="color"
                style={{ backgroundColor: "#383431" }}
              />
              <div
                className="color"
                style={{ backgroundColor: "#7e746b" }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <motion.div
        className="heroRight"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <motion.div
          className="sideCard floating"
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/try-on")}
          role="button"
          tabIndex={0}
        >
          <div className="sideIcon">
            <FiUser />
          </div>

          <div className="sideContent">
            <h3>Virtual Try On</h3>
            <p>See it on you</p>
          </div>
        </motion.div>

        <motion.div
          className="sideCard floatingSlow"
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/ai-stylist")}
          role="button"
          tabIndex={0}
        >
          <div className="sideIcon">
            <FiCpu />
          </div>

          <div className="sideContent">
            <h3>AI Recommendations</h3>
            <p>Curated for you</p>
          </div>
        </motion.div>

        <motion.div
          className="sideCard floatingFast"
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/wardrobe")}
          role="button"
          tabIndex={0}
        >
          <div className="sideIcon">
            <FiTag />
          </div>

          <div className="sideContent">
            <h3>Wardrobe Organizer</h3>
            <p>Organize your looks</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}