import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSliders, FiCheckCircle, FiArrowRight, FiRotateCcw } from "react-icons/fi";
import ThreeCrystal from "../../components/ThreeCrystal";
import "./StyleQuizPage.css";

const QUIZ_STEPS = [
  {
    id: 1,
    question: "Which silhouette best describes your preferred aesthetic?",
    options: [
      { title: "Minimal & Tailored", desc: "Clean lines, sleek structures, neutral luxury tones" },
      { title: "Relaxed & Oversized", desc: "Relaxed drape, cozy knitwear, streetwear elegance" },
      { title: "Sculptural & Bold", desc: "Dramatic lines, puffy structures, avant-garde cuts" },
      { title: "Classic & Timeless", desc: "Structured blazers, refined trench coats, timeless cuts" }
    ],
  },
  {
    id: 2,
    question: "What is your primary color tone preference?",
    options: [
      { title: "Warm Neutrals", desc: "Ivory, soft champagne, camel tan, light sand" },
      { title: "Monochrome & Cool", desc: "Pure black, crisp white, slate gray, deep charcoal" },
      { title: "Earthy & Warm", desc: "Olive green, rich forest, terracotta red, clay beige" },
      { title: "High Contrast Accents", desc: "Vibrant emeralds, royal cobalt, mustard gold" }
    ],
  },
  {
    id: 3,
    question: "What occasions do you style for most frequently?",
    options: [
      { title: "Executive & Formal Workwear", desc: "Tailored suitings, structured dresses, desk-to-dinner fits" },
      { title: "Casual Chic & Everyday", desc: "Day dresses, premium denims, relaxed linen shirts" },
      { title: "Evening Galas & Cocktails", desc: "Heavy silk gowns, designer cocktails, couture drapes" },
      { title: "Travel & Resort Wear", desc: "Linen coords, flowing kaftans, vacation silhouettes" }
    ],
  },
];

export default function StyleQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (option) => {
    const nextAnswers = { ...answers, [currentStep]: option };
    setAnswers(nextAnswers);

    if (currentStep < QUIZ_STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsCompleted(false);
  };

  const getStylePersona = () => {
    const aesthetic = answers[0];
    const color = answers[1];

    if (!aesthetic || !color) return "Calibrated Style Persona";

    if (aesthetic.includes("Minimal")) {
      if (color.includes("Warm")) return "Sartorial Minimalist";
      if (color.includes("Monochrome")) return "Contemporary Noir";
      if (color.includes("Earthy")) return "Organic Modernist";
      return "Eclectic Tailored";
    }
    if (aesthetic.includes("Relaxed")) {
      if (color.includes("Warm")) return "Luxury Lounger";
      if (color.includes("Monochrome")) return "Urban Minimalist";
      if (color.includes("Earthy")) return "Boho Explorer";
      return "Avant-Garde Street";
    }
    if (aesthetic.includes("Sculptural")) {
      if (color.includes("Warm")) return "Architectural Classic";
      if (color.includes("Monochrome")) return "Futurist Gothic";
      if (color.includes("Earthy")) return "Artisanal Nomad";
      return "Vibrant Expressionist";
    }
    // Classic
    if (color.includes("Warm")) return "Timeless Heritage";
    if (color.includes("Monochrome")) return "Traditionalist Classic";
    if (color.includes("Earthy")) return "Country Estate";
    return "Retro Editorial";
  };

  return (
    <div className="pageContainer quizPage">
      <div className="pageBackgroundGlow"></div>

      <motion.div
        className="pageHeader"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="badge">
          <FiSliders /> AI Style Quiz
        </div>
        <h1>Discover Your Personal AI Style Profile</h1>
        <p>
          Calibrate our neural recommendation engine in real-time matching your custom fashion preferences.
        </p>
      </motion.div>

      <div className="quizWorkspace">
        
        {/* LEFT COLUMN: NEURAL ENGINE CALIBRATOR HUB */}
        <div className="quizCalibratorSidebar">
          <div className="calibratorCard glassCard">
            <span className="sectionEyebrow">STYLING NEURAL ENGINE</span>
            <h3>Calibration Hub</h3>
            <p>Active calibration feeds matching your aesthetic DNA parameters.</p>

            <div className="calibrationSteppers">
              {QUIZ_STEPS.map((step, idx) => (
                <div 
                  key={step.id} 
                  className={`calibrationStep ${currentStep === idx ? "active" : ""} ${currentStep > idx ? "completed" : ""}`}
                >
                  <span className="stepDot">
                    {currentStep > idx ? <FiCheckCircle /> : idx + 1}
                  </span>
                  <div className="stepDetails">
                    <strong>Phase {step.id}</strong>
                    <small>
                      {currentStep > idx 
                        ? answers[idx]
                        : currentStep === idx 
                          ? "Calibrating..." 
                          : "Pending selection"}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <div className="calibrationStatusBox">
              <div className="statusPulseLine">
                <span className="statusPulseDot" />
                <span>Engine Status: {isCompleted ? "Calibrated" : "Calibrating..."}</span>
              </div>
              <div className="neuralFrequencyBar">
                <div 
                  className="neuralFill" 
                  style={{ width: isCompleted ? "100%" : `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%` }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTIVE QUIZ CARD */}
        <div className="quizCardWrapper">
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div
                key={currentStep}
                className="quizCard glassCard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="quizProgress">
                  <span>Step {currentStep + 1} of {QUIZ_STEPS.length}</span>
                  <div className="progressBar">
                    <div
                      className="progressFill"
                      style={{ width: `${((currentStep + 1) / QUIZ_STEPS.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h2>{QUIZ_STEPS[currentStep].question}</h2>

                <div className="optionsGrid">
                  {QUIZ_STEPS[currentStep].options.map((opt) => (
                    <button
                      key={opt.title}
                      className="optionBtn"
                      onClick={() => handleSelectOption(opt.title)}
                    >
                      <div className="optionTextContent">
                        <strong>{opt.title}</strong>
                        <small>{opt.desc}</small>
                      </div>
                      <FiArrowRight className="arrow" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                className="resultCard glassCard"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="resultHeader">
                  <FiCheckCircle className="checkIcon" />
                  <h2>Calibrated Style: <span className="stylePersonaName">{getStylePersona()}</span></h2>
                  <p>AI Styler has calibrated your wardrobe matching your profile details.</p>
                </div>

                <div className="profileSummary">
                  <div className="summaryItem">
                    <small>Style DNA</small>
                    <h4>{answers[0]}</h4>
                  </div>
                  <div className="summaryItem">
                    <small>Primary Palette</small>
                    <h4>{answers[1]}</h4>
                  </div>
                  <div className="summaryItem">
                    <small>Primary Focus</small>
                    <h4>{answers[2]}</h4>
                  </div>
                </div>

                <div className="resultThreeWrapper">
                  <ThreeCrystal />
                </div>

                <div className="resultActions">
                  <button className="secondaryBtn" onClick={handleReset}>
                    <FiRotateCcw /> Calibrate Again
                  </button>
                  <a href="/ai-stylist" className="primaryBtn">
                    View Recommended Looks <FiArrowRight />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
