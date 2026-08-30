import React from "react";

export default function ThreeCrystal() {
  return (
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Floating Sparkles & Glow */}
      <style>{`
        @keyframes floatGem {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(3deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; transform: scale(0.95); }
          50% { opacity: 0.85; transform: scale(1.05); }
        }
        .crystalContainer {
          animation: floatGem 4s ease-in-out infinite;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .glowBg {
          position: absolute;
          width: 140px;
          height: 140px;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, transparent 70%);
          filter: blur(12px);
          animation: pulseGlow 3s ease-in-out infinite;
          pointer-events: none;
          z-index: 1;
        }
      `}</style>
      <div className="glowBg" />
      <div className="crystalContainer">
        <svg width="100" height="110" viewBox="0 0 100 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Base / Pedestal in 2D */}
          <ellipse cx="50" cy="100" rx="30" ry="8" fill="#2b2622" />
          <ellipse cx="50" cy="98" rx="20" ry="5" fill="#d4af37" />
          
          {/* Crystal facets */}
          <polygon points="50,15 75,45 50,90 25,45" fill="url(#crystalGrad)" opacity="0.85" />
          <polygon points="50,15 75,45 50,45" fill="rgba(255, 255, 255, 0.45)" />
          <polygon points="50,15 25,45 50,45" fill="rgba(255, 255, 255, 0.2)" />
          <polygon points="50,90 75,45 50,45" fill="rgba(212, 175, 55, 0.35)" />
          <polygon points="50,90 25,45 50,45" fill="rgba(212, 175, 55, 0.15)" />
          
          {/* Highlights & sparkle center */}
          <polygon points="50,15 60,45 50,45" fill="rgba(255, 255, 255, 0.65)" />
          <polygon points="50,90 60,45 50,45" fill="rgba(255, 255, 255, 0.3)" />
          
          <defs>
            <linearGradient id="crystalGrad" x1="50" y1="15" x2="50" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffd79e" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
