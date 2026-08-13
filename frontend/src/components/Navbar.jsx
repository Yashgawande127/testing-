import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiMenu,
  FiX,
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

  const handleNavClick = (e, path) => {
    if (e) e.preventDefault();

    const isLoggedIn =
      localStorage.getItem("isAuthenticated") === "true";

    if (path === "/") {
      navigate("/");
    } else if (!isLoggedIn) {
      navigate("/signup");
    } else {
      navigate(path);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userStyleProfile");

    setProfileMenu(false);

    navigate("/");
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", onScroll);

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeDropdown = (e) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setProfileMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      closeDropdown
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        closeDropdown
      );
  }, []);

  return (
    <motion.nav
      className={`navbar ${
        isScrolled ? "navbarScrolled" : ""
      }`}
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* LOGO */}
      <div
        className="logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        <div className="logoTitle">
          AI STYLER
        </div>

        <div className="logoSubtitle">
          STYLE THAT UNDERSTANDS YOU
        </div>
      </div>

      {/* =====================================================
          DESKTOP NAVIGATION
      ===================================================== */}

      <ul className="navLinks">
        {NAV_ITEMS.map((item) => {
          const isActive =
            location.pathname === item.path;

          return (
            <motion.li
              key={item.name}
              whileHover={{ y: -2 }}
            >
              <a
                href={item.path}
                className={
                  isActive ? "active" : ""
                }
                onClick={(e) =>
                  handleNavClick(e, item.path)
                }
              >
                {item.name}

                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="activeBar"
                  />
                )}
              </a>
            </motion.li>
          );
        })}
      </ul>

      {/* =====================================================
          RIGHT SIDE
      ===================================================== */}

      <div className="rightSide">

        {/* SAVED LOOKS */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          className="iconButton"
          aria-label="Saved Looks"
          title="Saved Looks"
          onClick={(e) =>
            handleNavClick(e, "/saved-looks")
          }
        >
          <FiHeart />
        </motion.button>

        {/* WISHLIST */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          className="iconButton"
          aria-label="Wishlist"
          title="Wishlist"
          onClick={(e) =>
            handleNavClick(e, "/wishlist")
          }
        >
          <FiShoppingBag />
        </motion.button>

        {/* =================================================
            USER PROFILE
        ================================================= */}

        <div
          className="profileWrapper"
          ref={profileRef}
        >
          <button
            className="profileButton"
            onClick={() =>
              setProfileMenu(!profileMenu)
            }
          >
            <div className="avatar">
              S
            </div>

            <FiChevronDown />
          </button>

          <AnimatePresence>
            {profileMenu && (
              <motion.div
                className="profileDropdown"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                }}
              >
                <button
                  onClick={() => {
                    navigate("/signup");
                    setProfileMenu(false);
                  }}
                >
                  Sign In / Register
                </button>

                <button
                  onClick={(e) => {
                    handleNavClick(
                      e,
                      "/profile"
                    );

                    setProfileMenu(false);
                  }}
                >
                  My Profile
                </button>

                <button
                  onClick={(e) => {
                    handleNavClick(
                      e,
                      "/saved-looks"
                    );

                    setProfileMenu(false);
                  }}
                >
                  Saved Looks
                </button>

                <button
                  onClick={(e) => {
                    handleNavClick(
                      e,
                      "/wishlist"
                    );

                    setProfileMenu(false);
                  }}
                >
                  Wishlist
                </button>
                <button
                  className="logout"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =================================================
            MOBILE TOGGLE
        ================================================= */}

        <button
          className="menuButton"
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
        >
          {mobileMenu ? (
            <FiX />
          ) : (
            <FiMenu />
          )}
        </button>
      </div>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="mobileMenu"
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={{
                    x: 8,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                >
                  <a
                    href={item.path}
                    onClick={(e) => {
                      handleNavClick(
                        e,
                        item.path
                      );

                      setMobileMenu(false);
                    }}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* MOBILE ACTIONS */}

            <div className="mobileButtons">

              <button
                className="mobileAction"
                onClick={(e) => {
                  handleNavClick(
                    e,
                    "/saved-looks"
                  );

                  setMobileMenu(false);
                }}
              >
                <FiHeart />
                Saved Looks
              </button>

              <button
                className="mobileAction"
                onClick={(e) => {
                  handleNavClick(
                    e,
                    "/wishlist"
                  );

                  setMobileMenu(false);
                }}
              >
                <FiShoppingBag />
                Wishlist
              </button>

            </div>

            {/* MOBILE PROFILE */}

            <div
              className="mobileProfile"
              onClick={(e) => {
                handleNavClick(
                  e,
                  "/profile"
                );

                setMobileMenu(false);
              }}
            >
              <div className="mobileAvatar">
                S
              </div>

              <div>
                <h4>
                  Profile
                </h4>

                <p>
                  Premium Member
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}