import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiArrowUp,
  FiTrash2,
  FiEdit3,
  FiCheck,
  FiX,
  FiCpu,
  FiCalendar,
  FiDollarSign,
  FiSliders
} from "react-icons/fi";

import "./AIStylistPage.css";

// Asset Image Imports
import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";
import goldPendantImg from "../../assets/wishlist_gold_pendant.png";
import pointedHeelsImg from "../../assets/wishlist_pointed_heels.png";
import silkScarfImg from "../../assets/wardrobe_silk_scarf.png";
import ribbedKnitImg from "../../assets/wardrobe_ribbed_knit.png";
import satinDressImg from "../../assets/wishlist_satin_dress.png";

// Hanger Icon for Try-On button
const HangerIcon = () => (
  <svg
    width="14"
    height="14"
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

export default function AIStylistPage() {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  // Initial styling preferences
  const [preferences, setPreferences] = useState({
    occasion: "Wedding",
    budget: "Premium",
    style: "Elegant Traditional",
  });

  const [tempPrefs, setTempPrefs] = useState({ ...preferences });
  const [isEditingPreferences, setIsEditingPreferences] = useState(false);

  // Conversation history state
  const [messages, setMessages] = useState([
    {
      id: "init-1",
      sender: "user",
      text: "Hi Styla! I have a wedding to attend this weekend. Help me choose the perfect outfit.",
      time: "10:30 AM",
    },
    {
      id: "init-2",
      sender: "ai",
      text: "Congratulations! ✨ For a wedding, I recommend something elegant, festive and camera-ready. Here are some outfit ideas curated just for you.",
      time: "10:31 AM",
      outfits: [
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
      ],
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Scroll to bottom on updates
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Suggestions chips data
  const suggestionChips = [
    "Suggest a wedding outfit",
    "What goes with a red saree?",
    "Show me budget-friendly options",
  ];

  // Helper response builder
  const getAIResponse = (text, prefs) => {
    const query = text.toLowerCase();

    if (
      query.includes("wedding") ||
      query.includes("shaadi") ||
      query.includes("suggest a wedding outfit")
    ) {
      return {
        text: `Based on your style preference for a ${prefs.occasion} in a ${prefs.style} aesthetic, I recommend these premium bridal & guest options:`,
        outfits: [
          {
            id: Date.now() + 10,
            title: "Embroidered Lehenga",
            subtitle: "Blush Pink",
            tag: "Elegant",
            dotColor: "#e8b4b8",
            image: lehengaImg,
            isLiked: false,
          },
          {
            id: Date.now() + 11,
            title: "Silk Saree",
            subtitle: "Emerald Green",
            tag: "Royal",
            dotColor: "#2e6f40",
            image: sareeImg,
            isLiked: false,
          },
          {
            id: Date.now() + 12,
            title: "Anarkali Set",
            subtitle: "Ivory Gold",
            tag: "Graceful",
            dotColor: "#d4af37",
            image: anarkaliImg,
            isLiked: false,
          },
        ],
      };
    }

    if (
      query.includes("saree") ||
      query.includes("red saree") ||
      query.includes("what goes with a red saree")
    ) {
      return {
        text: "A red saree is a stunning classic! 💃 To elevate it, pair it with polished gold jewelry, a premium clutch, and champagne heels. Here is a curated styling capsule:",
        outfits: [
          {
            id: Date.now() + 20,
            title: "Gold Pendant",
            subtitle: "22K Gold Finish",
            tag: "Luxury Accent",
            dotColor: "#d4af37",
            image: goldPendantImg,
            isLiked: false,
          },
          {
            id: Date.now() + 21,
            title: "Pointed Heels",
            subtitle: "Champagne Gold",
            tag: "Footwear",
            dotColor: "#e0d5c1",
            image: pointedHeelsImg,
            isLiked: false,
          },
          {
            id: Date.now() + 22,
            title: "Silk Scarf / Shawl",
            subtitle: "Emerald Accent",
            tag: "Layering",
            dotColor: "#2e6f40",
            image: silkScarfImg,
            isLiked: false,
          },
        ],
      };
    }

    if (query.includes("budget") || query.includes("budget-friendly")) {
      return {
        text: `Here are budget-friendly recommendations matching your ${prefs.style} aesthetic. These pieces offer incredible versatility and luxury styling without the premium price tag:`,
        outfits: [
          {
            id: Date.now() + 30,
            title: "Ribbed Knit Top",
            subtitle: "Beige Cream",
            tag: "Minimalist",
            dotColor: "#d2b48c",
            image: ribbedKnitImg,
            isLiked: false,
          },
          {
            id: Date.now() + 31,
            title: "Satin Dress",
            subtitle: "Midnight Slip",
            tag: "Chic",
            dotColor: "#0f172a",
            image: satinDressImg,
            isLiked: false,
          },
          {
            id: Date.now() + 32,
            title: "Anarkali Set",
            subtitle: "Classic Ivory",
            tag: "Timeless",
            dotColor: "#d4af37",
            image: anarkaliImg,
            isLiked: false,
          },
        ],
      };
    }

    return {
      text: `Thanks for asking! As your AI Stylist (currently styling for a ${prefs.occasion} in a ${prefs.style} look with a ${prefs.budget} budget), I suggest incorporating neat lines, subtle gold highlights, and contrasting accessories. Try asking about a wedding outfit or red saree accessories!`,
      outfits: [],
    };
  };

  // Liking inline outfit items
  const toggleLike = (messageId, outfitId, e) => {
    e.stopPropagation();
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId && msg.outfits) {
          return {
            ...msg,
            outfits: msg.outfits.map((outfit) =>
              outfit.id === outfitId
                ? { ...outfit, isLiked: !outfit.isLiked }
                : outfit
            ),
          };
        }
        return msg;
      })
    );
  };

  // Navigating to try on page
  const handleTryOn = (item) => {
    navigate("/try-on", {
      state: {
        selectedOutfit: item,
      },
    });
  };

  // Handle messages submit
  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const responseData = getAIResponse(text, preferences);
      const aiMsg = {
        id: Date.now() + 1,
        sender: "ai",
        text: responseData.text,
        outfits: responseData.outfits,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  // Clear Chat history
  const clearChat = () => {
    setMessages([
      {
        id: "clear-init",
        sender: "ai",
        text: "Conversation cleared. Hello! I am Styla, your AI Stylist. Tell me what occasion or look you'd like to style today! ✨",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  // Preferences Change Submit
  const handlePreferenceSubmit = (e) => {
    e.preventDefault();
    setPreferences(tempPrefs);
    setIsEditingPreferences(false);

    // Append system message
    const sysMsg = {
      id: Date.now(),
      sender: "system",
      text: `Context updated! 🎯 Occasion: ${tempPrefs.occasion} | Budget: ${tempPrefs.budget} | Style: ${tempPrefs.style}`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, sysMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let filteredOutfits = [];
      let phrase = "";

      if (tempPrefs.occasion === "Wedding") {
        phrase = `I've custom-selected some luxury looks for your upcoming Wedding in a ${tempPrefs.style} styling:`;
        filteredOutfits = [
          {
            id: Date.now() + 40,
            title: "Embroidered Lehenga",
            subtitle: "Blush Pink",
            tag: "Wedding Peak",
            dotColor: "#e8b4b8",
            image: lehengaImg,
            isLiked: false,
          },
          {
            id: Date.now() + 41,
            title: "Silk Saree",
            subtitle: "Emerald Green",
            tag: "Royal Style",
            dotColor: "#2e6f40",
            image: sareeImg,
            isLiked: false,
          },
        ];
      } else if (tempPrefs.budget === "Budget-Friendly") {
        phrase = `Here are some highly versatile, budget-friendly picks matching a ${tempPrefs.style} look:`;
        filteredOutfits = [
          {
            id: Date.now() + 42,
            title: "Ribbed Knit Top",
            subtitle: "Beige Cream",
            tag: "Minimalist",
            dotColor: "#d2b48c",
            image: ribbedKnitImg,
            isLiked: false,
          },
          {
            id: Date.now() + 43,
            title: "Satin Dress",
            subtitle: "Midnight Slip",
            tag: "Chic",
            dotColor: "#0f172a",
            image: satinDressImg,
            isLiked: false,
          },
        ];
      } else {
        phrase = `I have updated your styling feed for ${tempPrefs.occasion} occasion, featuring a ${tempPrefs.style} vibe:`;
        filteredOutfits = [
          {
            id: Date.now() + 44,
            title: "Anarkali Set",
            subtitle: "Ivory Gold",
            tag: "Graceful",
            dotColor: "#d4af37",
            image: anarkaliImg,
            isLiked: false,
          },
          {
            id: Date.now() + 45,
            title: "Silk Saree",
            subtitle: "Emerald Green",
            tag: "Elegant",
            dotColor: "#2e6f40",
            image: sareeImg,
            isLiked: false,
          },
        ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: phrase,
          outfits: filteredOutfits,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="pageContainer aiStylistPage">
      <div className="pageBackgroundGlow"></div>

      <div className="chatbotWrapper">
        {/* ==========================================
            CHAT INTERFACE COLUMN
            ========================================== */}
        <div className="chatInterface">
          {/* 1. CHAT HEADER */}
          <header className="chatHeader glassCard">
            <div className="botIdentity">
              <div className="botAvatar">
                <span className="sparkle">✦</span>
              </div>
              <div className="botInfo">
                <h3>Styla</h3>
                <span className="botTag">
                  <FiCpu size={10} style={{ marginRight: "3px" }} />
                  AI Stylist
                </span>
              </div>
            </div>
            <button
              type="button"
              className="clearConversationBtn"
              onClick={clearChat}
              title="Clear Conversation"
            >
              <FiTrash2 size={15} />
              <span>New Chat</span>
            </button>
          </header>

          {/* 2. CHAT MESSAGE AREA */}
          <div className="chatMessageScrollArea">
            <div className="messagesContainer">
              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  if (msg.sender === "system") {
                    return (
                      <motion.div
                        key={msg.id}
                        className="systemMessageRow"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="systemTextBubble">{msg.text}</span>
                      </motion.div>
                    );
                  }

                  const isUser = msg.sender === "user";

                  return (
                    <motion.div
                      key={msg.id}
                      className={`chatMessageRow ${
                        isUser ? "userRow" : "aiRow"
                      }`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      {/* AI Avatar prefix */}
                      {!isUser && (
                        <div className="aiAvatarMini">
                          <span className="sparkle">✦</span>
                        </div>
                      )}

                      <div className="messageContentWrapper">
                        {/* Text bubble */}
                        <div
                          className={
                            isUser
                              ? "userMessageBubble"
                              : "aiMessageBubble glassCard"
                          }
                        >
                          <p>{msg.text}</p>
                          <span className="bubbleTime">{msg.time}</span>
                        </div>

                        {/* Rich Content - Inline Outfit Recommendations */}
                        {!isUser && msg.outfits && msg.outfits.length > 0 && (
                          <div className="inlineOutfitContainer">
                            <div className="inlineOutfitGrid">
                              {msg.outfits.map((item) => (
                                <div key={item.id} className="inlineOutfitCard">
                                  <div className="cardImgWrapper">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="cardImg"
                                    />
                                    <button
                                      type="button"
                                      className={`inlineHeartBtn ${
                                        item.isLiked ? "active" : ""
                                      }`}
                                      onClick={(e) =>
                                        toggleLike(msg.id, item.id, e)
                                      }
                                      aria-label="Save outfit"
                                    >
                                      <FiHeart
                                        fill={item.isLiked ? "#b99563" : "none"}
                                        color={
                                          item.isLiked ? "#b99563" : "#6b6b6b"
                                        }
                                        size={14}
                                      />
                                    </button>
                                  </div>

                                  <div className="cardInfo">
                                    <h4 className="cardTitle">{item.title}</h4>
                                    <span className="cardSub">
                                      {item.subtitle}
                                    </span>

                                    <div className="cardTagInfo">
                                      <span
                                        className="dot"
                                        style={{
                                          backgroundColor: item.dotColor,
                                        }}
                                      />
                                      <span className="tagName">
                                        {item.tag}
                                      </span>
                                    </div>

                                    <button
                                      type="button"
                                      className="inlineViewBtn"
                                      onClick={() => handleTryOn(item)}
                                    >
                                      <HangerIcon />
                                      <span>View</span>
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Animated Typing Indicator */}
              {isTyping && (
                <div className="chatMessageRow aiRow">
                  <div className="aiAvatarMini">
                    <span className="sparkle">✦</span>
                  </div>
                  <div className="typingIndicatorBubble glassCard">
                    <div className="typingDots">
                      <span className="dot" />
                      <span className="dot" />
                      <span className="dot" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* 3. INPUT AREA (FIXED BOTTOM OF CHAT COLUMN) */}
          <div className="chatInputWrapper glassCard">
            {/* Quick Suggestion Chips */}
            <div className="suggestionChipsContainer">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="suggestionChip"
                  onClick={() => sendMessage(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input form */}
            <form className="inputForm" onSubmit={handleSendSubmit}>
              <div className="inputControl">
                <span className="sparklePrefix">✦</span>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask Styla about outfits, occasions, or styling tips..."
                />
                <button
                  type="submit"
                  className="sendButton"
                  disabled={!inputText.trim()}
                  aria-label="Send message"
                >
                  <FiArrowUp size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ==========================================
            SIDEBAR CONTEXT PANEL (RIGHT COLUMN)
            ========================================== */}
        <aside className="contextSidebar glassCard">
          <div className="contextSidebarHeader">
            <h3>Styling Context</h3>
            <span className="contextSparkle">✦</span>
          </div>

          <p className="contextDescription">
            Styla curates and suggests clothes matching your current styling parameters.
          </p>

          <AnimatePresence mode="wait">
            {isEditingPreferences ? (
              <motion.form
                key="prefForm"
                className="preferenceForm"
                onSubmit={handlePreferenceSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="formField">
                  <label>Occasion</label>
                  <select
                    value={tempPrefs.occasion}
                    onChange={(e) =>
                      setTempPrefs({ ...tempPrefs, occasion: e.target.value })
                    }
                  >
                    <option value="Wedding">Wedding / Shaadi</option>
                    <option value="Festive">Festive / Celebration</option>
                    <option value="Casual">Casual Outfit</option>
                    <option value="Formal">Formal / Business</option>
                    <option value="Party">Night Out / Party</option>
                  </select>
                </div>

                <div className="formField">
                  <label>Budget Level</label>
                  <select
                    value={tempPrefs.budget}
                    onChange={(e) =>
                      setTempPrefs({ ...tempPrefs, budget: e.target.value })
                    }
                  >
                    <option value="Budget-Friendly">Budget-Friendly</option>
                    <option value="Mid-Range">Mid-Range</option>
                    <option value="Premium">Premium / Luxury</option>
                  </select>
                </div>

                <div className="formField">
                  <label>Style Aesthetic</label>
                  <select
                    value={tempPrefs.style}
                    onChange={(e) =>
                      setTempPrefs({ ...tempPrefs, style: e.target.value })
                    }
                  >
                    <option value="Elegant Traditional">Elegant Traditional</option>
                    <option value="Modern Indo-Western">Modern Indo-Western</option>
                    <option value="Minimalist Contemporary">Minimalist Contemporary</option>
                    <option value="Bold & Glamorous">Bold & Glamorous</option>
                  </select>
                </div>

                <div className="formActions">
                  <button type="submit" className="savePrefsBtn">
                    <FiCheck size={14} style={{ marginRight: "4px" }} />
                    Apply
                  </button>
                  <button
                    type="button"
                    className="cancelPrefsBtn"
                    onClick={() => setIsEditingPreferences(false)}
                  >
                    <FiX size={14} style={{ marginRight: "4px" }} />
                    Cancel
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="prefList"
                className="contextParamsList"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="prefChipRow">
                  <span className="prefLabel">
                    <FiCalendar size={12} style={{ marginRight: "6px", color: "var(--gold)" }} />
                    Occasion
                  </span>
                  <span className="prefValueChip">{preferences.occasion}</span>
                </div>

                <div className="prefChipRow">
                  <span className="prefLabel">
                    <FiDollarSign size={12} style={{ marginRight: "6px", color: "var(--gold)" }} />
                    Budget
                  </span>
                  <span className="prefValueChip">{preferences.budget}</span>
                </div>

                <div className="prefChipRow">
                  <span className="prefLabel">
                    <FiSliders size={12} style={{ marginRight: "6px", color: "var(--gold)" }} />
                    Style
                  </span>
                  <span className="prefValueChip">{preferences.style}</span>
                </div>

                <button
                  type="button"
                  className="updatePrefsLink"
                  onClick={() => {
                    setTempPrefs({ ...preferences });
                    setIsEditingPreferences(true);
                  }}
                >
                  <FiEdit3 size={13} style={{ marginRight: "5px" }} />
                  Update preferences
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}