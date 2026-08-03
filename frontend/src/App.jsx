import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/Route";
import "./App.css";


export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className="appWrapper">
      {!isAuthPage && <Navbar />}
      <div className={isAuthPage ? "appContentAuth" : "appContent"}>
        <AppRoutes />
      </div>
    </div>
  );
}