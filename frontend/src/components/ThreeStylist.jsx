import React from "react";

export default function ThreeStylist() {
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
        @keyframes orbitOuter {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.04); }
          100% { transform: rotate(360deg) scale(1); }
        }
        @keyframes orbitInner {
          0% { transform: rotate(360deg) scale(1); }
          50% { transform: rotate(180deg) scale(0.96); }
          100% { transform: rotate(0deg) scale(1); }
        }
        .sculptureContainer {
          position: relative;
          width: 110px;
          height: 110px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .outerRing {
          position: absolute;
          width: 82px;
          height: 82px;
          border: 3px solid #d4af37;
          border-radius: 50%;
          border-left-color: transparent;
          border-right-color: transparent;
          animation: orbitOuter 6s linear infinite;
        }
        .innerRing {
          position: absolute;
          width: 58px;
          height: 58px;
          border: 2px solid #e6ca65;
          border-radius: 50%;
          border-top-color: transparent;
          border-bottom-color: transparent;
          animation: orbitInner 4s linear infinite;
        }
        .stylistCenterSphere {
          width: 16px;
          height: 16px;
          background: #ffffff;
          border-radius: 50%;
          box-shadow: 0 0 12px #ffd59e, 0 0 24px #ffffff;
          z-index: 2;
        }
        .pedestal2D {
          position: absolute;
          bottom: 2px;
          width: 65px;
          height: 6px;
          background: #1a1917;
          border-radius: 3px;
          border-bottom: 2px solid #b38b59;
          z-index: 1;
        }
      `}</style>
      <div className="sculptureContainer">
        <div className="pedestal2D" />
        <div className="outerRing" />
        <div className="innerRing" />
        <div className="stylistCenterSphere" />
      </div>
    </div>
  );
}