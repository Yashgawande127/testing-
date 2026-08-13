import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FiHeart,
  FiChevronRight,
  FiArrowUp,
} from "react-icons/fi";

import "./AIStylistPage.css";

// Asset Image Imports
import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";


// =========================================================
// HANGER ICON
// =========================================================

const HangerIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a3 3 0 0 0-3 3c0 .8.3 1.5.8 2L3 14v2h18v-2l-6.8-7c.5-.5.8-1.2.8-2a3 3 0 0 0-3-3z" />
  </svg>
);


// =========================================================
// TOP PICKS DATA
// =========================================================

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


// =========================================================
// COMPONENT
// =========================================================

export default function AIStylistPage() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);

  const [inputText, setInputText] = useState("");

  const [picks, setPicks] = useState(SHAADI_TOP_PICKS);


  // =========================================================
  // TOGGLE WISHLIST
  // =========================================================

  const toggleLike = (id, e) => {
    e.stopPropagation();

    setPicks((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              isLiked: !item.isLiked,
            }
          : item
      )
    );
  };


  // =========================================================
  // TRY ON SELECTED OUTFIT
  // =========================================================

  const handleTryOn = (item) => {
    navigate("/try-on", {
      state: {
        selectedOutfit: item,
      },
    });
  };


  // =========================================================
  // SEND MESSAGE
  // =========================================================

  const handleSend = (e) => {
    e.preventDefault();

    const messageText = inputText.trim();

    if (!messageText) return;


    const newUserMessage = {
      id: Date.now(),
      sender: "user",
      text: messageText,

      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };


    setMessages((prev) => [
      ...prev,
      newUserMessage,
    ]);

    setInputText("");


    // Temporary AI response
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",

        text:
          "Based on your request, I’ve curated these outfit recommendations for you.",

        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };


      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);
    }, 800);
  };


  return (
    <div className="pageContainer aiStylistPage">

      <div className="pageBackgroundGlow"></div>


      {/* =====================================================
          MAIN LAYOUT
      ===================================================== */}

      <div className="stylistLayout">

        <main className="chatMainArea">

          <div className="chatMessagesList">


            {/* =================================================
                INITIAL USER MESSAGE
            ================================================= */}

            <motion.div
              className="chatMessageRow userRow"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
            >

              <div className="userMessageBubble">

                <p>
                  Hi Styler! I have a shaadi to attend
                  this weekend. Help me choose the
                  perfect outfit.
                </p>

                <div className="bubbleTime">

                  <span>
                    10:30 AM
                  </span>

                  <span className="checkMarks">
                    ✓✓
                  </span>

                </div>

              </div>

            </motion.div>


            {/* =================================================
                INITIAL AI RESPONSE
            ================================================= */}

            <motion.div
              className="chatMessageRow aiRow"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.15,
              }}
            >

              <div className="aiAvatarMini">

                <span className="sparkle">
                  ✦
                </span>

              </div>


              <div className="aiMessageBubble glassCard">

                <p>
                  Congratulations! ✨
                  <br />

                  For a shaadi, I recommend something
                  elegant, festive and camera-ready.

                  Here are some outfit ideas curated
                  just for you.
                </p>

                <span className="bubbleTime">
                  10:31 AM
                </span>

              </div>

            </motion.div>



            {/* =================================================
                IMAGE RESPONSE CARDS
            ================================================= */}

            <motion.div
              className="topPicksCard glassCard"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
            >

              {/* HEADER */}

              <div className="topPicksHeader">

                <h3>
                  Top Picks for Shaadi
                </h3>


                <div className="topPicksActions">

                  <button
                    type="button"
                    className="viewAllBtn"
                  >
                    View All
                  </button>


                  <button
                    type="button"
                    className="scrollNextBtn"
                    aria-label="Next picks"
                  >
                    <FiChevronRight />
                  </button>

                </div>

              </div>



              {/* =================================================
                  OUTFIT CARDS
              ================================================= */}

              <div className="picksGrid">

                {picks.map((item) => (

                  <div
                    key={item.id}
                    className="pickCard"
                  >

                    {/* IMAGE */}

                    <div className="pickImageWrapper">

                      <img
                        src={item.image}
                        alt={item.title}
                        className="pickImg"
                      />


                      {/* WISHLIST */}

                      <button
                        type="button"
                        className={`heartFab ${
                          item.isLiked
                            ? "active"
                            : ""
                        }`}
                        onClick={(e) =>
                          toggleLike(item.id, e)
                        }
                        aria-label="Save look"
                      >

                        <FiHeart
                          fill={
                            item.isLiked
                              ? "#b99563"
                              : "none"
                          }
                          color={
                            item.isLiked
                              ? "#b99563"
                              : "#6b6b6b"
                          }
                        />

                      </button>

                    </div>



                    {/* =================================================
                        CARD DETAILS
                    ================================================= */}

                    <div className="pickDetails">

                      <strong className="pickTitle">
                        {item.title}
                      </strong>


                      <small className="pickSub">
                        {item.subtitle}
                      </small>


                      <div className="pickTagRow">

                        <span
                          className="dot"
                          style={{
                            backgroundColor:
                              item.dotColor,
                          }}
                        />


                        <span className="tagName">
                          {item.tag}
                        </span>

                      </div>



                      {/* =============================================
                          TRY THEM ON ME
                      ============================================= */}

                      <button
                        type="button"
                        className="cardTryOnBtn"
                        onClick={() =>
                          handleTryOn(item)
                        }
                      >

                        <HangerIcon />

                        <span>
                          Try them on me
                        </span>

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </motion.div>



            {/* =================================================
                RESPONSE ACTIONS
                TRY ON REMOVED FROM HERE
            ================================================= */}

            <motion.div
              className="actionChipsRow"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.5,
              }}
            >

              <button
                type="button"
                className="actionChipBtn"
              >
                👜 Show accessories
              </button>


              <button
                type="button"
                className="actionChipBtn"
              >
                🎨 More color options
              </button>

            </motion.div>



            {/* =================================================
                DYNAMIC CHAT MESSAGES
            ================================================= */}

            {messages.map((msg) => (

              <motion.div
                key={msg.id}
                className={`chatMessageRow ${
                  msg.sender === "user"
                    ? "userRow"
                    : "aiRow"
                }`}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
              >

                {/* AI AVATAR */}

                {msg.sender === "ai" && (

                  <div className="aiAvatarMini">

                    <span className="sparkle">
                      ✦
                    </span>

                  </div>

                )}


                {/* MESSAGE */}

                <div
                  className={
                    msg.sender === "user"
                      ? "userMessageBubble"
                      : "aiMessageBubble glassCard"
                  }
                >

                  <p>
                    {msg.text}
                  </p>


                  <span className="bubbleTime">
                    {msg.time}
                  </span>

                </div>

              </motion.div>

            ))}

          </div>



          {/* =====================================================
              INPUT BAR
          ===================================================== */}

          <form
            className="inputBarWrapper"
            onSubmit={handleSend}
          >

            <div className="inputPill glassCard">

              <span className="inputSparkleIcon">
                ✦
              </span>


              <input
                type="text"
                placeholder="Ask me anything about style..."
                value={inputText}
                onChange={(e) =>
                  setInputText(e.target.value)
                }
              />


              <button
                type="submit"
                className="sendBtn"
                aria-label="Send query"
              >

                <FiArrowUp />

              </button>

            </div>


            <p className="inputSubtext">
              AI suggestions are personalized and may
              vary. Always trust your style.
            </p>

          </form>

        </main>

      </div>

    </div>
  );
}