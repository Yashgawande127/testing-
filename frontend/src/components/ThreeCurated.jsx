import React from "react";

export default function ThreeCurated() {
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
        @keyframes floatArches {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .archesContainer {
          position: relative;
          width: 110px;
          height: 110px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          animation: floatArches 4.8s ease-in-out infinite;
        }
        .sculptureBase {
          width: 75px;
          height: 6px;
          background: #1f1e1b;
          border-radius: 3px;
          border-bottom: 1px solid #d4af37;
          z-index: 3;
        }
        .outerArch {
          position: absolute;
          bottom: 6px;
          width: 66px;
          height: 66px;
          border: 3px solid #d4af37;
          border-bottom: none;
          border-radius: 40px 40px 0 0;
          background: rgba(212, 175, 55, 0.04);
          z-index: 1;
        }
        .middleArch {
          position: absolute;
          bottom: 6px;
          width: 48px;
          height: 48px;
          border: 2px solid rgba(255, 248, 240, 0.55);
          border-bottom: none;
          border-radius: 30px 30px 0 0;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(3px);
          z-index: 2;
        }
        .frontArchRing {
          position: absolute;
          bottom: 6px;
          width: 30px;
          height: 30px;
          border: 1.5px solid #ffd59e;
          border-bottom: none;
          border-radius: 20px 20px 0 0;
          box-shadow: 0 0 6px #ffd59e;
          z-index: 3;
        }
      `}</style>
      <div className="archesContainer">
        <div className="outerArch" />
        <div className="middleArch" />
        <div className="frontArchRing" />
        <div className="sculptureBase" />
      </div>
    </div>
  );
}
