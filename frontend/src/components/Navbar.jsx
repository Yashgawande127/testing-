import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiChevronDown,
} from "react-icons/fi";
import "./Navbar.css";

const NAV_ITEMS = [
  { name: "Home", path: "/" },
  { name: "AI Stylist", path: "/ai-stylist" },
  { name: "Try On", path: "/try-on" },
  { name: "Wardrobe", path: "/wardrobe" },
  { name: "Outfits", path: "/outfits" },
  { name: "Collections", path: "/collections" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeDropdown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", closeDropdown);
    return () => document.removeEventListener("mousedown", closeDropdown);
  }, []);

  return (
    <motion.nav
      className={`navbar ${isScrolled ? "navbarScrolled" : ""}`}
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Logo */}
      <Link to="/" className="logo">
        <span className="logoTitle">AI STYLER</span>
        <span className="logoSubtitle">STYLE THAT UNDERSTANDS YOU</span>
      </Link>

      {/* Desktop Navigation */}
      <ul className="navLinks">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.li key={item.name} whileHover={{ y: -2 }}>
              <Link to={item.path} className={isActive ? "active" : ""}>
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="activeBar"
                  />
                )}
              </Link>
            </motion.li>
          );
        })}
      </ul>

      {/* Right Section */}
      <div className="rightSide">
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          className="iconButton"
          aria-label="Search"
          onClick={() => navigate("/ai-stylist")}
        >
          <FiSearch />
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          className="iconButton"
          aria-label="Wishlist"
          onClick={() => navigate("/wishlist")}
        >
          <FiHeart />
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          className="iconButton"
          aria-label="Shopping Bag"
          onClick={() => navigate("/try-on")}
        >
          <FiShoppingBag />
        </motion.button>

        {/* User Profile */}
        <div className="profileWrapper" ref={profileRef}>
          <button
            className="profileButton"
            onClick={() => setProfileMenu(!profileMenu)}
          >
            <div className="avatar">S</div>
            <span>Sakshi</span>
            <FiChevronDown />
          </button>

          <AnimatePresence>
            {profileMenu && (
              <motion.div
                className="profileDropdown"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <button onClick={() => { navigate("/login"); setProfileMenu(false); }}>
                  Sign In / Register
                </button>
                <button onClick={() => { navigate("/profile"); setProfileMenu(false); }}>
                  My Profile
                </button>
                <button onClick={() => { navigate("/saved-looks"); setProfileMenu(false); }}>
                  Saved Looks
                </button>
                <button onClick={() => { navigate("/wardrobe"); setProfileMenu(false); }}>
                  Wishlist
                </button>
                <button onClick={() => { navigate("/collections"); setProfileMenu(false); }}>
                  Orders
                </button>
                <button className="logout" onClick={() => setProfileMenu(false)}>
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Toggle */}
        <button
          className="menuButton"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="mobileMenu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={{ x: 8 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                  >
                    {item.name}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mobileButtons">
              <button className="mobileAction" onClick={() => { navigate("/ai-stylist"); setMobileMenu(false); }}>
                <FiSearch /> Search
              </button>
              <button className="mobileAction" onClick={() => { navigate("/saved-looks"); setMobileMenu(false); }}>
                <FiHeart /> Wishlist
              </button>
              <button className="mobileAction" onClick={() => { navigate("/try-on"); setMobileMenu(false); }}>
                <FiShoppingBag /> Shopping Bag
              </button>
            </div>

            <div className="mobileProfile" onClick={() => { navigate("/profile"); setMobileMenu(false); }}>
              <div className="mobileAvatar">S</div>
              <div>
                <h4>Sakshi</h4>
                <p>Premium Member</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}