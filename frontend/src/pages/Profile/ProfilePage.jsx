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
  FiScissors,
  FiBriefcase,
  FiLayers,
  FiStar,
  FiShield,
} from "react-icons/fi";
import "./ProfilePage.css";

export default function ProfilePage() {
  const navigate = useNavigate();

  // State for Modals
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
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

  // Account Settings Form State
  const [accountForm, setAccountForm] = useState({
    email: "sakshi@aistyler.com",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Temporary Edit State for Preferences Modal
  const [editProfile, setEditProfile] = useState(userProfile);

  // Sync edit state when modal opens
  useEffect(() => {
    if (isPreferencesOpen) {
      setEditProfile(userProfile);
    }
  }, [isPreferencesOpen, userProfile]);

  // Handle Toast Notifications
  const triggerToast = (msg) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 3200);
  };

  // Save Preferences Handler
  const handleSavePreferences = () => {
    setUserProfile(editProfile);
    localStorage.setItem("userStyleProfile", JSON.stringify(editProfile));
    setIsPreferencesOpen(false);
    triggerToast("Body type & style preferences updated successfully!");
  };

  // Save Account Settings Handler
  const handleSaveAccount = (e) => {
    e.preventDefault();
    if (accountForm.newPassword && accountForm.newPassword !== accountForm.confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    setIsAccountOpen(false);
    setAccountForm((prev) => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
    triggerToast("Account settings updated successfully!");
  };

  // Logout Handler
  const handleLogout = () => {
    setIsLogoutOpen(false);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userStyleProfile");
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

      <div className="profileLayout">
        {/* Left Column: User Profile Card */}
        <motion.div
          className="profileCard glassCard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="avatarWrapper">
            <div className="profileAvatar">S</div>
            <div className="badgeIcon"><FiCheck /></div>
          </div>

          <h2>Sakshi</h2>
          <p className="membershipTag"><FiAward /> AI Styler Platinum Member</p>

          <div className="profileStats">
            <div className="statBox">
              <strong>24</strong>
              <small>Saved Looks</small>
            </div>
            <div className="statBox">
              <strong>98%</strong>
              <small>Style Match</small>
            </div>
            <div className="statBox">
              <strong>12</strong>
              <small>Collections</small>
            </div>
          </div>

          {/* Quick Account Actions */}
          <div className="accountActionsCol">
            <button
              className="actionBtn secondary"
              onClick={() => setIsPreferencesOpen(true)}
            >
              <FiSliders /> Edit Body Type & DNA
            </button>

            <button
              className="actionBtn secondary"
              onClick={() => setIsAccountOpen(true)}
            >
              <FiSettings /> Account Settings
            </button>

            <button
              className="actionBtn danger"
              onClick={() => setIsLogoutOpen(true)}
            >
              <FiLogOut /> Log Out
            </button>
          </div>
        </motion.div>

        {/* Right Column: Style Preferences & DNA Display Card */}
        <motion.div
          className="preferencesCard glassCard"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="prefCardHeader">
            <h3><FiSettings /> Style Preferences & DNA</h3>
            <button
              className="editHeaderBtn"
              onClick={() => setIsPreferencesOpen(true)}
            >
              <FiSliders /> Edit
            </button>
          </div>

          <div className="prefGroup">
            <h4>Gender & Body Silhouette</h4>
            <div className="prefBadgeRow">
              <span className="prefPill">{userProfile.gender}</span>
              <span className="prefPill">{userProfile.bodyType} Body Shape</span>
              <span className="prefPill">{userProfile.heightCm} cm</span>
            </div>
          </div>

          {/* Skin Tone Profile */}
          <div className="prefGroup">
            <h4>Skin Tone & Undertone</h4>
            <div className="skinToneBadge">
              <span className="skinDot" style={{ background: userProfile.skinTone }} />
              <span>{userProfile.skinToneName}</span>
            </div>
          </div>

          {/* Style Preference */}
          <div className="prefGroup">
            <h4>Primary Style Preference</h4>
            <div className="stylePrefBadge">
              <FiSliders />
              <span>{userProfile.stylePreference}</span>
            </div>
          </div>

          <div className="prefGroup">
            <h4>Curated Color Palette</h4>
            <div className="colorPalette">
              <div className="color" style={{ background: "#f0eae1" }} />
              <div className="color" style={{ background: "#d6c3ae" }} />
              <div className="color" style={{ background: "#383431" }} />
              <div className="color" style={{ background: "#7e746b" }} />
            </div>
          </div>

          <div className="prefGroup">
            <h4>Quick Shortcuts</h4>
            <div className="linkButtons">
              <button onClick={() => navigate("/outfits")} className="secondaryBtn"><FiBookmark /> Saved Looks</button>
              <button onClick={() => navigate("/ai-stylist")} className="primaryBtn"><FiHeart /> Get New Styling</button>
            </div>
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
                        <strong>{bt.title}</strong>
                        <small>{bt.desc}</small>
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
                  <input
                    type="range"
                    min="140"
                    max="210"
                    value={editProfile.heightCm}
                    onChange={(e) => setEditProfile({ ...editProfile, heightCm: Number(e.target.value) })}
                    className="modalRangeInput"
                  />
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
                        <small>{st.name}</small>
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
                        <strong>{so.title}</strong>
                        <small>{so.desc}</small>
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
         MODAL 2: ACCOUNT SETTINGS
         ========================================================================== */}
      <AnimatePresence>
        {isAccountOpen && (
          <div className="modalOverlay">
            <motion.div
              className="modalContainer glassCardModal smallModal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modalHeader">
                <div>
                  <h3><FiSettings /> Account Settings</h3>
                  <p>Manage your account credentials and password.</p>
                </div>
                <button className="closeModalBtn" onClick={() => setIsAccountOpen(false)}>
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleSaveAccount} className="modalBody">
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

                <div className="inputFieldGroup">
                  <label><FiLock /> Current Password</label>
                  <input
                    type="password"
                    required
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
                    placeholder="Enter new password (optional)"
                  />
                </div>

                <div className="inputFieldGroup">
                  <label><FiShield /> Confirm New Password</label>
                  <input
                    type="password"
                    value={accountForm.confirmPassword}
                    onChange={(e) => setAccountForm({ ...accountForm, confirmPassword: e.target.value })}
                    placeholder="Re-enter new password"
                  />
                </div>

                <div className="modalFooter">
                  <button type="button" className="secondaryBtn" onClick={() => setIsAccountOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="primaryBtn">
                    <FiCheck /> Update Account
                  </button>
                </div>
              </form>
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
