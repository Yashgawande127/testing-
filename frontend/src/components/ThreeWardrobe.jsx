import React from "react";

export default function ThreeWardrobe() {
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
        @keyframes cabinetFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .cabinetFrame {
          width: 90px;
          height: 130px;
          background: #2d2319;
          border: 3px solid #1a1510;
          border-radius: 10px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.35);
          position: relative;
          padding: 8px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          animation: cabinetFloat 5s ease-in-out infinite;
          box-sizing: border-box;
        }
        .ledStrip {
          height: 3px;
          width: 100%;
          background: #fff3e0;
          box-shadow: 0 0 8px #fff3e0, 0 0 12px #ffd59e;
          border-radius: 2px;
          margin-bottom: 6px;
        }
        .hangingBar {
          height: 2px;
          background: #b38b59;
          position: relative;
          margin: 0 2px;
        }
        .hangersContainer {
          display: flex;
          justify-content: space-around;
          margin-top: 4px;
          padding: 0 2px;
        }
        .miniHanger {
          width: 12px;
          height: 26px;
          background: #efe8de;
          border-radius: 2px;
          position: relative;
          box-shadow: 0 2px 4px rgba(0,0,0,0.25);
        }
        .miniHanger.dark {
          background: #1a1a1a;
          border: 1px solid #333;
        }
        .miniHanger::before {
          content: "";
          position: absolute;
          top: -7px;
          left: 3px;
          width: 5px;
          height: 7px;
          border: 1px solid #b38b59;
          border-bottom: none;
          border-radius: 3px 3px 0 0;
        }
        .shelfLine {
          height: 3px;
          background: #1a1510;
          width: 100%;
          margin: 6px 0;
        }
        .foldedClothesStack {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .foldedPiece {
          width: 22px;
          height: 4px;
          border-radius: 1px;
        }
      `}</style>
      <div className="cabinetFrame">
        <div>
          <div className="ledStrip" />
          <div className="hangingBar" />
          <div className="hangersContainer">
            <div className="miniHanger" />
            <div className="miniHanger dark" />
            <div className="miniHanger" />
            <div className="miniHanger dark" />
          </div>
        </div>
        <div>
          <div className="shelfLine" />
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <div className="foldedClothesStack">
              <div className="foldedPiece" style={{ background: "#f0eae1", width: "22px" }} />
              <div className="foldedPiece" style={{ background: "#d4c9b9", width: "20px" }} />
            </div>
            <div className="foldedClothesStack">
              <div className="foldedPiece" style={{ background: "#8c7a6b", width: "20px" }} />
              <div className="foldedPiece" style={{ background: "#1a1a1a", width: "18px" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}