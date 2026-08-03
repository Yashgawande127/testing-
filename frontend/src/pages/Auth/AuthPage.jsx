import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiGlobe,
  FiChevronDown,
  FiCheck,
  FiX
} from "react-icons/fi";
import showcaseImg from "../../assets/fashion_ai_login_stage.png";
import OnboardingWizard from "../../components/Onboarding/OnboardingWizard";
import "./AuthPage.css";

export default function AuthPage({ initialMode = "login" }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine mode based on route or prop
  const isSignUpRoute = location.pathname === "/signup";
  const [isSignUp, setIsSignUp] = useState(isSignUpRoute || initialMode === "signup");
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    setIsSignUp(location.pathname === "/signup");
  }, [location.pathname]);

  const [showPassword, setShowPassword] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [notification, setNotification] = useState(null);

  const languages = [
    { code: "EN", name: "English" },
    { code: "FR", name: "Français" },
    { code: "ES", name: "Español" },
    { code: "DE", name: "Deutsch" },
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleToggleMode = () => {
    const nextMode = !isSignUp;
    setIsSignUp(nextMode);
    navigate(nextMode ? "/signup" : "/login", { replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (isSignUp && !formData.name)) {
      setNotification({ type: "error", message: "Please complete all required fields." });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setNotification({
      type: "success",
      message: isSignUp ? "Account created! Starting style setup..." : "Signed in! Starting style setup...",
    });

    setTimeout(() => {
      setNotification(null);
      setShowOnboarding(true);
    }, 600);
  };

  return (
    <div className="authPageContainer">
      {/* Soft Background Accent Lighting */}
      <div className="bgGlowBlob glowTopLeft"></div>
      <div className="bgGlowBlob glowBottomRight"></div>

      {/* Top Close / Return to Store Button */}
      <button className="authCloseBtn" onClick={() => navigate("/")} title="Back to Home">
        <FiX />
      </button>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            className={`authNotification ${notification.type}`}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Luxury Frame Card */}
      <div className="authCard">
        {/* LEFT PANEL: HERO & STAGE VISUALS */}
        <div className="authShowcasePanel">
          {/* Subtle Organic Curved Backdrop Line */}
          <svg className="bgCurveSvg" viewBox="0 0 500 800" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M380 -50 C480 200, 420 500, 520 850"
              stroke="rgba(215, 192, 168, 0.45)"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          {/* Top Brand Header */}
          <div className="authLogoWrapper">
            <svg className="authMonogram" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4L7 34H13.5L16.5 26H23.5L26.5 34H33L20 4ZM18.5 20.5L20 15L21.5 20.5H18.5Z" fill="#C8A47E"/>
              <path d="M11.5 22H28.5" stroke="#C8A47E" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            <span className="authLogoText">AI STYLER</span>
          </div>

          {/* Main Headline & Subtitle */}
          <div className="authShowcaseText">
            <h1 className="authHeadline">
              Your Style. <br />
              Redefined by <span className="goldText">AI.</span>
            </h1>
            <p className="authSubtext">
              Virtual try-on. Personal styling. <br />
              Looks that fit you, perfectly.
            </p>
          </div>

          {/* Center 3D Stage Visual & Floating Glass Icons */}
          <div className="authStageContainer">
            <img
              src={showcaseImg}
              alt="AI Styler Luxury Display"
              className="authStageImage"
            />

            {/* Floating Glass Tile 1: Dress */}
            <motion.div
              className="glassTile tileTopLeft"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="tileIcon">
                <path d="M8 2L10 6H14L16 2L20 7L17 22H7L4 7L8 2Z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>

            {/* Floating Glass Tile 2: Sparkle */}
            <motion.div
              className="glassTile tileTopRight"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="tileIcon">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </motion.div>

            {/* Floating Glass Tile 3: Hanger */}
            <motion.div
              className="glassTile tileRightMid"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="tileIcon">
                <path d="M12 6C10.8954 6 10 5.10457 10 4C10 2.89543 10.8954 2 12 2C13.1046 2 14 2.89543 14 4C14 4.7 13.6 5.3 13 5.7L12 6ZM12 6L2 13.5V16L12 11.5L22 16V13.5L12 6Z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </div>

          {/* Bottom Floating Intelligence Glass Pill */}
          <div className="authBottomFeatureCard">
            <div className="featureStarCircle">
              <span className="starSparkle">✦</span>
            </div>
            <div className="featureText">
              <h4 className="featureTitle">AI-Powered Style Intelligence</h4>
              <p className="featureDesc">
                Get personalized outfit ideas, try virtually &amp; shop with confidence.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: DARK FORM CONTAINER */}
        <div className="authFormPanel">
          {/* Top Language Switcher */}
          <div className="langSelectorWrapper">
            <button
              className="langButton"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              type="button"
            >
              <FiGlobe className="globeIcon" />
              <span>{selectedLang}</span>
              <FiChevronDown className={`chevronIcon ${langMenuOpen ? "open" : ""}`} />
            </button>

            {langMenuOpen && (
              <div className="langDropdown">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    className={`langItem ${selectedLang === l.code ? "active" : ""}`}
                    onClick={() => {
                      setSelectedLang(l.code);
                      setLangMenuOpen(false);
                    }}
                  >
                    <span>{l.name}</span>
                    {selectedLang === l.code && <FiCheck className="checkIcon" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Form Header */}
          <div className="formHeader">
            <h2 className="formTitle">
              {isSignUp ? "Create account" : "Welcome back"}
            </h2>
            <p className="formSubtitle">
              {isSignUp
                ? "Sign up to start your style journey"
                : "Sign in to continue your style journey"}
            </p>
          </div>

          {/* Main Auth Form */}
          <form className="authForm" onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {isSignUp && (
                <motion.div
                  key="nameField"
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="inputGroup">
                    <FiUser className="inputIcon" />
                    <input
                      type="text"
                      name="name"
                      placeholder="Full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="authInput"
                      required={isSignUp}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="inputGroup">
              <FiMail className="inputIcon" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
                className="authInput"
                required
              />
            </div>

            <div className="inputGroup">
              <FiLock className="inputIcon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="authInput"
                required
              />
              <button
                type="button"
                className="passwordToggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {!isSignUp && (
              <div className="forgotPasswordWrapper">
                <button
                  type="button"
                  className="forgotPasswordLink"
                  onClick={() => alert("Password reset instructions have been sent to your email.")}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Primary Submit Button */}
            <motion.button
              type="submit"
              className="submitBtn"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{isSignUp ? "Sign Up" : "Sign In"}</span>
              <FiArrowRight className="submitArrow" />
            </motion.button>

            {/* Divider */}
            <div className="divider">
              <span className="dividerLine"></span>
              <span className="dividerText">or continue with</span>
              <span className="dividerLine"></span>
            </div>

            {/* Social Logins */}
            <div className="socialRow">
              <button type="button" className="socialBtn" title="Continue with Google">
                <svg className="socialIcon" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.8-1.5-1.3-3.2-1.3-5z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                  />
                </svg>
                <span>Google</span>
              </button>

              <button type="button" className="socialBtn" title="Continue with Apple">
                <svg className="socialIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.35c.67-.82 1.13-1.96.99-3.1-.97.04-2.17.65-2.86 1.46-.62.72-1.16 1.88-.99 3 1.07.08 2.19-.54 2.86-1.36z" />
                </svg>
                <span>Apple</span>
              </button>

              <button type="button" className="socialBtn" title="Continue with Facebook">
                <svg className="socialIcon" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook</span>
              </button>
            </div>

            {/* Toggle Mode Footer Link */}
            <div className="authFooter">
              {isSignUp ? (
                <p className="footerText">
                  Already have an account?{" "}
                  <button type="button" onClick={handleToggleMode} className="switchBtn">
                    Sign in
                  </button>
                </p>
              ) : (
                <p className="footerText">
                  Don't have an account?{" "}
                  <button type="button" onClick={handleToggleMode} className="switchBtn">
                    Sign up
                  </button>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* 4-Step Interactive Onboarding Modal */}
      {showOnboarding && (
        <OnboardingWizard
          userEmail={formData.email}
          onComplete={() => setShowOnboarding(false)}
        />
      )}
    </div>
  );
}
