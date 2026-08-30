import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import AuthPage from "../pages/Auth/AuthPage";
import ForgetPassword from "../pages/Auth/ForgetPassword";
import AIStylistPage from "../pages/AIStylist/AIStylistPage";
import TryOnPage from "../pages/TryOn/TryOnPage";
import NWardrobe from "../pages/Wardrobe/NWardrobe";
import OutfitsPage from "../pages/Outfits/OutfitsPage";
import CollectionsPage from "../pages/Collections/CollectionsPage";
import StyleQuizPage from "../pages/StyleQuiz/StyleQuizPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import Dashboard from "../pages/Dashboard/Dashboard";
import SavedLooks from "../pages/SavedLooks/SavedLooks";
import Wishlist from "../pages/Wishlist/Wishlist";

// Helper component for protected routes (Registered Users Only)
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  if (!isAuthenticated) {
    return <Navigate to="/signup" replace />;
  }
  return children;
}

// Helper component for public auth routes (Redirect logged in users to Dashboard)
function PublicAuthRoute({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC HOME PAGE FOR UNREGISTERED VISITORS */}
      <Route path="/" element={<Home />} />

      {/* AUTH ROUTES (Redirect to /dashboard if already logged in) */}
      <Route
        path="/login"
        element={
          <PublicAuthRoute>
            <AuthPage initialMode="login" />
          </PublicAuthRoute>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicAuthRoute>
            <AuthPage initialMode="signup" />
          </PublicAuthRoute>
        }
      />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/forget-password" element={<ForgetPassword />} />

      {/* PROTECTED FEATURE ROUTES (REGISTERED USERS ONLY) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ai-stylist"
        element={
          <ProtectedRoute>
            <AIStylistPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/try-on"
        element={
          <ProtectedRoute>
            <TryOnPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/wardrobe"
        element={
          <ProtectedRoute>
            <NWardrobe />
          </ProtectedRoute>
        }
      />
      <Route
        path="/outfits"
        element={
          <ProtectedRoute>
            <OutfitsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/collections"
        element={
          <ProtectedRoute>
            <CollectionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/quiz"
        element={
          <ProtectedRoute>
            <StyleQuizPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/saved-looks"
        element={
          <ProtectedRoute>
            <SavedLooks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}