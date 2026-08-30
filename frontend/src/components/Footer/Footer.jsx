import React from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FiStar,
  FiLock,
  FiArrowRight,
  FiLayers,
  FiCpu,
  FiTag,
  FiCheckCircle,
  FiGithub,
  FiInstagram,
  FiTwitter
} from "react-icons/fi";
import "./Footer.css";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="mainFooter">
      <div className="footerContainer">
        {/* Top Grid */}
        <div className="footerGrid">
          {/* Column 1: Brand Info */}
          <div className="footerCol brandCol">
            <div className="footerLogo" onClick={() => navigate("/")}>
              <span className="logoText">AI STYLER</span>
              <span className="logoDot">.</span>
            </div>
            <p className="brandDesc">
              An intelligent fashion companion powered by computer vision and deep learning. 
              Discover, organize, and virtually try on outfits tailored to your unique style.
            </p>
            <div className="trustBadge">
              <FiLock className="trustIcon" />
              <span>Secure & Private Account Portal</span>
            </div>
          </div>

          {/* Column 2: Platform Features */}
          <div className="footerCol">
            <h4 className="footerHeading">Core Features</h4>
            <ul className="footerList">
              <li>
                <Link to="/try-on"><FiCpu /> Virtual Try-On Studio</Link>
              </li>
              <li>
                <Link to="/ai-stylist"><FiStar /> AI Recommendations</Link>
              </li>
              <li>
                <Link to="/wardrobe"><FiTag /> Wardrobe Organizer</Link>
              </li>
              <li>
                <Link to="/quiz"><FiLayers /> Style DNA Quiz</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="footerCol">
            <h4 className="footerHeading">Navigation</h4>
            <ul className="footerList">
              <li><Link to="/">Home Gateway</Link></li>
              <li><Link to="/collections">Style Collections</Link></li>
              <li><Link to="/outfits">Curated Looks</Link></li>
              <li><Link to="/saved-looks">Saved Lookbook</Link></li>
            </ul>
          </div>

          {/* Column 4: Account & Access */}
          <div className="footerCol accountCol">
            <h4 className="footerHeading">Account Access</h4>
            <p className="accountText">
              Create a free account to unlock full access to virtual dressing rooms and personal AI styling.
            </p>
            <div className="footerActionBtns">
              <button 
                className="footerPrimaryBtn"
                onClick={() => navigate("/signup")}
              >
                Create Account <FiArrowRight />
              </button>
              <button 
                className="footerSecondaryBtn"
                onClick={() => navigate("/login")}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footerBottom">
          <div className="copyText">
            © 2026 <strong>AI Styler Studio</strong> • Final Year Engineering Project. All rights reserved.
          </div>
          <div className="footerBadges">
            <span className="projectTag"><FiCheckCircle /> Verified AI Pipeline</span>
            <div className="socialIcons">
              <a href="#github" aria-label="GitHub"><FiGithub /></a>
              <a href="#instagram" aria-label="Instagram"><FiInstagram /></a>
              <a href="#twitter" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
