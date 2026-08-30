import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowLeft,
  FiCheck,
  FiUploadCloud,
  FiUser,
  FiStar,
  FiScissors,
  FiBriefcase,
  FiLayers
} from "react-icons/fi";
import showcaseImg from "../../assets/fashion_ai_login_stage.png";
import "./OnboardingWizard.css";

export default function OnboardingWizard({ userEmail = "", onComplete }) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isFinishing, setIsFinishing] = useState(false);

  // User Profile State collected across 4 steps
  const [profileData, setProfileData] = useState({
    // Step 1: Body Type & Gender
    gender: "Female",
    bodyType: "Hourglass",

    // Step 2: Height & Body Proportion
    heightCm: 168,
    heightCategory: "Average",
    proportion: "Balanced Proportions",

    // Step 3: Skin Tone & Full Body Image
    skinTone: "#F3D0B5",
    skinToneName: "Light Medium",
    bodyImage: null,
    previewImage: showcaseImg,

    // Step 4: Preference of Styling & Profession
    profession: "Corporate / Executive",
    stylePreference: "Minimalist Luxury",
  });

  const skinToneOptions = [
    { name: "Fair Porcelain", hex: "#FCEBE6" },
    { name: "Light Medium", hex: "#F3D0B5" },
    { name: "Golden Olive", hex: "#E2B28B" },
    { name: "Rich Bronze", hex: "#C58C5A" },
    { name: "Deep Espresso", hex: "#6D4129" },
  ];

  const genderOptions = [
    { id: "Female", label: "Female", icon: "♀" },
    { id: "Male", label: "Male", icon: "♂" },
    { id: "Non-Binary", label: "Non-Binary / Unisex", icon: "⚥" },
  ];

  const bodyTypeOptions = [
    { id: "Hourglass", title: "Hourglass / Athletic", desc: "Balanced bust & hips with defined waist" },
    { id: "Pear", title: "Pear / Slim", desc: "Hips wider than bust & shoulders" },
    { id: "Curvy", title: "Curvy / Plus", desc: "Full bust, hips & beautiful curves" },
    { id: "Rectangle", title: "Rectangle / Straight", desc: "Uniform bust, waist & hips alignment" },
  ];

  const proportionOptions = [
    { id: "Balanced Proportions", title: "Balanced Proportions", desc: "Equal torso and leg length ratio" },
    { id: "Long Torso", title: "Long Torso / Short Legs", desc: "Longer midsection with shorter legs" },
    { id: "Long Legs", title: "Long Legs / Short Torso", desc: "High waistline with elongated legs" },
    { id: "Broad Shoulders", title: "Broad Shoulders", desc: "Shoulders wider than lower body" },
  ];

  const professionOptions = [
    { id: "Corporate / Executive", title: "Corporate / Executive", icon: <FiBriefcase /> },
    { id: "Creative / Designer", title: "Creative / Designer", icon: <FiScissors /> },
    { id: "Casual / Tech", title: "Casual / Tech", icon: <FiLayers /> },
    { id: "Student / Campus", title: "Student / Campus", icon: <FiUser /> },
    { id: "Glamour / Events", title: "Glamour & Events", icon: <FiStar /> },
  ];

  const styleOptions = [
    { id: "Minimalist Luxury", title: "Minimalist Luxury", desc: "Clean lines, neutral tones, premium tailoring" },
    { id: "Streetwear Edge", title: "Streetwear Edge", desc: "Bold graphics, relaxed fits, statement sneakers" },
    { id: "Classic Elegance", title: "Classic Elegance", desc: "Timeless silhouettes, refined coats, polished accessories" },
    { id: "Boho Chic", title: "Boho Chic", desc: "Flowing fabrics, warm earth tones, artistic patterns" },
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData({ ...profileData, bodyImage: file, previewImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = async () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Trigger Card 4 Finishing Animation "Let's style together ✦"
      setIsFinishing(true);
      
      // Save profile data to localStorage for Dashboard personalization
      localStorage.setItem("userStyleProfile", JSON.stringify(profileData));
      localStorage.setItem("isAuthenticated", "true");

      // Sync with backend API
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const { bodyImage, ...apiPayload } = profileData;
          const response = await fetch("http://localhost:5000/api/profile", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(apiPayload)
          });

          if (!response.ok) {
            console.error("Failed to sync onboarding style profile to backend database.");
          } else {
            const data = await response.json();
            // Update local storage with the response user data if needed
            if (data.user && data.user.styleProfile) {
              localStorage.setItem("userStyleProfile", JSON.stringify(data.user.styleProfile));
            }
          }
        }
      } catch (error) {
        console.error("Error syncing profile with backend:", error);
      }

      setTimeout(() => {
        if (onComplete) onComplete(profileData);
        navigate("/dashboard");
      }, 2600);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wizardModalOverlay">
      <AnimatePresence>
        {isFinishing && (
          <motion.div
            className="finishAnimationOverlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glowSparkleCircle"></div>
            <motion.div
              className="finishTextContent"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="goldSparkleIcon">✦</div>
              <h2 className="finishHeadline">Let's style together</h2>
              <p className="finishSubtext">
                Crafting your personalized 3D fashion universe...
              </p>
              <div className="finishProgressBar">
                <motion.div
                  className="finishProgressFill"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="wizardCard">
        {/* Step Indicator Header */}
        <div className="wizardHeader">
          <div className="wizardBrand">
            <svg className="wizardMonogram" viewBox="0 0 40 40" fill="none">
              <path d="M20 4L7 34H13.5L16.5 26H23.5L26.5 34H33L20 4ZM18.5 20.5L20 15L21.5 20.5H18.5Z" fill="#C8A47E"/>
            </svg>
            <span>STYLE PROFILE SETUP</span>
          </div>

          <div className="wizardStepInfo">
            <span className="stepBadge">Step {currentStep} of 4</span>
            <div className="stepTrack">
              <div
                className="stepFill"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Dynamic Card Content */}
        <div className="wizardBody">
          <AnimatePresence mode="wait">
            {/* ================= CARD 1: BODY TYPE & GENDER ================= */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="stepContent"
              >
                <h3 className="cardTitle">Select Your Gender &amp; Body Type</h3>
                <p className="cardSubtitle">
                  This helps our AI calibrate tailor-made 3D silhouettes for your measurements.
                </p>

                {/* Gender Selector */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Gender Preference</label>
                  <div className="genderGrid">
                    {genderOptions.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={`genderCard ${profileData.gender === g.id ? "active" : ""}`}
                        onClick={() => setProfileData({ ...profileData, gender: g.id })}
                      >
                        <span className="genderSymbol">{g.icon}</span>
                        <span className="genderLabel">{g.label}</span>
                        {profileData.gender === g.id && <FiCheck className="cardCheck" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body Type Selector */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Body Shape &amp; Structure</label>
                  <div className="optionGrid">
                    {bodyTypeOptions.map((bt) => (
                      <div
                        key={bt.id}
                        className={`selectionTile ${profileData.bodyType === bt.id ? "active" : ""}`}
                        onClick={() => setProfileData({ ...profileData, bodyType: bt.id })}
                      >
                        <div className="tileHeader">
                          <h4 className="tileTitle">{bt.title}</h4>
                          {profileData.bodyType === bt.id && <FiCheck className="tileCheck" />}
                        </div>
                        <p className="tileDesc">{bt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ================= CARD 2: HEIGHT & BODY PROPORTION ================= */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="stepContent"
              >
                <h3 className="cardTitle">Height &amp; Body Proportions</h3>
                <p className="cardSubtitle">
                  Precise proportion mapping allows our AI to adjust garment lengths and drape.
                </p>

                {/* Height Interactive Slider */}
                <div className="sectionBlock">
                  <div className="sliderHeader">
                    <label className="sectionLabel">Height Specification</label>
                    <span className="heightVal">
                      {profileData.heightCm} cm ({Math.floor(profileData.heightCm / 30.48)}'
                      {Math.round((profileData.heightCm % 30.48) / 2.54)}")
                    </span>
                  </div>

                  <input
                    type="range"
                    min="145"
                    max="205"
                    value={profileData.heightCm}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      let cat = "Average";
                      if (val < 162) cat = "Petite";
                      else if (val > 175) cat = "Tall";
                      setProfileData({ ...profileData, heightCm: val, heightCategory: cat });
                    }}
                    className="heightSlider"
                  />

                  <div className="heightCategoryBadges">
                    <span className={`catBadge ${profileData.heightCategory === "Petite" ? "active" : ""}`}>
                      Petite (&lt; 162 cm)
                    </span>
                    <span className={`catBadge ${profileData.heightCategory === "Average" ? "active" : ""}`}>
                      Average (163 - 175 cm)
                    </span>
                    <span className={`catBadge ${profileData.heightCategory === "Tall" ? "active" : ""}`}>
                      Tall (&gt; 175 cm)
                    </span>
                  </div>
                </div>

                {/* Body Proportion Selector */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Proportion Balance</label>
                  <div className="optionGrid">
                    {proportionOptions.map((prop) => (
                      <div
                        key={prop.id}
                        className={`selectionTile ${profileData.proportion === prop.id ? "active" : ""}`}
                        onClick={() => setProfileData({ ...profileData, proportion: prop.id })}
                      >
                        <div className="tileHeader">
                          <h4 className="tileTitle">{prop.title}</h4>
                          {profileData.proportion === prop.id && <FiCheck className="tileCheck" />}
                        </div>
                        <p className="tileDesc">{prop.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ================= CARD 3: SKIN TONE & FULL BODY IMAGE ================= */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="stepContent"
              >
                <h3 className="cardTitle">Skin Tone &amp; Full Body Visual</h3>
                <p className="cardSubtitle">
                  Match color palettes to your complexion and upload a full-body photo for 3D try-on.
                </p>

                {/* Skin Tone Selector */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Select Complexion</label>
                  <div className="skinToneRow">
                    {skinToneOptions.map((st) => (
                      <button
                        key={st.name}
                        type="button"
                        className={`skinCircle ${profileData.skinToneName === st.name ? "active" : ""}`}
                        style={{ backgroundColor: st.hex }}
                        onClick={() =>
                          setProfileData({ ...profileData, skinTone: st.hex, skinToneName: st.name })
                        }
                        title={st.name}
                      >
                        {profileData.skinToneName === st.name && <FiCheck className="skinCheck" />}
                      </button>
                    ))}
                  </div>
                  <p className="selectedSkinLabel">Selected: <span>{profileData.skinToneName}</span></p>
                </div>

                {/* Full Body Upload & Preview */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Full Body Photo / 3D Model Silhouette</label>
                  <div className="uploadContainer">
                    <div className="previewBox">
                      <img src={profileData.previewImage} alt="Body Preview" className="previewImg" />
                      <div className="previewTag">3D Avatar Preview</div>
                    </div>

                    <div className="uploadActionBox">
                      <input
                        type="file"
                        accept="image/*"
                        id="fullBodyUpload"
                        className="fileInput"
                        onChange={handleImageUpload}
                      />
                      <label htmlFor="fullBodyUpload" className="uploadBtn">
                        <FiUploadCloud className="uploadIcon" />
                        <span>Upload Your Full Body Photo</span>
                      </label>
                      <p className="uploadHint">
                        Supported formats: JPG, PNG, WEBP. Your photo is encrypted &amp; private.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ================= CARD 4: STYLING & PROFESSION ================= */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="stepContent"
              >
                <h3 className="cardTitle">Profession &amp; Styling Preference</h3>
                <p className="cardSubtitle">
                  Choose your daily environment and aesthetic style preference for AI styling recommendations.
                </p>

                {/* Profession / Lifestyle */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Profession &amp; Lifestyle</label>
                  <div className="professionGrid">
                    {professionOptions.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`profCard ${profileData.profession === p.id ? "active" : ""}`}
                        onClick={() => setProfileData({ ...profileData, profession: p.id })}
                      >
                        <span className="profIcon">{p.icon}</span>
                        <span className="profTitle">{p.title}</span>
                        {profileData.profession === p.id && <FiCheck className="cardCheck" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style Aesthetic */}
                <div className="sectionBlock">
                  <label className="sectionLabel">Preferred Aesthetic Style</label>
                  <div className="optionGrid">
                    {styleOptions.map((s) => (
                      <div
                        key={s.id}
                        className={`selectionTile ${profileData.stylePreference === s.id ? "active" : ""}`}
                        onClick={() => setProfileData({ ...profileData, stylePreference: s.id })}
                      >
                        <div className="tileHeader">
                          <h4 className="tileTitle">{s.title}</h4>
                          {profileData.stylePreference === s.id && <FiCheck className="tileCheck" />}
                        </div>
                        <p className="tileDesc">{s.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Footer Controls */}
        <div className="wizardFooter">
          {currentStep > 1 ? (
            <button type="button" className="backBtn" onClick={handleBack}>
              <FiArrowLeft /> Back
            </button>
          ) : (
            <div></div>
          )}

          <button type="button" className="nextBtn" onClick={handleNext}>
            <span>{currentStep === 4 ? "Complete & Style" : "Next Step"}</span>
            <FiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
