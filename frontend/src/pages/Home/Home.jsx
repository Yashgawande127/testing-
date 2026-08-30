import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSliders, FiCpu, FiTag, FiAward, FiZap, FiActivity, FiArrowRight, FiLock, FiChevronDown, FiChevronUp, FiStar, FiCheck } from "react-icons/fi";
import { clothingMaster } from "../../data/clothingMaster";
import Hero from "../../components/Hero/Hero";
import FeatureCards from "../../components/FeatureCards";
import BottomSection from "../../components/BottomSection";
import Footer from "../../components/Footer/Footer";
import "./Home.css";

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the AI determine my style match percentage?",
      answer: "Our engine analyzes your custom Style DNA profile (gathered from our interactive quiz) alongside parameters like color harmony theory, category tagging, and fabric patterns to compute styling match percentage scores instantly."
    },
    {
      question: "Can I upload and categorize my own clothes?",
      answer: "Absolutely! The upload portal allows you to take snapshots of your real-world clothes. Our AI automatically handles background removal, category sorting, tag mapping, and virtual dress-up superposition."
    },
    {
      question: "What is the 2D Render Latency under 50ms?",
      answer: "It means our virtualization pipeline runs at near-instant speeds, superimposing shirts, blazers, and trousers onto your avatar layout in milliseconds for seamless interactive scrolling."
    },
    {
      question: "Can I save outfits for offline inspiration?",
      answer: "Yes, you can build custom lookbooks, add trending matches to your Wishlist, or save high-fidelity overlays to your Saved Looks database to reference when choosing your outfit of the day."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faqSection">
      <div className="faqHeader">
        <h2>Style Intelligence FAQ <span className="plusSymbol">+</span></h2>
        <p>Answers to your questions about our personal style recommendation system and digital closet.</p>
      </div>
      <div className="faqContainer">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className={`faqItem ${isOpen ? "open" : ""}`} onClick={() => toggleFaq(index)}>
              <div className="faqQuestion">
                <h3>{faq.question}</h3>
                <span className="faqIcon">
                  {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                </span>
              </div>
              <div className="faqAnswer">
                <div className="faqAnswerContent">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FeedbackSection() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const testimonials = [
    {
      name: "Rohan Malhotra",
      role: "Verified Stylist",
      quote: "The personalized outfit superposition is exceptionally smooth. It saved me hours when deciding what combinations to match for a wedding week.",
      rating: 5
    },
    {
      name: "Ananya Sharma",
      role: "Fashion Influencer",
      quote: "Having my closet digitalized is a game-changer. The AI match accuracy recommendations are consistently on-point with modern street trends.",
      rating: 5
    },
    {
      name: "Vikram K.",
      role: "Premium Member",
      quote: "The automated tagging makes sorting hundreds of clothing items effortless. Highly recommend mapping your Style DNA quiz.",
      rating: 4
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitted(true);
    // In a real app, this would send feedback to a backend database
    setTimeout(() => {
      // Auto-clear after some time if desired, or keep showing thank you
    }, 5000);
  };

  return (
    <section className="feedbackSection">
      <div className="feedbackHeader">
        <h2>Member Voices & Feedback <span className="plusSymbol">+</span></h2>
        <p>Discover experiences from our fashion community, or tell us how we can enhance your wardrobe styling journey.</p>
      </div>
      <div className="feedbackContainer">
        {/* Testimonials List */}
        <div className="testimonialsColumn">
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonialCard">
              <div className="testimonialStars">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className={`starIcon ${i < t.rating ? "active" : ""}`} />
                ))}
              </div>
              <p className="testimonialQuote">"{t.quote}"</p>
              <div className="testimonialMeta">
                <div className="testimonialAvatar">{t.name[0]}</div>
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave Feedback Form */}
        <div className="feedbackFormCard">
          {submitted ? (
            <div className="feedbackSuccess">
              <div className="successIconWrapper">
                <FiCheck />
              </div>
              <h3>Thank You!</h3>
              <p>Your feedback has been logged. We use community reviews to continually refine our AI models.</p>
              <button className="resetFeedbackBtn" onClick={() => {
                setSubmitted(false);
                setComment("");
                setRating(5);
              }}>
                Write Another Review
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3>Share Your Feedback</h3>
              <p>Let us know how your AI Wardrobe styling is going.</p>
              
              <div className="ratingGroup">
                <label>Overall Experience</label>
                <div className="starRatingSelector">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className={`starSelectBtn ${(hoverRating || rating) >= star ? "selected" : ""}`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <FiStar />
                    </button>
                  ))}
                </div>
              </div>

              <div className="commentGroup">
                <label htmlFor="commentText">Your Review</label>
                <textarea
                  id="commentText"
                  placeholder="Tell us about your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="submitFeedbackBtn">
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function StatsBanner() {
  return (
    <div className="statsBanner">
      <div className="statItem">
        <div className="statIcon"><FiAward /></div>
        <div>
          <div className="statNumber">99.2%</div>
          <div className="statLabel">AI Match Accuracy</div>
        </div>
      </div>
      <div className="statDivider" />
      <div className="statItem">
        <div className="statIcon"><FiZap /></div>
        <div>
          <div className="statNumber">&lt; 50ms</div>
          <div className="statLabel">2D Render Latency</div>
        </div>
      </div>
      <div className="statDivider" />
      <div className="statItem">
        <div className="statIcon"><FiActivity /></div>
        <div>
          <div className="statNumber">10K+</div>
          <div className="statLabel">Style Variations</div>
        </div>
      </div>
    </div>
  );
}

function WorkflowSection() {
  return (
    <section className="workflowSection">
      <div className="workflowHeader">
        <h2>How AI Styler Works <span className="plusSymbol">+</span></h2>
        <p>A three-step intelligent fashion pipeline designed to personalize and elevate your personal wardrobe.</p>
      </div>
      <div className="workflowGrid">
        <div className="workflowCard">
          <div className="workflowStep">01</div>
          <div className="workflowIcon"><FiSliders /></div>
          <h3>Map Style DNA</h3>
          <p>Complete our interactive style preference quiz to build your custom style profile and primary color palette.</p>
        </div>
        <div className="workflowCard">
          <div className="workflowStep">02</div>
          <div className="workflowIcon"><FiTag /></div>
          <h3>Upload & Organize</h3>
          <p>Synchronize your personal wardrobe items digitally, sorting them by category, occasion, and sub-category tags.</p>
        </div>
        <div className="workflowCard">
          <div className="workflowStep">03</div>
          <div className="workflowIcon"><FiCpu /></div>
          <h3>Interactive Virtual Try-On</h3>
          <p>Instantly overlay wardrobe combinations onto your profile, generating real-time high-fidelity styled recommendations.</p>
        </div>
      </div>
    </section>
  );
}

function InteractivePlayground() {
  const [activeTab, setActiveTab] = useState("All");
  const navigate = useNavigate();
  
  const tabs = ["All", "Wedding", "Festive", "Premium"];
  
  const filteredClothes = clothingMaster.filter(item => {
    if (activeTab === "All") return true;
    if (activeTab === "Wedding") return item.occasion === "Wedding";
    if (activeTab === "Festive") return item.occasion === "Festive";
    if (activeTab === "Premium") return item.tags.includes("Premium");
    return true;
  });

  return (
    <section className="playgroundSection">
      <div className="playgroundHeader">
        <h2>Live Style Showcase <span className="plusSymbol">+</span></h2>
        <p>Interact with our active database. Filter outfits in real time to preview curated collections.</p>
      </div>
      
      {/* Tabs */}
      <div className="playgroundTabs">
        {tabs.map(tab => (
          <button 
            key={tab} 
            className={`playgroundTabBtn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Grid */}
      <div className="playgroundGrid">
        {filteredClothes.map(item => (
          <div key={item.id} className="playgroundCard" onClick={() => navigate("/collections")}>
            <div className="playgroundImageWrapper">
              <img src={item.image} alt={item.title} />
              <div className="playgroundCardGlow" />
            </div>
            <div className="playgroundCardInfo">
              <span className="cardCategory">{item.category} • {item.occasion}</span>
              <h3>{item.title}</h3>
              <div className="cardTags">
                {item.tags.slice(0, 2).map((tag, i) => (
                  <span key={i} className="playgroundTag">#{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AccountAccessBanner() {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  return (
    <section className="accountBannerSection">
      <div className="accountBannerCard">
        <div className="accountBannerBadge">
          <FiLock /> {isAuthenticated ? "Dashboard Active" : "Full Access Portal"}
        </div>
        <h2>{isAuthenticated ? "Your Personal AI Closet is Ready!" : "Ready to Experience Your Personal AI Closet?"}</h2>
        <p>
          {isAuthenticated
            ? "Access your personalized virtual dressing room, instant outfit superposition, and AI styling tools."
            : "Create your free account today to unlock virtual dressing rooms, instant outfit superposition, and personalized AI styling tools."}
        </p>
        <div className="accountBannerBtns">
          {isAuthenticated ? (
            <button className="bannerPrimaryBtn" onClick={() => navigate("/dashboard")}>
              Go to AI Dashboard <FiArrowRight />
            </button>
          ) : (
            <>
              <button className="bannerPrimaryBtn" onClick={() => navigate("/signup")}>
                Create Free Account <FiArrowRight />
              </button>
              <button className="bannerSecondaryBtn" onClick={() => navigate("/login")}>
                Already Have an Account? Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  return (
    <main className="home">
      {/* Background Glow */}
      <div className="backgroundGlow one" aria-hidden="true"></div>
      <div className="backgroundGlow two" aria-hidden="true"></div>

      {!isAuthenticated && (
        <div className="homeAuthHeader">
          <button className="homeSignInBtn" onClick={() => navigate("/login")}>
            Sign In
          </button>
          <button className="homeSignUpBtn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="homeContent">
        {isAuthenticated && (
          <div style={{
            background: "#181715",
            border: "1px solid rgba(223, 197, 154, 0.3)",
            borderRadius: "14px",
            padding: "12px 20px",
            margin: "20px auto -10px",
            width: "min(1440px, 94%)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#ffffff",
            boxSizing: "border-box"
          }}>
            <span style={{ fontSize: "13px" }}>👋 Welcome back! Your AI Stylist account is active.</span>
            <button
              onClick={() => navigate("/dashboard")}
              style={{
                background: "#c5a46d",
                color: "#181715",
                border: "none",
                borderRadius: "20px",
                padding: "6px 16px",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              Go to Dashboard <FiArrowRight />
            </button>
          </div>
        )}
        <Hero />
        <FeatureCards />
        <WorkflowSection />
        <InteractivePlayground />
        <BottomSection />
        <FaqSection />
        <FeedbackSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}