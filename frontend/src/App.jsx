import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/Route";
import "./App.css";
import CollectionsPage from "./pages/Collections/CollectionsPage";

export default function App() {
  const location = useLocation();
  const isAuthPage = ["/login", "/signup", "/forgot-password", "/forget-password"].includes(location.pathname);

  return (
    <div className="appWrapper">
      {!isAuthPage && <Navbar />}
      <div className={isAuthPage ? "appContentAuth" : "appContent"}>
        <AppRoutes />
      </div>
    </div>
  );
}