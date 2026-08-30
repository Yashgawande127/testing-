import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiArrowRight, FiArrowLeft } from "react-icons/fi";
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

  useEffect(() => { setIsSignUp(location.pathname === "/signup"); }, [location.pathname]);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [notification, setNotification] = useState(null);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleToggleMode = () => {
    const nextMode = !isSignUp;
    setIsSignUp(nextMode);
    navigate(nextMode ? "/signup" : "/login", { replace: true });
  };

  const API_BASE_URL = "http://localhost:5000/api";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (isSignUp && !formData.name)) {
      setNotification({ type: "error", message: "Please complete all required fields." });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    try {
      const endpoint = isSignUp ? `${API_BASE_URL}/auth/signup` : `${API_BASE_URL}/auth/login`;
      const payload = isSignUp 
        ? { name: formData.name, email: formData.email, password: formData.password }
        : { email: formData.email, password: formData.password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      // Save credentials and JWT to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userEmail", data.user.email);
      localStorage.setItem("userName", data.user.name);
      
      if (data.user.styleProfile) {
        localStorage.setItem("userStyleProfile", JSON.stringify(data.user.styleProfile));
      }

      if (isSignUp) {
        setNotification({ type: "success", message: "Account created! Starting style setup..." });
        setTimeout(() => {
          setNotification(null);
          setShowOnboarding(true);
        }, 600);
      } else {
        setNotification({ type: "success", message: "Signed in successfully! Redirecting to Dashboard..." });
        setTimeout(() => {
          setNotification(null);
          navigate("/dashboard");
        }, 600);
      }
    } catch (error) {
      setNotification({ type: "error", message: error.message });
      setTimeout(() => setNotification(null), 4000);
    }
  };

  return (
    <div className="authPageContainer">
      {/* Soft Background Accent Lighting */}
      <div className="bgGlowBlob glowTopLeft"></div>
      <div className="bgGlowBlob glowBottomRight"></div>

      {/* Top Left Back to Home Button */}
      <button className="authBackBtn" onClick={() => navigate("/")} title="Back to Home">
        <FiArrowLeft />
      </button>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div className={`authNotification ${notification.type}`} initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }}>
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
            <path d="M380 -50 C480 200, 420 500, 520 850" stroke="rgba(215, 192, 168, 0.45)" strokeWidth="2.5" fill="none" />
          </svg>

          {/* Top Brand Header */}
          <div className="authLogoWrapper">
            <svg className="authMonogram" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 4L7 34H13.5L16.5 26H23.5L26.5 34H33L20 4ZM18.5 20.5L20 15L21.5 20.5H18.5Z" fill="#C8A47E" />
              <path d="M11.5 22H28.5" stroke="#C8A47E" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="authLogoText">AI STYLER</span>
          </div>

          {/* Main Headline & Subtitle */}
          <div className="authShowcaseText">
            <h1 className="authHeadline">Your Style. <br />Redefined by <span className="goldText">AI.</span></h1>
            <p className="authSubtext">Virtual try-on. Personal styling. <br />Looks that fit you, perfectly.</p>
          </div>

          {/* Center 3D Stage Visual & Floating Glass Icons */}
          <div className="authStageContainer">
            <img src={showcaseImg} alt="AI Styler Luxury Display" className="authStageImage" />

            {/* Floating Glass Tile 1: Dress */}
            <motion.div className="glassTile tileTopLeft" animate={{ y: [0, -7, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="tileIcon">
                <path d="M8 2L10 6H14L16 2L20 7L17 22H7L4 7L8 2Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>

            {/* Floating Glass Tile 2: Sparkle */}
            <motion.div className="glassTile tileTopRight" animate={{ y: [0, 7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="tileIcon">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </motion.div>

            {/* Floating Glass Tile 3: Hanger */}
            <motion.div className="glassTile tileRightMid" animate={{ y: [0, -6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="tileIcon">
                <path d="M12 6C10.8954 6 10 5.10457 10 4C10 2.89543 10.8954 2 12 2C13.1046 2 14 2.89543 14 4C14 4.7 13.6 5.3 13 5.7L12 6ZM12 6L2 13.5V16L12 11.5L22 16V13.5L12 6Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </div>

          {/* Bottom Floating Intelligence Glass Pill */}
          <div className="authBottomFeatureCard">
            <div className="featureStarCircle"><span className="starSparkle">✦</span></div>
            <div className="featureText">
              <h4 className="featureTitle">AI-Powered Style Intelligence</h4>
              <p className="featureDesc">Get personalized outfit ideas, try virtually &amp; shop with confidence.</p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: DARK FORM CONTAINER */}
        <div className="authFormPanel">

          {/* Form Header */}
          <div className="formHeader">
            <h2 className="formTitle">{isSignUp ? "Create account" : "Welcome back"}</h2>
            <p className="formSubtitle">{isSignUp ? "Sign up to start your style journey" : "Sign in to continue your style journey"}</p>
          </div>

          {/* Main Auth Form */}
          <form className="authForm" onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {isSignUp && (
                <motion.div key="nameField" initial={{ opacity: 0, height: 0, marginBottom: 0 }} animate={{ opacity: 1, height: "auto", marginBottom: 16 }} exit={{ opacity: 0, height: 0, marginBottom: 0 }} transition={{ duration: 0.28 }}>
                  <div className="inputGroup">
                    <FiUser className="inputIcon" />
                    <input type="text" name="name" placeholder="Full name" value={formData.name} onChange={handleInputChange} className="authInput" required={isSignUp} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="inputGroup">
              <FiMail className="inputIcon" />
              <input type="email" name="email" placeholder="Email address" value={formData.email} onChange={handleInputChange} className="authInput" required />
            </div>

            <div className="inputGroup">
              <FiLock className="inputIcon" />
              <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} className="authInput" required />
              <button type="button" className="passwordToggle" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {!isSignUp && (
              <div className="forgotPasswordWrapper">
                <button type="button" className="forgotPasswordLink" onClick={() => navigate("/forgot-password")}>
                  Forgot password?
                </button>
              </div>
            )}

            {/* Primary Submit Button */}
            <motion.button type="submit" className="submitBtn" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
              <span>{isSignUp ? "Sign Up" : "Sign In"}</span>
              <FiArrowRight className="submitArrow" />
            </motion.button>



            {/* Toggle Mode Footer Link */}
            <div className="authFooter">
              <p className="footerText">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button type="button" className="switchBtn" onClick={() => navigate(isSignUp ? "/login" : "/signup")}>
                  {isSignUp ? "Sign in" : "Sign up"}
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* 4-Step Interactive Onboarding Modal */}
      {showOnboarding && <OnboardingWizard userEmail={formData.email} onComplete={() => setShowOnboarding(false)} />}
    </div>
  );
}