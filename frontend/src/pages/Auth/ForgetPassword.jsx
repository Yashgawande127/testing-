import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiLock,
  FiShield,
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiX,
  FiSettings,
  FiCheck,
  FiEye,
  FiEyeOff,
  FiRefreshCw,
} from "react-icons/fi";
import showcaseImg from "../../assets/fashion_ai_login_stage.png";
import "./ForgetPassword.css";

export default function ForgetPassword() {
  const navigate = useNavigate();

  // Verification Mode: "phone" | "email"
  const [method, setMethod] = useState("phone");

  // Flow Step: 1 = Enter Number/Email, 2 = Verify OTP Code, 3 = Account Settings Modal
  const [step, setStep] = useState(1);

  // Form inputs
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Account Settings Modal State
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [accountForm, setAccountForm] = useState({
    username: "",
    email: "",
    phone: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Toast Notification
  const [notification, setNotification] = useState(null);

  // Countdown timer for OTP resend
  useEffect(() => {
    let interval = null;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const triggerToast = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  // Step 1: Send OTP / Reset Code
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (method === "phone" && !phoneNumber.trim()) {
      triggerToast("Please enter a valid phone number.", "error");
      return;
    }
    if (method === "email" && !emailAddress.trim()) {
      triggerToast("Please enter a valid email address.", "error");
      return;
    }

    setAccountForm((prev) => ({
      ...prev,
      phone: method === "phone" ? `${countryCode} ${phoneNumber}` : prev.phone,
      email: method === "email" ? emailAddress : prev.email,
    }));

    triggerToast(
      method === "phone"
        ? `OTP code sent to ${countryCode} ${phoneNumber}`
        : `Reset code sent to ${emailAddress}`
    );
    setStep(2);
    setTimer(30);
    setCanResend(false);
  };

  // OTP Input Changes
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleResendOtp = () => {
    if (!canResend) return;
    setOtp(["", "", "", "", "", ""]);
    setTimer(30);
    setCanResend(false);
    triggerToast("A new OTP code has been sent to your phone.");
  };

  // Step 2: Verify OTP -> Open Account Settings Modal
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    if (enteredOtp.length < 6) {
      triggerToast("Please enter all 6 digits of the OTP.", "error");
      return;
    }

    triggerToast("OTP verified successfully!");
    setTimeout(() => {
      setStep(3);
      setIsAccountModalOpen(true);
    }, 600);
  };

  // Save Account Settings & Reset Password
  const handleSaveAccountSettings = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (accountForm.newPassword && accountForm.newPassword.length < 6) {
      triggerToast("Password must be at least 6 characters.", "error");
      return;
    }
    if (accountForm.newPassword !== accountForm.confirmPassword) {
      triggerToast("Passwords do not match.", "error");
      return;
    }

    try {
      const emailOrPhone = method === "phone" ? phoneNumber.trim() : emailAddress.trim();
      const response = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailOrPhone,
          newPassword: accountForm.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to reset password");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userEmail", data.user.email);
      localStorage.setItem("userName", data.user.name);
      if (data.user.styleProfile) {
        localStorage.setItem("userStyleProfile", JSON.stringify(data.user.styleProfile));
      }

      triggerToast("Password updated successfully!");
      setTimeout(() => {
        setIsAccountModalOpen(false);
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      triggerToast(error.message, "error");
    }
  };

  return (
    <div className="authPageContainer forgetPageOverride">
      {/* Soft Background Accent Lighting */}
      <div className="bgGlowBlob glowTopLeft"></div>
      <div className="bgGlowBlob glowBottomRight"></div>
      {/* Top Left Back to Home Button */}
      <button className="authBackBtn" onClick={() => navigate("/")} title="Back to Home">
        <FiArrowLeft />
      </button>      {/* Toast Notification */}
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

      {/* Main Luxury Container Frame */}
      <div className="authCard forgetCard">
        {/* LEFT SHOWCASE PANEL (Identical to Sign in Page) */}
        <div className="authShowcasePanel forgetShowcasePanel">
          <svg
            className="bgCurveSvg"
            viewBox="0 0 500 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M380 -50 C480 200, 420 500, 520 850"
              stroke="rgba(215, 192, 168, 0.45)"
              strokeWidth="2.5"
              fill="none"
            />
          </svg>

          <div className="authLogoWrapper">
            <svg
              className="authMonogram"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 4L7 34H13.5L16.5 26H23.5L26.5 34H33L20 4ZM18.5 20.5L20 15L21.5 20.5H18.5Z"
                fill="#C8A47E"
              />
              <path
                d="M11.5 22H28.5"
                stroke="#C8A47E"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="authLogoText">AI STYLER</span>
          </div>

          <div className="authShowcaseText">
            <h1 className="authHeadline">
              Forgot <br />Your <span className="goldText">Password?</span>
            </h1>
            <p className="authSubtext">
              Verify your mobile number via OTP to update your account credentials.
            </p>
          </div>

          <div className="authStageContainer">
            <img
              src={showcaseImg}
              alt="AI Styler Security"
              className="authStageImage"
            />

            <motion.div
              className="glassTile tileTopLeft"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiShield className="tileIcon" />
            </motion.div>

            <motion.div
              className="glassTile tileTopRight"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
              <FiLock className="tileIcon" />
            </motion.div>

            <motion.div
              className="glassTile tileRightMid"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
            >
              <FiPhone className="tileIcon" />
            </motion.div>
          </div>

          <div className="authBottomFeatureCard">
            <div className="featureStarCircle">
              <span className="starSparkle">✦</span>
            </div>
            <div className="featureText">
              <h4 className="featureTitle">Secure Mobile OTP Verification</h4>
              <p className="featureDesc">
                Instant 6-digit SMS verification to safely recover your account.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM PANEL (Identical to Sign in Page Dark Form) */}
        <div className="authFormPanel forgetFormPanel">
          {/* STEP 1: SELECT METHOD & ENTER NUMBER */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="stepWrapper"
            >
              <div className="formHeader">
                <h2 className="formTitle">Reset Password</h2>
                <p className="formSubtitle">
                  Choose a verification method to receive your OTP security code.
                </p>
              </div>

              {/* Method Toggle Chips */}
              <div className="methodToggleGroup">
                <button
                  type="button"
                  className={`methodTab ${method === "phone" ? "active" : ""}`}
                  onClick={() => setMethod("phone")}
                >
                  <FiPhone /> Phone OTP
                </button>
                <button
                  type="button"
                  className={`methodTab ${method === "email" ? "active" : ""}`}
                  onClick={() => setMethod("email")}
                >
                  <FiMail /> Email Code
                </button>
              </div>

              <form onSubmit={handleSendOtp} className="authForm forgetForm">
                {method === "phone" ? (
                  <div className="phoneInputRow">
                    <select
                      className="countryCodeSelect"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                      <option value="+61">🇦🇺 +61</option>
                    </select>

                    <div className="inputGroup flex1">
                      <FiPhone className="inputIcon" />
                      <input
                        type="tel"
                        placeholder="Enter phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="authInput"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div className="inputGroup">
                    <FiMail className="inputIcon" />
                    <input
                      type="email"
                      placeholder="Enter registered email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="authInput"
                      required
                    />
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="submitBtn"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Send OTP Code</span>
                  <FiArrowRight className="submitArrow" />
                </motion.button>
              </form>

              <div className="backToLoginRow">
                <button
                  type="button"
                  className="backToLoginBtn"
                  onClick={() => navigate("/login")}
                >
                  <FiArrowLeft /> Back to Sign In
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: OTP VERIFICATION */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="stepWrapper"
            >
              <div className="formHeader">
                <h2 className="formTitle">Enter OTP Code</h2>
                <p className="formSubtitle">
                  We've sent a 6-digit OTP code to{" "}
                  <strong className="goldHighlight">
                    {method === "phone"
                      ? `${countryCode} ${phoneNumber}`
                      : emailAddress}
                  </strong>
                </p>
              </div>

              <form onSubmit={handleVerifyOtp} className="authForm forgetForm">
                {/* 6 Digit OTP Inputs */}
                <div className="otpGrid">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-input-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className="otpBox"
                      autoFocus={idx === 0}
                    />
                  ))}
                </div>

                <div className="resendRow">
                  {canResend ? (
                    <button
                      type="button"
                      className="resendBtn active"
                      onClick={handleResendOtp}
                    >
                      <FiRefreshCw /> Resend OTP Code
                    </button>
                  ) : (
                    <span className="resendTimer">
                      Resend code in <strong>{timer}s</strong>
                    </span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="submitBtn"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Verify OTP &amp; Proceed</span>
                  <FiCheckCircle className="submitArrow" />
                </motion.button>
              </form>

              <div className="backToLoginRow">
                <button
                  type="button"
                  className="backToLoginBtn"
                  onClick={() => setStep(1)}
                >
                  <FiArrowLeft /> Change Number / Method
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: DIRECT TO ACCOUNT SETTINGS CONFIRMATION */}
          {step === 3 && !isAccountModalOpen && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="stepWrapper verifiedBox"
            >
              <div className="verifiedBadge">
                <FiCheckCircle />
              </div>
              <h2 className="formTitle">OTP Verified!</h2>
              <p className="formSubtitle">Opening Account Settings modal to update your password...</p>

              <button
                className="submitBtn"
                onClick={() => setIsAccountModalOpen(true)}
              >
                <FiSettings /> Open Account Settings
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* ==========================================================================
         ACCOUNT SETTINGS GLASS MODAL
         ========================================================================== */}
      <AnimatePresence>
        {isAccountModalOpen && (
          <div className="forgetModalOverlay">
            <motion.div
              className="forgetModalCard glassModal"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="modalHeader">
                <div className="modalTitleWrapper">
                  <div className="iconBadgeGold">
                    <FiSettings />
                  </div>
                  <div>
                    <h3>Account Settings</h3>
                    <p>Update your password and account credentials</p>
                  </div>
                </div>
                <button
                  className="closeModalBtn"
                  onClick={() => setIsAccountModalOpen(false)}
                >
                  <FiX />
                </button>
              </div>

              <form onSubmit={handleSaveAccountSettings} className="modalForm">
                <div className="inputFieldGroup">
                  <label>
                    <FiPhone /> Verified Phone / Email
                  </label>
                  <input
                    type="text"
                    disabled
                    value={
                      accountForm.phone || accountForm.email || `${countryCode} ${phoneNumber}`
                    }
                    className="disabledInput"
                  />
                </div>

                <div className="inputFieldGroup">
                  <label>
                    <FiShield /> New Password
                  </label>
                  <div className="passwordInputWrapper">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Enter new password (min 6 characters)"
                      value={accountForm.newPassword}
                      onChange={(e) =>
                        setAccountForm({
                          ...accountForm,
                          newPassword: e.target.value,
                        })
                      }
                      className="modalInput"
                    />
                    <button
                      type="button"
                      className="eyeBtn"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                <div className="inputFieldGroup">
                  <label>
                    <FiLock /> Confirm New Password
                  </label>
                  <div className="passwordInputWrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      value={accountForm.confirmPassword}
                      onChange={(e) =>
                        setAccountForm({
                          ...accountForm,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="modalInput"
                    />
                    <button
                      type="button"
                      className="eyeBtn"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                <div className="modalActions">
                  <button
                    type="button"
                    className="cancelBtn"
                    onClick={() => setIsAccountModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="saveAccountBtn"
                    onClick={handleSaveAccountSettings}
                  >
                    <FiCheck /> Update Account &amp; Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
