import React from "react";

export default function ThreeTryOn() {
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
      <style>{`
        @keyframes floatPhone {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-6px) rotate(1deg); }
        }
        @keyframes shimmerLine {
          0% { stroke-dashoffset: 60; }
          100% { stroke-dashoffset: 0; }
        }
        .phoneFrame {
          width: 95px;
          height: 155px;
          border-radius: 16px;
          border: 2px solid #282725;
          background: rgba(24, 23, 21, 0.85);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4), inset 0 0 10px rgba(255, 255, 255, 0.05);
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: floatPhone 4.5s ease-in-out infinite;
          overflow: hidden;
        }
        .phoneFrame::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          border-radius: 14px;
          border: 1px solid rgba(223, 197, 154, 0.25);
          pointer-events: none;
        }
        .notch {
          position: absolute;
          top: 0;
          width: 36px;
          height: 7px;
          background: #282725;
          border-bottom-left-radius: 5px;
          border-bottom-right-radius: 5px;
        }
        .dressWireframe {
          stroke: #dfc59a;
          stroke-width: 1.5;
          stroke-dasharray: 5 3;
          animation: shimmerLine 8s linear infinite;
        }
      `}</style>
      <div className="phoneFrame">
        <div className="notch" />
        <svg width="60" height="120" viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Dress Wireframe Outline */}
          <path className="dressWireframe" d="M 30,22 L 22,27 L 20,38 L 24,55 L 15,90 L 45,90 L 36,55 L 40,38 L 38,27 Z" />
          <path className="dressWireframe" d="M 24,55 L 36,55" opacity="0.4" />
          <path className="dressWireframe" d="M 20,38 L 40,38" opacity="0.4" />
          <path className="dressWireframe" d="M 22,27 L 38,27" opacity="0.4" />
          
          {/* Inner details to look like grid */}
          <line x1="30" y1="22" x2="30" y2="90" className="dressWireframe" opacity="0.3" />
          
          {/* Glowing Hanger */}
          <path d="M 30,12 A 4,4 0 0,1 34,16 A 4,4 0 0,1 30,20" stroke="#dfc59a" strokeWidth="1.5" fill="none" />
          <line x1="24" y1="20" x2="36" y2="20" stroke="#dfc59a" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
