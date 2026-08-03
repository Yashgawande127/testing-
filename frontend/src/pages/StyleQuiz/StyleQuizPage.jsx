import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSliders, FiCheckCircle, FiArrowRight, FiRotateCcw } from "react-icons/fi";
import ThreeCrystal from "../../components/ThreeCrystal";
import "./StyleQuizPage.css";

const QUIZ_STEPS = [
  {
    id: 1,
    question: "Which silhouette best describes your preferred aesthetic?",
    options: ["Minimal & Tailored", "Relaxed & Oversized", "Sculptural & Bold", "Classic & Timeless"],
  },
  {
    id: 2,
    question: "What is your primary color tone preference?",
    options: ["Warm Neutrals (Ivory, Champagne)", "Monochrome (Black, White, Charcoal)", "Earthy Tones (Olive, Beige, Terracotta)", "High Contrast Accents"],
  },
  {
    id: 3,
    question: "What occasions do you style for most frequently?",
    options: ["Executive & Formal Workwear", "Casual Chic & Everyday", "Evening Galas & Cocktails", "Travel & Resort Wear"],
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
          Answer 3 quick preference questions to let our neural engine calibrate your fit, color palette, and curated recommendations.
        </p>
      </motion.div>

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
                    key={opt}
                    className="optionBtn"
                    onClick={() => handleSelectOption(opt)}
                  >
                    <span>{opt}</span>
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
                <h2>Your Style Profile is Calibrated!</h2>
                <p>AI Styler has customized your personal recommendation engine.</p>
              </div>

              <div className="profileSummary">
                <div className="summaryItem">
                  <small>Style DNA</small>
                  <h4>{answers[0] || "Minimal & Tailored"}</h4>
                </div>
                <div className="summaryItem">
                  <small>Primary Palette</small>
                  <h4>{answers[1] || "Warm Neutrals"}</h4>
                </div>
                <div className="summaryItem">
                  <small>Primary Focus</small>
                  <h4>{answers[2] || "Casual Chic & Everyday"}</h4>
                </div>
              </div>

              <div className="resultThreeWrapper">
                <ThreeCrystal />
              </div>

              <div className="resultActions">
                <button className="secondaryBtn" onClick={handleReset}>
                  <FiRotateCcw /> Retake Quiz
                </button>
                <a href="/ai-stylist" className="primaryBtn">
                  View Personalized Recommendations <FiArrowRight />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
