import { Routes, Route } from "react-router-dom";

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

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/ai-stylist"
        element={<AIStylistPage />}
      />

      <Route
        path="/try-on"
        element={<TryOnPage />}
      />

      <Route
        path="/wardrobe"
        element={<NWardrobe />}
      />

      <Route
        path="/outfits"
        element={<OutfitsPage />}
      />

      <Route
      path="/collections"
      element={<CollectionsPage />}
    />

      <Route
        path="/quiz"
        element={<StyleQuizPage />}
      />

      <Route
        path="/profile"
        element={<ProfilePage />}
      />

      {/* HEART ICON */}
      <Route
        path="/saved-looks"
        element={<SavedLooks />}
      />

      {/* BAG ICON */}
      <Route
        path="/wishlist"
        element={<Wishlist />}
      />

      <Route
        path="/login"
        element={
          <AuthPage initialMode="login" />
        }
      />

      <Route
        path="/signup"
        element={
          <AuthPage initialMode="signup" />
        }
      />

      <Route
        path="/forgot-password"
        element={<ForgetPassword />}
      />

      <Route
        path="/forget-password"
        element={<ForgetPassword />}
      />
    </Routes>
  );
}