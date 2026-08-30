import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHeart,
  FiBookmark,
  FiAward,
  FiSettings,
  FiCheck,
  FiSliders,
  FiUser,
  FiLock,
  FiMail,
  FiLogOut,
  FiX,
  FiStar,
  FiLayers,
  FiShield,
} from "react-icons/fi";

import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";
import "./ProfilePage.css";

export default function ProfilePage() {
  const navigate = useNavigate();

  // State for Modals
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [successToast, setSuccessToast] = useState("");

  // User Profile & Body Preferences State (Loaded from localStorage or defaults)
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem("userStyleProfile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {
      gender: "Female",
      bodyType: "Hourglass",
      heightCm: 168,
      proportion: "Balanced Proportions",
      skinTone: "#E2B28B",
      skinToneName: "Golden Olive",
      profession: "Corporate / Executive",
      stylePreference: "Minimalist Luxury",
    };
  });

  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "";
  });
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem("userEmail") || "";
  });

  // Account Settings Form State
  const [accountForm, setAccountForm] = useState({
    email: localStorage.getItem("userEmail") || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Stats state loaded from backend
  const [stats, setStats] = useState({
    savedLooksCount: 24,
    styleMatchScore: 98,
    collectionsCount: 12
  });

  // Saved Looks loaded from backend
  const [savedLooksList, setSavedLooksList] = useState([
    { id: "look1", title: "Embroidered Lehenga", desc: "Shaadi Collection", img: lehengaImg },
    { id: "look2", title: "Designer Silk Saree", desc: "Festive Editorial", img: sareeImg },
    { id: "look3", title: "Anarkali Suit", desc: "Royal Drape", img: anarkaliImg },
  ]);

  // Temporary Edit State for Preferences Modal
  const [editProfile, setEditProfile] = useState(userProfile);

  // Sync edit state when modal opens
  useEffect(() => {
    if (isPreferencesOpen) {
      setEditProfile(userProfile);
    }
  }, [isPreferencesOpen, userProfile]);

  // Fetch profile details from backend on mount
  useEffect(() => {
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
        if (response.ok && data.user) {
          setUserName(data.user.name);
          setUserEmail(data.user.email);
          setAccountForm(prev => ({ ...prev, email: data.user.email }));
          if (data.user.styleProfile) {
            setUserProfile(data.user.styleProfile);
            localStorage.setItem("userStyleProfile", JSON.stringify(data.user.styleProfile));
          }
          if (data.user.stats) {
            setStats(data.user.stats);
          }
          if (data.user.savedLooks && data.user.savedLooks.length > 0) {
            const imageMap = {
              "Embroidered Lehenga": lehengaImg,
              "Designer Silk Saree": sareeImg,
              "Anarkali Suit": anarkaliImg
            };
            const mappedLooks = data.user.savedLooks.map((look, i) => ({
              id: look._id || `look-${i}`,
              title: look.title,
              desc: look.desc,
              img: imageMap[look.title] || lehengaImg
            }));
            setSavedLooksList(mappedLooks);
          }
          localStorage.setItem("userName", data.user.name);
          localStorage.setItem("userEmail", data.user.email);
        }
      } catch (error) {
        console.error("Error fetching profile from backend:", error);
      }
    };
    fetchProfile();
  }, []);

  // Handle Toast Notifications
  const triggerToast = (msg) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 3200);
  };

  // Save Preferences Handler
  const handleSavePreferences = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No authorization token found");
      
      const response = await fetch("http://localhost:5000/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(editProfile)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update style preferences");
      }

      setUserProfile(editProfile);
      localStorage.setItem("userStyleProfile", JSON.stringify(editProfile));
      setIsPreferencesOpen(false);
      triggerToast("Body type & style preferences updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Save Account Settings Handler
  const handleSaveAccount = async (e) => {
    e.preventDefault();
    if (accountForm.newPassword && accountForm.newPassword !== accountForm.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No authorization token found");

      const response = await fetch("http://localhost:5000/api/profile/account", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          email: accountForm.email,
          currentPassword: accountForm.currentPassword,
          newPassword: accountForm.newPassword || undefined
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update account credentials");
      }

      localStorage.setItem("userEmail", accountForm.email);
      setUserEmail(accountForm.email);
      setAccountForm((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
      triggerToast("Account credentials updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setIsLogoutOpen(false);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userStyleProfile");
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  // Options Data for Preferences Modal
  const skinToneOptions = [
    { name: "Fair Porcelain", hex: "#FCEBE6" },
    { name: "Light Medium", hex: "#F3D0B5" },
    { name: "Golden Olive", hex: "#E2B28B" },
    { name: "Rich Bronze", hex: "#C58C5A" },
    { name: "Deep Espresso", hex: "#6D4129" },
  ];

  const genderOptions = ["Female", "Male", "Non-Binary"];

  const bodyTypeOptions = [
    { id: "Hourglass", title: "Hourglass", desc: "Balanced bust & hips with defined waist" },
    { id: "Pear", title: "Pear", desc: "Hips wider than bust & shoulders" },
    { id: "Curvy", title: "Curvy", desc: "Full bust, hips & defined curves" },
    { id: "Rectangle", title: "Rectangle", desc: "Uniform bust, waist & hips alignment" },
  ];

  const styleOptions = [
    { id: "Minimalist Luxury", title: "Minimalist Luxury", desc: "Clean lines, neutral tones, premium tailoring" },
    { id: "Streetwear Edge", title: "Streetwear Edge", desc: "Bold graphics, relaxed fits, statement sneakers" },
    { id: "Classic Elegance", title: "Classic Elegance", desc: "Timeless silhouettes, refined coats" },
    { id: "Boho Chic", title: "Boho Chic", desc: "Flowing fabrics, warm earth tones, artistic patterns" },
  ];

  return (
    <div className="pageContainer profilePage">
      <div className="pageBackgroundGlow"></div>

      {/* Success Toast Notification */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            className="toastNotification"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <FiCheck className="toastCheck" /> {successToast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="profileWorkspace">
        
        {/* ===================================================
            HERO DASHBOARD HEADER
        =================================================== */}
        <motion.div 
          className="profileHeroCard glassCard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="heroProfileLeft">
            <div className="avatarWrapper">
              <div className="profileAvatar">{userName.charAt(0).toUpperCase()}</div>
              <div className="badgeIcon"><FiCheck /></div>
            </div>
            <div className="heroUserMetadata">
              <h2>{userName}</h2>
              <p className="heroUserEmail">{userEmail}</p>
              <div className="heroTierTags">
                <span className="membershipTag"><FiAward /> AI Styler Platinum</span>
                <span className="styleDnaMatchTag"><FiStar /> Premium styling algorithm</span>
              </div>
            </div>
          </div>
          
          <div className="heroProfileStats">
            <div className="statCard">
              <div className="statIconWrapper"><FiBookmark /></div>
              <div className="statValue">{stats.savedLooksCount}</div>
              <div className="statName">Saved Looks</div>
            </div>
            <div className="statCard">
              <div className="statIconWrapper"><FiStar /></div>
              <div className="statValue">{stats.styleMatchScore}%</div>
              <div className="statName">Style Match</div>
            </div>
            <div className="statCard">
              <div className="statIconWrapper"><FiLayers /></div>
              <div className="statValue">{stats.collectionsCount}</div>
              <div className="statName">Collections</div>
            </div>
          </div>
        </motion.div>

        {/* ===================================================
            GRID WORKSPACE
        =================================================== */}
        <div className="profileGrid">
          
          {/* LEFT COLUMN: STYLE DNA */}
          <div className="profileGridCol">
            
            {/* STYLE DNA CARD */}
            <motion.div 
              className="styleDnaCard glassCard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="dnaCardHeader">
                <h3><FiSliders /> Your Style DNA</h3>
                <button 
                  className="editDnaBtn" 
                  onClick={() => setIsPreferencesOpen(true)}
                >
                  <FiSliders /> Adjust DNA
                </button>
              </div>

              <div className="dnaGrid">
                <div className="dnaItem">
                  <span className="dnaLabel">Gender Silhouette</span>
                  <span className="dnaValue">{userProfile.gender}</span>
                </div>
                <div className="dnaItem">
                  <span className="dnaLabel">Body Shape</span>
                  <span className="dnaValue">{userProfile.bodyType}</span>
                </div>
                <div className="dnaItem">
                  <span className="dnaLabel">Height</span>
                  <span className="dnaValue">{userProfile.heightCm} cm</span>
                </div>
                <div className="dnaItem">
                  <span className="dnaLabel">Aesthetic Vibe</span>
                  <span className="dnaValue">{userProfile.stylePreference}</span>
                </div>
              </div>

              <div className="dnaSection">
                <h4>Skin Undertone Palette</h4>
                <div className="skinProfileBadge">
                  <span className="skinColorDot" style={{ background: userProfile.skinTone }} />
                  <div>
                    <strong className="skinColorName">{userProfile.skinToneName}</strong>
                    <span className="skinColorHex">{userProfile.skinTone}</span>
                  </div>
                </div>
              </div>

              <div className="dnaSection">
                <h4>Curated Color Range</h4>
                <p className="sectionDescription">Colors aligned with your undertone profile for maximum contrast and elegance.</p>
                <div className="colorPaletteRow">
                  {[
                    { name: "Vanilla Sand", hex: "#f0eae1" },
                    { name: "Soft Almond", hex: "#d6c3ae" },
                    { name: "Charcoal Dark", hex: "#383431" },
                    { name: "Warm Olive", hex: "#7e746b" },
                  ].map((colorItem) => (
                    <div className="paletteColorItem" key={colorItem.hex}>
                      <span className="paletteColorCircle" style={{ background: colorItem.hex }} />
                      <span className="paletteColorLabel">{colorItem.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            
          </div>

          {/* RIGHT COLUMN: ACCOUNT SETTINGS & PREFERENCES */}
          <div className="profileGridCol">
            
            {/* INLINE ACCOUNT SETTINGS */}
            <motion.div 
              className="accountSettingsCard glassCard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="dnaCardHeader">
                <h3><FiSettings /> Account Settings</h3>
                <span className="settingsSecureBadge"><FiShield /> Encrypted session</span>
              </div>

              <form onSubmit={handleSaveAccount} className="inlineSettingsForm">
                <div className="formFieldRow">
                  <div className="inputFieldGroup">
                    <label><FiMail /> Email Address</label>
                    <input
                      type="email"
                      required
                      value={accountForm.email}
                      onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                      placeholder="name@example.com"
                    />
                  </div>
                </div>

                <div className="formFieldRow dualFields">
                  <div className="inputFieldGroup">
                    <label><FiLock /> Current Password</label>
                    <input
                      type="password"
                      value={accountForm.currentPassword}
                      onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="inputFieldGroup">
                    <label><FiShield /> New Password</label>
                    <input
                      type="password"
                      value={accountForm.newPassword}
                      onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })}
                      placeholder="Enter new password"
                    />
                  </div>
                </div>

                <div className="formActions">
                  <button type="submit" className="saveSettingsBtn">
                    <FiCheck /> Update Account Settings
                  </button>
                  
                  <button 
                    type="button" 
                    className="logoutBtn"
                    onClick={() => setIsLogoutOpen(true)}
                  >
                    <FiLogOut /> Log Out
                  </button>
                </div>
              </form>
            </motion.div>

            {/* CURATED SHORTCUTS */}
            <motion.div 
              className="shortcutsCard glassCard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3>Get Started with Styla</h3>
              <p>Explore recommended features matching your custom parameters.</p>
              <div className="shortcutsActionsRow">
                <button onClick={() => navigate("/ai-stylist")} className="stylistShortcutBtn">
                  <FiHeart /> Launch AI Chat Stylist
                </button>
                <button onClick={() => navigate("/try-on")} className="tryOnShortcutBtn">
                  <FiSliders /> Open Virtual Try-On
                </button>
              </div>
            </motion.div>

          </div>

        </div>

        {/* ===================================================
            BOTTOM ROW: RECENT SAVED LOOKS (CAROUSEL GRID)
        =================================================== */}
        <motion.div 
          className="recentLooksCard glassCard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="recentLooksHeader">
            <div>
              <h3>Saved Style Looks</h3>
              <p>Your curated outfits generated and saved to your wardrobe.</p>
            </div>
            <button onClick={() => navigate("/outfits")} className="viewAllLooksBtn">
              View All Saved Looks
            </button>
          </div>

          <div className="looksThumbnailGrid">
            {savedLooksList.map((look) => (
              <div className="lookThumbnailCard" key={look.id}>
                <div className="lookThumbnailImage">
                  <img src={look.img} alt={look.title} />
                  <div className="lookThumbnailHover">
                    <button 
                      onClick={() => navigate("/try-on", { state: { selectedOutfit: { title: look.title, image: look.img } } })}
                      className="tryOnThumbnailBtn"
                    >
                      Virtual Try-On
                    </button>
                  </div>
                </div>
                <div className="lookThumbnailMeta">
                  <h4>{look.title}</h4>
                  <small>{look.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* ==========================================================================
         MODAL 1: EDIT BODY TYPE & STYLE PREFERENCES
         ========================================================================== */}
      <AnimatePresence>
        {isPreferencesOpen && (
          <div className="modalOverlay">
            <motion.div
              className="modalContainer glassCardModal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modalHeader">
                <div>
                  <h3><FiSliders /> Edit Body Type & Preferences</h3>
                  <p>Update your digital mannequin and styling AI algorithm parameters.</p>
                </div>
                <button className="closeModalBtn" onClick={() => setIsPreferencesOpen(false)}>
                  <FiX />
                </button>
              </div>

              <div className="modalBody">
                {/* Gender & Body Silhouette */}
                <div className="formSection">
                  <label className="formLabel">Gender Identity</label>
                  <div className="chipGroup">
                    {genderOptions.map((g) => (
                      <button
                        key={g}
                        className={`modalChip ${editProfile.gender === g ? "active" : ""}`}
                        onClick={() => setEditProfile({ ...editProfile, gender: g })}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body Type Selection */}
                <div className="formSection">
                  <label className="formLabel">Body Shape Silhouette</label>
                  <div className="optionsGrid">
                    {bodyTypeOptions.map((bt) => (
                      <div
                        key={bt.id}
                        className={`optionCard ${editProfile.bodyType === bt.id ? "active" : ""}`}
                        onClick={() => setEditProfile({ ...editProfile, bodyType: bt.id })}
                      >
                        <div className="optionSelectionIndicator">
                          <span className="indicatorDot" />
                        </div>
                        <div className="optionText">
                          <strong>{bt.title}</strong>
                          <small>{bt.desc}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Height Slider */}
                <div className="formSection">
                  <div className="labelFlex">
                    <label className="formLabel">Height (cm)</label>
                    <span className="valueTag">{editProfile.heightCm} cm</span>
                  </div>
                  <div className="rangeInputWrapper">
                    <input
                      type="range"
                      min="140"
                      max="210"
                      value={editProfile.heightCm}
                      onChange={(e) => setEditProfile({ ...editProfile, heightCm: Number(e.target.value) })}
                      className="modalRangeInput"
                    />
                    <div className="rangeTicks">
                      <span>140cm</span>
                      <span>175cm</span>
                      <span>210cm</span>
                    </div>
                  </div>
                </div>

                {/* Skin Tone Swatches */}
                <div className="formSection">
                  <label className="formLabel">Skin Tone & Undertone</label>
                  <div className="skinSwatchesRow">
                    {skinToneOptions.map((st) => (
                      <div
                        key={st.name}
                        className={`skinSwatchItem ${editProfile.skinToneName === st.name ? "active" : ""}`}
                        onClick={() => setEditProfile({ ...editProfile, skinTone: st.hex, skinToneName: st.name })}
                      >
                        <span className="swatchCircle" style={{ background: st.hex }} />
                        <span className="swatchLabel">{st.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Style Preferences */}
                <div className="formSection">
                  <label className="formLabel">Primary Style Aesthetic</label>
                  <div className="optionsGrid">
                    {styleOptions.map((so) => (
                      <div
                        key={so.id}
                        className={`optionCard ${editProfile.stylePreference === so.id ? "active" : ""}`}
                        onClick={() => setEditProfile({ ...editProfile, stylePreference: so.id })}
                      >
                        <div className="optionSelectionIndicator">
                          <span className="indicatorDot" />
                        </div>
                        <div className="optionText">
                          <strong>{so.title}</strong>
                          <small>{so.desc}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modalFooter">
                <button className="secondaryBtn" onClick={() => setIsPreferencesOpen(false)}>
                  Cancel
                </button>
                <button className="primaryBtn" onClick={handleSavePreferences}>
                  <FiCheck /> Save Preferences
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==========================================================================
         MODAL 3: LOGOUT CONFIRMATION
         ========================================================================== */}
      <AnimatePresence>
        {isLogoutOpen && (
          <div className="modalOverlay">
            <motion.div
              className="modalContainer logoutModal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="logoutIconCircle">
                <FiLogOut />
              </div>

              <h3>Confirm Log Out</h3>
              <p>Are you sure you want to log out of AI Styler? Your 3D digital wardrobe and style DNA will be safely waiting for you when you return.</p>

              <div className="logoutActions">
                <button className="secondaryBtn" onClick={() => setIsLogoutOpen(false)}>
                  Cancel
                </button>
                <button className="dangerConfirmBtn" onClick={handleLogout}>
                  Yes, Log Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
