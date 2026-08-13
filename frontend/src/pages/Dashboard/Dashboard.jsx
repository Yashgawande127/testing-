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
  FiBriefcase,
  FiActivity,
  FiAward,
} from "react-icons/fi";

import FeatureCards from "../../components/FeatureCards";
import BottomSection from "../../components/BottomSection";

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
  }, []);

  /* --------------------------------------------------------
     DYNAMIC DISPLAY VALUES
  -------------------------------------------------------- */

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

  const styleLabel =
    profile.stylePreference || "Classic Elegance";

  const professionLabel =
    profile.profession || "Lifestyle";

  const bestFor = useMemo(() => {
    const profession = String(
      profile.profession || ""
    ).toLowerCase();

    if (
      profession.includes("corporate") ||
      profession.includes("executive") ||
      profession.includes("office")
    ) {
      return "Work, Events, Travel";
    }

    if (
      profession.includes("student") ||
      profession.includes("college")
    ) {
      return "College, Casual, Travel";
    }

    if (
      profession.includes("creative") ||
      profession.includes("designer")
    ) {
      return "Studio, Events, Social";
    }

    if (
      profession.includes("business") ||
      profession.includes("entrepreneur")
    ) {
      return "Meetings, Travel, Events";
    }

    return "Daily Wear, Events, Travel";
  }, [profile.profession]);

  /*
    Demo AI score.

    Later this can directly come from backend:
    profile.aiMatchScore
  */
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

      {/* ====================================================
          HERO SECTION
      ==================================================== */}

      <section className="hero dashboardHero">

        {/* LEFT CONTENT */}
        <motion.div
          className="heroLeft fadeUp"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="dashWelcomePill">
            <span className="liveDot"></span>

            <span>
              Welcome back • AI Stylist Active
            </span>
          </div>

          <h1 className="dashHeadline">
            Your Personal
            <br />

            <span className="goldText">
              Fashion Intelligence
            </span>
          </h1>

          <p className="heroSubtitle">
            Tailored specifically for your{" "}
            <strong>{profile.bodyType}</strong> body
            structure and{" "}
            <strong>{styleLabel}</strong> aesthetic.
          </p>

          {/* USER PROFILE TAGS */}

          <div className="profileTagsRow">
            <span className="pTag">
              <FiUser className="pTagIcon" />

              {profile.gender} ({profile.bodyType})
            </span>

            <span className="pTag">
              <FiTag className="pTagIcon" />

              {profile.skinToneName}
            </span>

            <span className="pTag">
              <FiCpu className="pTagIcon" />

              {profile.heightCm} cm
            </span>

            <span className="pTag">
              <FiCheckCircle className="pTagIcon" />

              {styleLabel}
            </span>
          </div>

          <div className="heroButtons">
            <button
              className="primaryBtn"
              onClick={() => navigate("/try-on")}
            >
              Virtual Try On

              <FiStar style={{ marginLeft: 8 }} />
            </button>

            <button
              className="secondaryBtn"
              onClick={() => navigate("/quiz")}
            >
              Update Profile

              <FiSliders style={{ marginLeft: 8 }} />
            </button>
          </div>
        </motion.div>

        {/* ====================================================
            RIGHT / PROFILE VISUAL SECTION
        ==================================================== */}

        <motion.div
          className="styleProfilePanel"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
        >

          {/* BACKGROUND GLOW */}
          <div className="profileBackgroundGlow"></div>

          <div className="profileOrbit orbitOne"></div>

          <div className="profileOrbit orbitTwo"></div>

          {/* ------------------------------------------------
              BODY TYPE
          ------------------------------------------------ */}

          <motion.div
            className="profileInfoCard bodyCard"
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ delay: 0.4 }}
          >
            <div className="profileCardIcon">
              <FiUser />
            </div>

            <div>
              <strong>
                {profile.bodyType} Body
              </strong>

              <span>
                {bodyProportion}
              </span>
            </div>
          </motion.div>

          {/* ------------------------------------------------
              SKIN TONE
          ------------------------------------------------ */}

          <motion.div
            className="profileInfoCard skinCard"
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ delay: 0.5 }}
          >
            <div className="profileCardIcon">
              <FiActivity />
            </div>

            <div>
              <strong>
                {profile.skinToneName}
              </strong>

              <span>
                Personalized Undertone
              </span>
            </div>
          </motion.div>

          {/* ------------------------------------------------
              HEIGHT
          ------------------------------------------------ */}

          <motion.div
            className="profileInfoCard heightCard"
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ delay: 0.6 }}
          >
            <div className="heightIcon">
              ↕
            </div>

            <div>
              <strong>
                {profile.heightCm} cm
              </strong>

              <span>
                Height
              </span>
            </div>
          </motion.div>

          {/* ------------------------------------------------
              STYLE
          ------------------------------------------------ */}

          <motion.div
            className="profileInfoCard styleCard"
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ delay: 0.7 }}
          >
            <div className="profileCardIcon">
              <FiAward />
            </div>

            <div>
              <strong>
                {styleLabel}
              </strong>

              <span>
                Timeless & Refined
              </span>
            </div>
          </motion.div>

          {/* CENTER BODY SILHOUETTE */}
          <div className="dashboardBodyVisual">
            <div className="bodyOuterRing"></div>
            <div className="bodyGlow"></div>

            <svg
              className="bodySilhouette"
              viewBox="0 0 240 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Hair bun */}
              <circle
                cx="120"
                cy="30"
                r="17"
                stroke="currentColor"
                strokeWidth="2"
              />

              <path
                d="
                  M95 57
                  C98 37 108 28 120 28
                  C135 28 144 41 145 58
                "
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Head */}
              <path
                d="
                  M91 69
                  C91 47 104 38 120 38
                  C137 38 149 49 149 70
                  L147 101
                  C145 123 134 137 120 137
                  C105 137 95 123 93 101
                  Z
                "
                fill="#faf4ec"
                stroke="currentColor"
                strokeWidth="2"
              />

              {/* Neck */}
              <path
                d="
                  M108 132
                  L108 153
                  C108 161 100 167 88 173

                  M132 132
                  L132 153
                  C132 161 140 167 152 173
                "
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Shoulders + outer body */}
              <path
                d="
                  M88 173
                  C72 178 63 185 58 201

                  C53 221 48 246 43 275
                  C38 304 32 327 31 339

                  C30 350 33 361 40 366
                  C44 369 49 367 48 362

                  C46 356 47 349 50 339
                  L68 279

                  C70 267 72 255 74 245

                  C74 277 72 299 69 319

                  C66 344 64 367 67 395
                "
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="
                  M152 173
                  C168 178 177 185 182 201

                  C187 221 192 246 197 275
                  C202 304 208 327 209 339

                  C210 350 207 361 200 366
                  C196 369 191 367 192 362

                  C194 356 193 349 190 339
                  L172 279

                  C170 267 168 255 166 245

                  C166 277 168 299 171 319

                  C174 344 176 367 173 395
                "
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Dress / body fill */}
              <path
                className="bodyShapeFill"
                d="
                  M88 173
                  C101 181 139 181 152 173

                  C157 199 160 220 160 241

                  C160 274 170 309 177 348

                  C161 361 143 367 120 367
                  C97 367 79 361 63 348

                  C70 309 80 274 80 241

                  C80 220 83 199 88 173
                  Z
                "
              />

              {/* Waist lines */}
              <path
                d="
                  M88 173
                  C94 206 89 235 84 263
                "
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <path
                d="
                  M152 173
                  C146 206 151 235 156 263
                "
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* ------------------------------------------------
              BEST FOR
          ------------------------------------------------ */}

          <motion.div
            className="profileInfoCard bestForCard"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{ delay: 0.8 }}
          >
            <div className="profileCardIcon">
              <FiBriefcase />
            </div>

            <div>
              <strong>
                Best For
              </strong>

              <span>
                {bestFor}
              </span>
            </div>
          </motion.div>

          {/* ------------------------------------------------
              AI MATCH SCORE
          ------------------------------------------------ */}

          <motion.div
            className="aiMatchCircle"
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.9,
              duration: 0.6,
            }}
          >
            <div className="matchInner">
              <span className="matchLabel">
                AI Match Score
              </span>

              <strong>
                {matchScore}%
              </strong>

              <span className="matchDescription">
                Style match confidence
              </span>

              <span className="matchInfo">
                ⓘ
              </span>
            </div>
          </motion.div>

          {/* DECORATIVE DOTS */}

          <span className="networkDot dot1"></span>
          <span className="networkDot dot2"></span>
          <span className="networkDot dot3"></span>
          <span className="networkDot dot4"></span>
          <span className="networkDot dot5"></span>

        </motion.div>
      </section>

      <FeatureCards />

      <BottomSection />
    </main>
  );
}