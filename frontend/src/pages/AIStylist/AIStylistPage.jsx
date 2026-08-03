import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiChevronRight,
  FiArrowUp,
  FiUploadCloud,
} from "react-icons/fi";
import "./AIStylistPage.css";

// Asset Image Imports
import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";
import blazerImg from "../../assets/wishlist_blazer.png";
import dressImg from "../../assets/wishlist_satin_dress.png";

// Hanger Icon Component
const HangerIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3c0 .8.3 1.5.8 2L3 14v2h18v-2l-6.8-7c.5-.5.8-1.2.8-2a3 3 0 0 0-3-3z" />
  </svg>
);

// Top Picks Data for Shaadi
const SHAADI_TOP_PICKS = [
  {
    id: 1,
    title: "Embroidered Lehenga",
    subtitle: "Blush Pink",
    tag: "Elegant",
    dotColor: "#e8b4b8",
    image: lehengaImg,
    isLiked: false,
  },
  {
    id: 2,
    title: "Silk Saree",
    subtitle: "Emerald Green",
    tag: "Royal",
    dotColor: "#2e6f40",
    image: sareeImg,
    isLiked: false,
  },
  {
    id: 3,
    title: "Anarkali Set",
    subtitle: "Ivory Gold",
    tag: "Graceful",
    dotColor: "#d4af37",
    image: anarkaliImg,
    isLiked: false,
  },
];

// Style Suggestions List (Right Sidebar)
const STYLE_SUGGESTIONS = [
  {
    id: 1,
    title: "Minimal & Modern",
    desc: "Clean silhouettes with soft tones.",
    image: blazerImg,
  },
  {
    id: 2,
    title: "Royal & Traditional",
    desc: "Timeless ethnic looks for celebrations.",
    image: sareeImg,
  },
  {
    id: 3,
    title: "Elegant & Feminine",
    desc: "Graceful outfits with delicate details.",
    image: lehengaImg,
  },
  {
    id: 4,
    title: "Trendy & Chic",
    desc: "Contemporary styles that stand out.",
    image: dressImg,
  },
];

export default function AIStylistPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "user",
      text: "Hi Styler! I have a shaadi to attend this weekend. Help me choose the perfect outfit.",
      time: "10:30 AM",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [picks, setPicks] = useState(SHAADI_TOP_PICKS);

  // Toggle Heart Like
  const toggleLike = (id, e) => {
    e.stopPropagation();
    setPicks((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isLiked: !p.isLiked } : p))
    );
  };

  // Handle Send Message
  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: "user",
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate AI response after 800ms
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: "That sounds wonderful! Based on your style preferences, here are more tailored recommendations.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 800);
  };

  return (
    <div className="pageContainer aiStylistPage">
      <div className="pageBackgroundGlow"></div>

      {/* --------------------------------------------------------------------------
         MAIN CHAT CONTAINER & SIDEBAR LAYOUT
         -------------------------------------------------------------------------- */}
      <div className="stylistLayout">

        {/* LEFT & CENTER CHAT AREA */}
        <main className="chatMainArea">
          <div className="chatMessagesList">

            {/* User Message Bubble */}
            <motion.div
              className="chatMessageRow userRow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="userMessageBubble">
                <p>Hi Styler! I have a shaadi to attend this weekend. Help me choose the perfect outfit.</p>
                <div className="bubbleTime">
                  <span>10:30 AM</span>
                  <span className="checkMarks">✓✓</span>
                </div>
              </div>
            </motion.div>

            {/* AI Response Message Bubble */}
            <motion.div
              className="chatMessageRow aiRow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="aiAvatarMini">
                <span className="sparkle">✦</span>
              </div>

              <div className="aiMessageBubble glassCard">
                <p>
                  Congratulations! ✨
                  <br />
                  For a shaadi, I recommend something elegant, festive and camera-ready. Here are some outfit ideas curated just for you.
                </p>
                <span className="bubbleTime">10:31 AM</span>
              </div>
            </motion.div>

            {/* Interactive Carousel Card: Top Picks for Shaadi */}
            <motion.div
              className="topPicksCard glassCard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="topPicksHeader">
                <h3>Top Picks for Shaadi</h3>
                <div className="topPicksActions">
                  <button className="viewAllBtn">View All</button>
                  <button className="scrollNextBtn" aria-label="Next picks">
                    <FiChevronRight />
                  </button>
                </div>
              </div>

              {/* 3 Outfit Product Cards Row */}
              <div className="picksGrid">
                {picks.map((item) => (
                  <div key={item.id} className="pickCard">
                    <div className="pickImageWrapper">
                      <img src={item.image} alt={item.title} className="pickImg" />

                      <button
                        className={`heartFab ${item.isLiked ? "active" : ""}`}
                        onClick={(e) => toggleLike(item.id, e)}
                        aria-label="Save look"
                      >
                        <FiHeart fill={item.isLiked ? "#b99563" : "none"} color={item.isLiked ? "#b99563" : "#6b6b6b"} />
                      </button>
                    </div>

                    <div className="pickDetails">
                      <strong className="pickTitle">{item.title}</strong>
                      <small className="pickSub">{item.subtitle}</small>

                      <div className="pickTagRow">
                        <span className="dot" style={{ backgroundColor: item.dotColor }} />
                        <span className="tagName">{item.tag}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Follow-up Prompt Bubble */}
            <motion.div
              className="chatMessageRow aiRow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <div className="aiFollowUpBubble glassCard">
                <span>Would you like to try any of these on virtually?</span>
                <span className="bubbleTime">10:32 AM</span>
              </div>
            </motion.div>

            {/* Quick Action Chips Row */}
            <motion.div
              className="actionChipsRow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <button className="actionChipBtn primaryChip" onClick={() => navigate("/try-on")}>
                <HangerIcon /> Try them on me
              </button>

              <button className="actionChipBtn">
                👜 Show accessories
              </button>

              <button className="actionChipBtn">
                🎨 More color options
              </button>
            </motion.div>

          </div>

          {/* Bottom Fixed Input Bar */}
          <form className="inputBarWrapper" onSubmit={handleSend}>
            <div className="inputPill glassCard">
              <span className="inputSparkleIcon">✦</span>
              <input
                type="text"
                placeholder="Ask me anything about style..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button type="submit" className="sendBtn" aria-label="Send query">
                <FiArrowUp />
              </button>
            </div>
            <p className="inputSubtext">
              AI suggestions are personalized and may vary. Always trust your style.
            </p>
          </form>
        </main>

        {/* RIGHT SIDEBAR COLUMN: STYLE SUGGESTIONS & UPLOAD REFERENCE */}
        <aside className="stylistSidebar">
          {/* STYLE SUGGESTIONS Card */}
          <div className="suggestionsCard glassCard">
            <span className="sectionSubhead">
              <span className="sparkle">✦</span> STYLE SUGGESTIONS
            </span>

            <div className="suggestionsList">
              {STYLE_SUGGESTIONS.map((sug) => (
                <div key={sug.id} className="suggestionRowCard">
                  <div className="sugThumbWrapper">
                    <img src={sug.image} alt={sug.title} className="sugThumb" />
                  </div>
                  <div className="sugInfo">
                    <strong>{sug.title}</strong>
                    <p>{sug.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upload a Reference Card */}
          <div className="uploadCard glassCard">
            <div className="uploadDashedBox">
              <FiUploadCloud className="uploadIcon" />
            </div>

            <div className="uploadText">
              <strong>Upload a reference</strong>
              <p>Share a photo or outfit inspiration.</p>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}