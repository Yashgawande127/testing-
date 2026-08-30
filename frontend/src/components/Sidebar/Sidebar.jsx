import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGrid,
  FiCpu,
  FiStar,
  FiTag,
  FiLayers,
  FiSliders,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
  FiMenu,
  FiX,
  FiLock,
  FiCheckCircle
} from "react-icons/fi";
import "./Sidebar.css";

const MAIN_NAV = [
  { name: "Dashboard", path: "/dashboard", icon: FiGrid },
  { name: "AI Stylist", path: "/ai-stylist", icon: FiCpu },
  { name: "Virtual Try-On", path: "/try-on", icon: FiStar },
  { name: "Wardrobe", path: "/wardrobe", icon: FiTag },
  { name: "Outfits", path: "/outfits", icon: FiLayers },
  { name: "Collections", path: "/collections", icon: FiSliders },
  { name: "Style Quiz", path: "/quiz", icon: FiSliders },
];

const USER_NAV = [
  { name: "Saved Looks", path: "/saved-looks", icon: FiHeart },
  { name: "Wishlist", path: "/wishlist", icon: FiShoppingBag },
];

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const userName = localStorage.getItem("userName") || "Sakshi";

  const handleNavClick = (e, item) => {
    if (e) e.preventDefault();
    setMobileOpen(false);

    if (item.path === "/") {
      navigate("/");
    } else if (!isAuthenticated) {
      navigate("/signup");
    } else {
      navigate(item.path);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userStyleProfile");
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <>
      {/* MOBILE TOP BAR (Visible on screens <= 768px) */}
      <div className="mobileTopHeader">
        <div className="mobileLogo" onClick={() => navigate("/")}>
          <span className="goldText">AI</span> STYLER
        </div>
        <button className="mobileMenuBtn" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE OVERLAY BACKDROP */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="sidebarBackdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR MAIN CONTAINER */}
      <aside className={`sidebar ${isCollapsed ? "collapsed" : ""} ${mobileOpen ? "mobileOpen" : ""}`}>
        {/* SIDEBAR BRAND HEADER */}
        <div className="sidebarHeader">
          <div className="brandWrapper" onClick={() => navigate("/")}>
            <div className="brandLogo">
              <span className="goldText">AI</span> STYLER
            </div>
            {!isCollapsed && <div className="brandTagline">FASHION INTELLIGENCE</div>}
          </div>

          <button
            className="collapseToggleDesktop"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        {/* SIDEBAR NAVIGATION CONTENT */}
        <div className="sidebarScrollContainer">
          {/* MAIN PLATFORM NAV */}
          <div className="navSection">
            {!isCollapsed && <div className="navSectionTitle">PLATFORM</div>}
            <ul className="navGroup">
              {MAIN_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                const isLocked = !isAuthenticated && !item.public;

                return (
                  <li key={item.name}>
                    <a
                      href={item.path}
                      className={`sidebarItem ${isActive ? "active" : ""} ${isLocked ? "locked" : ""}`}
                      onClick={(e) => handleNavClick(e, item)}
                      title={isCollapsed ? (isLocked ? `${item.name} (Account Required)` : item.name) : ""}
                    >
                      <span className="itemIcon"><Icon /></span>
                      {!isCollapsed && (
                        <>
                          <span className="itemText">{item.name}</span>
                          {isLocked && <FiLock className="lockBadge" title="Account Required" />}
                        </>
                      )}
                      {isActive && <motion.div layoutId="activeIndicator" className="activeIndicator" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* PERSONAL PORTAL NAV */}
          <div className="navSection">
            {!isCollapsed && <div className="navSectionTitle">MY PORTAL</div>}
            <ul className="navGroup">
              {USER_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                const isLocked = !isAuthenticated;

                return (
                  <li key={item.name}>
                    <a
                      href={item.path}
                      className={`sidebarItem ${isActive ? "active" : ""} ${isLocked ? "locked" : ""}`}
                      onClick={(e) => handleNavClick(e, item)}
                      title={isCollapsed ? (isLocked ? `${item.name} (Account Required)` : item.name) : ""}
                    >
                      <span className="itemIcon"><Icon /></span>
                      {!isCollapsed && (
                        <>
                          <span className="itemText">{item.name}</span>
                          {isLocked && <FiLock className="lockBadge" title="Account Required" />}
                        </>
                      )}
                      {isActive && <motion.div layoutId="activeIndicator" className="activeIndicator" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* SIDEBAR FOOTER / USER CARD */}
        <div className="sidebarFooter">
          {isAuthenticated ? (
             <div className="userCard">
               <div 
                 className="userMetadataBlock" 
                 onClick={() => navigate("/profile")}
                 title="View Profile"
               >
                 <div className="userAvatar">
                   {userName[0].toUpperCase()}
                 </div>
                 {!isCollapsed && (
                   <div className="userInfo">
                     <h4>{userName}</h4>
                     <p><FiCheckCircle style={{ color: "#c5a46d", marginRight: 4 }} /> Authenticated</p>
                   </div>
                 )}
               </div>
              <button className="logoutBtn" onClick={handleLogout} title="Sign Out">
                <FiLogOut />
              </button>
            </div>
          ) : (
            <button className="authPortalBtn" onClick={() => navigate("/signup")}>
              <FiLock />
              {!isCollapsed && <span>Sign In / Register</span>}
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
