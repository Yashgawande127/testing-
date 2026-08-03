import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FiHeart,
  FiFolder,
  FiEye,
  FiStar,
  FiFilter,
  FiCheckSquare,
  FiChevronDown,
  FiPlus,
  FiMoreHorizontal,
} from "react-icons/fi";
import "./Wishlist.css";

// Asset Image Imports
import blazerImg from "../../assets/wishlist_blazer.png";
import dressImg from "../../assets/wishlist_satin_dress.png";
import bagImg from "../../assets/wishlist_leather_bag.png";
import heelsImg from "../../assets/wishlist_pointed_heels.png";
import pendantImg from "../../assets/wishlist_gold_pendant.png";
import showcaseImg from "../../assets/fashion_ai_login_stage.png";

// Hanger Icon Component
const HangerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3c0 .8.3 1.5.8 2L3 14v2h18v-2l-6.8-7c.5-.5.8-1.2.8-2a3 3 0 0 0-3-3z" />
  </svg>
);

// Category Icons Component
const CategoryIcon = ({ name }) => {
  switch (name) {
    case "Outfits":
      return <HangerIcon />;
    case "Dresses":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L9 7h6l-3-5zM6 10l3-3h6l3 3-2 12H8L6 10z" />
        </svg>
      );
    case "Tops":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 4l6-2 6 2v4l-4 2v10H8V10L4 8V4z" />
        </svg>
      );
    case "Bottoms":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2h12v4l-1 16h-4l-1-10-1 10H7L6 6V2z" />
        </svg>
      );
    case "Outerwear":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 2l4 4-2 16H6L4 6l4-4 4 3 4-3zM12 5v17" />
        </svg>
      );
    case "Shoes":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 16l4-8 6 3 6-3v10H4z" />
        </svg>
      );
    case "Bags":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9V6a6 6 0 1112 0v3M4 9h16l1 12H3L4 9z" />
        </svg>
      );
    case "Accessories":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="15" r="5" />
          <path d="M12 2v8" />
        </svg>
      );
    default:
      return <FiHeart size={15} />;
  }
};

// Wishlist Items Data (Prices removed, Hanger Sign active)
const INITIAL_WISHLIST_ITEMS = [
  {
    id: 1,
    title: "Ivory Tailored Blazer",
    category: "Outerwear",
    matchScore: "98%",
    image: blazerImg,
    isLiked: true,
  },
  {
    id: 2,
    title: "Satin Cowl Neck Dress",
    category: "Dresses",
    matchScore: "97%",
    image: dressImg,
    isLiked: true,
  },
  {
    id: 3,
    title: "Pleated Wide-Leg Pants",
    category: "Bottoms",
    matchScore: "96%",
    image: blazerImg,
    isLiked: true,
  },
  {
    id: 4,
    title: "Leather Top Handle Bag",
    category: "Bags",
    matchScore: "95%",
    image: bagImg,
    isLiked: true,
  },
  {
    id: 5,
    title: "Classic Pointed Heels",
    category: "Shoes",
    matchScore: "94%",
    image: heelsImg,
    isLiked: true,
  },
  {
    id: 6,
    title: "Minimal Gold Pendant",
    category: "Accessories",
    matchScore: "93%",
    image: pendantImg,
    isLiked: true,
  },
  {
    id: 7,
    title: "Linen Relaxed Shirt",
    category: "Tops",
    matchScore: "92%",
    image: dressImg,
    isLiked: true,
  },
  {
    id: 8,
    title: "Black Evening Gown",
    category: "Dresses",
    matchScore: "91%",
    image: showcaseImg,
    isLiked: true,
  },
];

// Sidebar Categories List
const SIDEBAR_CATEGORIES = [
  { name: "All Items", count: 24, key: "All" },
  { name: "Outfits", count: 12, key: "Outfits" },
  { name: "Dresses", count: 6, key: "Dresses" },
  { name: "Tops", count: 8, key: "Tops" },
  { name: "Bottoms", count: 5, key: "Bottoms" },
  { name: "Outerwear", count: 7, key: "Outerwear" },
  { name: "Shoes", count: 5, key: "Shoes" },
  { name: "Bags", count: 4, key: "Bags" },
  { name: "Accessories", count: 6, key: "Accessories" },
];

// Collections List
const COLLECTIONS = [
  { name: "Wedding Guest", itemsCount: "8 items", image: blazerImg },
  { name: "Office Looks", itemsCount: "6 items", image: dressImg },
  { name: "Vacation Vibes", itemsCount: "5 items", image: heelsImg },
  { name: "Party Nights", itemsCount: "5 items", image: showcaseImg },
  { name: "Casual Everyday", itemsCount: "6 items", image: bagImg },
];

export default function Wishlist() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [items, setItems] = useState(INITIAL_WISHLIST_ITEMS);
  const [sortOption] = useState("Recently Added");
  const [selectMode, setSelectMode] = useState(false);
  const [selectedItemIds, setSelectedItemIds] = useState([]);

  // Toggle Heart Like Handler
  const toggleLike = (id, e) => {
    e.stopPropagation();
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isLiked: !item.isLiked } : item))
    );
  };

  // Toggle Item Selection in Select Mode
  const toggleSelectItem = (id) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Filter items by category
  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="pageContainer wishlistPage">
      <div className="pageBackgroundGlow"></div>

      {/* --------------------------------------------------------------------------
         1. TOP HEADER & METRICS SUMMARY ROW
         -------------------------------------------------------------------------- */}
      <div className="wishlistHeaderRow">
        <motion.div
          className="wishlistTitleGroup"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            My Wishlist <span className="titleSparkle">✦</span>
          </h1>
          <p>Your saved styles, ready when you are.</p>
        </motion.div>

        {/* Top Right Summary Metrics Card */}
        <motion.div
          className="summaryMetricsCard glassCard"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="metricItem">
            <div className="metricIconCircle">
              <FiHeart />
            </div>
            <div className="metricText">
              <strong>24</strong>
              <small>Saved Items</small>
            </div>
          </div>

          <div className="metricDivider" />

          <div className="metricItem">
            <div className="metricIconCircle">
              <FiFolder />
            </div>
            <div className="metricText">
              <strong>5</strong>
              <small>Collections</small>
            </div>
          </div>

          <div className="metricDivider" />

          <div className="metricItem">
            <div className="metricIconCircle">
              <FiEye />
            </div>
            <div className="metricText">
              <strong>42</strong>
              <small>Viewed</small>
            </div>
          </div>

          <div className="metricDivider" />

          <div className="metricItem">
            <div className="metricIconCircle">
              <FiStar />
            </div>
            <div className="metricText">
              <strong>98%</strong>
              <small>AI Match Avg.</small>
            </div>
          </div>
        </motion.div>
      </div>

      {/* --------------------------------------------------------------------------
         2. MAIN LAYOUT: SIDEBAR (LEFT) & PRODUCT GRID (RIGHT)
         -------------------------------------------------------------------------- */}
      <div className="wishlistLayout">
        {/* LEFT SIDEBAR COLUMN */}
        <aside className="wishlistSidebar">
          {/* Categories Navigation Card */}
          <div className="sidebarNavCard glassCard">
            <ul className="categoryList">
              {SIDEBAR_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <li
                    key={cat.name}
                    className={`categoryListItem ${isActive ? "active" : ""}`}
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    <div className="catLeft">
                      <CategoryIcon name={cat.name} />
                      <span>{cat.name}</span>
                    </div>
                    <span className="catCount">{cat.count}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Collections Section */}
          <div className="sidebarCollectionsCard glassCard">
            <div className="collectionsCardHeader">
              <span>COLLECTIONS</span>
              <button className="addCollectionBtn" title="Create Collection">
                <FiPlus />
              </button>
            </div>

            <div className="collectionsList">
              {COLLECTIONS.map((col) => (
                <div key={col.name} className="collectionRowItem">
                  <img src={col.image} alt={col.name} className="colThumb" />
                  <div className="colInfo">
                    <strong>{col.name}</strong>
                    <small>{col.itemsCount}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN PRODUCTS COLUMN */}
        <main className="wishlistMain">
          {/* Toolbar Bar */}
          <div className="wishlistToolbar">
            <div className="sortDropdownWrapper">
              <span className="sortLabel">Sort by:</span>
              <button className="sortSelectBtn">
                <strong>{sortOption}</strong>
                <FiChevronDown />
              </button>
            </div>

            <div className="toolbarRightActions">
              <button className="toolbarBtn">
                <FiFilter /> Filter
              </button>

              <button
                className={`toolbarBtn ${selectMode ? "active" : ""}`}
                onClick={() => setSelectMode(!selectMode)}
              >
                <FiCheckSquare /> Select
              </button>
            </div>
          </div>

          {/* Wishlist Items Product Grid */}
          <div className="wishlistGrid">
            {filteredItems.map((item, idx) => {
              const isSelected = selectedItemIds.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  className={`productCard glassCard ${isSelected ? "selected" : ""}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  onClick={() => selectMode && toggleSelectItem(item.id)}
                >
                  {/* Image Container */}
                  <div className="productImageContainer">
                    <img src={item.image} alt={item.title} className="productImg" />

                    {/* Top Right Floating Heart Button */}
                    <button
                      className={`heartFab ${item.isLiked ? "active" : ""}`}
                      onClick={(e) => toggleLike(item.id, e)}
                      aria-label="Remove from Wishlist"
                    >
                      <FiHeart fill={item.isLiked ? "#b99563" : "none"} color={item.isLiked ? "#b99563" : "#6e675e"} />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="productDetails">
                    <h3 className="productTitle">{item.title}</h3>

                    {/* Hanger Sign Row (Replaces Price Row) */}
                    <div className="hangerRow">
                      <button
                        className="hangerSignBtn"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/try-on");
                        }}
                        title="Try On Garment"
                      >
                        <HangerIcon />
                        <span>Ready to Try On</span>
                      </button>

                      <button className="moreOptionsBtn" aria-label="More options">
                        <FiMoreHorizontal />
                      </button>
                    </div>

                    <div className="productMetaFooter">
                      <span className="categoryBadge">{item.category}</span>
                      <span className="matchScoreTag">
                        <span className="sparkle">✦</span> {item.matchScore} Match
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
