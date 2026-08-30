import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import AppRoutes from "./routes/Route";
import "./App.css";

export default function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  // Hide Sidebar on Home page ("/") and Auth pages
  const isNoSidebarPage = ["/", "/login", "/signup", "/forgot-password", "/forget-password"].includes(location.pathname);

  return (
    <div className="appWrapper">
      {!isNoSidebarPage && <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />}
      <div className={isNoSidebarPage ? "appContentAuth" : `appContent ${isCollapsed ? "sidebarCollapsed" : ""}`}>
        <AppRoutes />
      </div>
    </div>
  );
}