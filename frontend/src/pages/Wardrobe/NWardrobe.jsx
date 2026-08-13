import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiFilter,
  FiSun,
  FiChevronDown,
  FiHeart,
  FiX,
  FiPlus,
  FiMoreVertical,
  FiStar,
  FiFolder,
  FiShoppingBag,
  FiZap,
} from "react-icons/fi";
import { wardrobeClothes } from "../../data/clothingMaster";
import "./NWardrobe.css";

// Asset Image Imports
import blazerImg from "../../assets/wishlist_blazer.png";
import dressImg from "../../assets/wishlist_satin_dress.png";
import bagImg from "../../assets/wishlist_leather_bag.png";
import heelsImg from "../../assets/wishlist_pointed_heels.png";
import pendantImg from "../../assets/wishlist_gold_pendant.png";
import trenchImg from "../../assets/wardrobe_trench_coat.png";
import knitImg from "../../assets/wardrobe_ribbed_knit.png";
import sunglassesImg from "../../assets/wardrobe_sunglasses.png";
import scarfImg from "../../assets/wardrobe_silk_scarf.png";
import compositeImg from "../../assets/wardrobe_outfit_composite.png";
import showcaseImg from "../../assets/fashion_ai_login_stage.png";
const INITIAL_GARMENT_ITEMS = [
  {
    id: 1,
    title: "Ivory Tailored Blazer",
    category: "Outerwear",
    image: blazerImg,
    isLiked: false,
  },
  {
    id: 2,
    title: "Satin Cowl Dress",
    category: "Dresses",
    image: dressImg,
    isLiked: false,
  },
  {
    id: 3,
    title: "Linen Relaxed Shirt",
    category: "Tops",
    image: knitImg,
    isLiked: false,
  },
  {
    id: 4,
    title: "Pleated Wide Pants",
    category: "Bottoms",
    image: blazerImg,
    isLiked: false,
  },
  {
    id: 5,
    title: "Black Evening Gown",
    category: "Dresses",
    image: showcaseImg,
    isLiked: false,
  },
  {
    id: 6,
    title: "Beige Trench Coat",
    category: "Outerwear",
    image: trenchImg,
    isLiked: false,
  },
  {
    id: 7,
    title: "Ribbed Knit Top",
    category: "Tops",
    image: knitImg,
    isLiked: false,
  },
  {
    id: 8,
    title: "Tan Leather Tote",
    category: "Bags",
    image: bagImg,
    isLiked: false,
  },
  {
    id: 9,
    title: "Nude Pointed Heels",
    category: "Shoes",
    image: heelsImg,
    isLiked: false,
  },
  {
    id: 10,
    title: "Gold Pendant Necklace",
    category: "Accessories",
    image: pendantImg,
    isLiked: false,
  },
  {
    id: 11,
    title: "Oversized Sunglasses",
    category: "Accessories",
    image: sunglassesImg,
    isLiked: false,
  },
  {
    id: 12,
    title: "Silk Printed Scarf",
    category: "Accessories",
    image: scarfImg,
    isLiked: false,
  },

  /* =========================================================
     TRADITIONAL ITEMS FROM CLOTHING MASTER
  ========================================================= */

  ...wardrobeClothes.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    subCategory: item.subCategory,
    style: item.style,
    occasion: item.occasion,
    image: item.image,
    tags: item.tags,
    isLiked: item.isLiked,
  })),
];
const SIDEBAR_CATEGORIES = [
  { name: "All Items", count: 133, key: "All", type: "All" },
  { name: "Tops", count: 22, key: "Tops", type: "Tops" },
  { name: "Bottoms", count: 18, key: "Bottoms", type: "Bottoms" },
  { name: "Dresses", count: 16, key: "Dresses", type: "Dresses" },
  { name: "Outerwear", count: 14, key: "Outerwear", type: "Outerwear" },

  {
    name: "Traditional",
    count: wardrobeClothes.length,
    key: "Traditional",
    type: "Traditional",
  },

  { name: "Shoes", count: 12, key: "Shoes", type: "Shoes" },
  { name: "Bags", count: 8, key: "Bags", type: "Bags" },
  { name: "Accessories", count: 10, key: "Accessories", type: "Accessories" },
  { name: "Activewear", count: 8, key: "Activewear", type: "Activewear" },
];


// SVG Category Icons Component
const CategorySVG = ({ type }) => {
  switch (type) {
    case "All":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="2" />
          <rect x="14" y="3" width="7" height="7" rx="2" />
          <rect x="14" y="14" width="7" height="7" rx="2" />
          <rect x="3" y="14" width="7" height="7" rx="2" />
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
    case "Dresses":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L9 7h6l-3-5zM6 10l3-3h6l3 3-2 12H8L6 10z" />
        </svg>
      );
    case "Outerwear":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 2l4 4-2 16H6L4 6l4-4 4 3 4-3zM12 5v17" />
        </svg>
      );
    case "Traditional":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3h8l2 5-3 13H9L6 8l2-5z" />
          <path d="M9 8h6" />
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
    case "Activewear":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 20V10l-6-5-6 5v10l6-2 6 2z" />
        </svg>
      );
    default:
      return <FiShoppingBag size={16} />;
  }
};

// Initial 4 Selected Items for "YOUR SELECTION"
const INITIAL_SELECTION = [
  { id: 1, title: "Ivory Tailored Blazer", image: blazerImg },
  { id: 2, title: "Satin Cowl Dress", image: dressImg },
  { id: 4, title: "Pleated Wide Pants", image: blazerImg },
  { id: 8, title: "Tan Leather Tote", image: bagImg },
];

export default function NWardrobe() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("All Items");
  const [searchQuery, setSearchQuery] = useState("");
  const [garments, setGarments] = useState(INITIAL_GARMENT_ITEMS);
  const [selectedItems, setSelectedItems] = useState(INITIAL_SELECTION);

  // Toggle Heart Like
  const toggleLike = (id, e) => {
    e.stopPropagation();
    setGarments((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isLiked: !g.isLiked } : g))
    );
  };

  // Remove item from selection
  const removeSelection = (id) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear all selected items
  const clearAllSelection = () => {
    setSelectedItems([]);
  };

  // Filter items by category, tab & search
  const filteredGarments = garments.filter((g) => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const matchesCategory =
      activeCategory === "All" || g.category === activeCategory;

    const matchesTab =
      activeTab === "All Items" ||
      (activeTab === "Favorites" && g.isLiked) ||
      activeTab === "Recently Added";

    const matchesSearch =
      normalizedSearch === "" ||
      g.title?.toLowerCase().includes(normalizedSearch) ||
      g.category?.toLowerCase().includes(normalizedSearch) ||
      g.subCategory?.toLowerCase().includes(normalizedSearch) ||
      g.style?.toLowerCase().includes(normalizedSearch) ||
      g.occasion?.toLowerCase().includes(normalizedSearch) ||
      g.tags?.some((tag) => tag.toLowerCase().includes(normalizedSearch));

    return matchesCategory && matchesTab && matchesSearch;
  });

  return (
    <div className="pageContainer nWardrobePage">
      <div className="pageBackgroundGlow"></div>

      {/* --------------------------------------------------------------------------
         1. TOP PAGE HEADER TITLE
         -------------------------------------------------------------------------- */}
      <div className="nWardrobeHeader">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            Digital Wardrobe <span className="titleSparkle">✦</span>
          </h1>
          <p>Organize, mix & match and discover endless looks.</p>
        </motion.div>
      </div>

      {/* --------------------------------------------------------------------------
         2. MAIN 3-COLUMN LAYOUT (SIDEBAR, GARMENT GRID, SELECTION COLUMN)
         -------------------------------------------------------------------------- */}
      <div className="nWardrobeLayout">

        {/* =========================================================================
           LEFT COLUMN: SIDEBAR OVERVIEW & CATEGORIES
           ========================================================================= */}
        <aside className="nWardrobeSidebar">
          {/* Wardrobe Overview Card */}
          <div className="overviewCard glassCard">
            <span className="sectionSubhead">WARDROBE OVERVIEW</span>

            <div className="overviewGrid">
              <div className="overviewBox">
                <div className="overviewIconCircle">
                  <FiShoppingBag />
                </div>
                <div className="overviewText">
                  <strong>128</strong>
                  <small>Items</small>
                </div>
              </div>

              <div className="overviewBox">
                <div className="overviewIconCircle">
                  <FiFolder />
                </div>
                <div className="overviewText">
                  <strong>9</strong>
                  <small>Categories</small>
                </div>
              </div>

              <div className="overviewBox">
                <div className="overviewIconCircle">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </div>
                <div className="overviewText">
                  <strong>24</strong>
                  <small>Outfits Created</small>
                </div>
              </div>

              <div className="overviewBox">
                <div className="overviewIconCircle scoreRing">
                  <FiStar />
                </div>
                <div className="overviewText">
                  <strong>98%</strong>
                  <small>Wardrobe Score</small>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Navigation Card */}
          <div className="sidebarNavCard glassCard">
            <span className="sectionSubhead">CATEGORIES</span>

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
                      <CategorySVG type={cat.type} />
                      <span>{cat.name}</span>
                    </div>
                    <span className="catCount">{cat.count}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Add New Item Button */}
          <button className="addNewItemBtn" onClick={() => navigate("/try-on")}>
            <FiPlus /> Add New Item
          </button>
        </aside>

        {/* =========================================================================
           CENTER COLUMN: SEARCH & GARMENT CARDS GRID
           ========================================================================= */}
        <main className="nWardrobeMain">
          {/* Top Search & Filter Bar */}
          <div className="toolbarRow">
            {/* Search Input Box */}
            <div className="searchBoxWrapper">
              <FiSearch className="searchIcon" />
              <input
                type="text"
                placeholder="Search your wardrobe..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Buttons */}
            <div className="filterGroup">
              <button className="filterChipBtn">
                <FiFilter /> Filter
              </button>

              <button className="filterChipBtn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a10 10 0 0 1 0 20z" />
                </svg>{" "}
                Color
              </button>

              <button className="filterChipBtn">
                <FiSun /> Season
              </button>

              {/* Sort Dropdown */}
              <button className="sortChipBtn">
                <span>Sort: <strong>Recently Added</strong></span>
                <FiChevronDown />
              </button>
            </div>
          </div>

          {/* Tabs Sub-header */}
          <div className="tabsRow">
            {["All Items", "Favorites", "Recently Added"].map((tab) => (
              <button
                key={tab}
                className={`tabBtn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                {activeTab === tab && <motion.div className="activeTabLine" layoutId="tabLine" />}
              </button>
            ))}
          </div>

          {/* 3x4 Garments Cards Grid */}
          <div className="garmentsGrid">
            {filteredGarments.map((item, idx) => (
              <motion.div
                key={item.id}
                className="garmentCard glassCard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
              >
                {/* Image Container */}
                <div className="garmentImageWrapper">
                  <img src={item.image} alt={item.title} className="garmentImg" />

                  {/* Top Right Heart FAB */}
                  <button
                    className={`heartFab ${item.isLiked ? "active" : ""}`}
                    onClick={(e) => toggleLike(item.id, e)}
                  >
                    <FiHeart fill={item.isLiked ? "#b99563" : "none"} color={item.isLiked ? "#b99563" : "#6b6b6b"} />
                  </button>
                </div>

                {/* Card Info Footer */}
                <div className="garmentInfoRow">
                  <div className="garmentText">
                    <strong className="garmentTitle">{item.title}</strong>
                    <small className="garmentCat">
                      {item.category}
                      {item.occasion && ` • ${item.occasion}`}
                    </small>
                  </div>

                  <button className="optionsBtn" aria-label="Garment options">
                    <FiMoreVertical />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </main>

        {/* =========================================================================
           RIGHT COLUMN: YOUR SELECTION & OUTFIT GENERATOR
           ========================================================================= */}
        <aside className="nWardrobeRight">
          {/* YOUR SELECTION CARD */}
          <div className="selectionCard glassCard">
            <div className="selectionHeader">
              <span className="sectionSubhead">YOUR SELECTION</span>
              <span className="selectionBadgeCount">{selectedItems.length}</span>
            </div>

            {/* Selected Thumbnails Grid (4 items) */}
            <div className="selectedItemsRow">
              <AnimatePresence>
                {selectedItems.map((sel) => (
                  <motion.div
                    key={sel.id}
                    className="selectedThumbBox"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <img src={sel.image} alt={sel.title} className="thumbImg" />
                    <button
                      className="removeThumbBtn"
                      onClick={() => removeSelection(sel.id)}
                      title="Remove item"
                    >
                      <FiX />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <button className="clearAllBtn" onClick={clearAllSelection}>
              Clear All
            </button>
          </div>

          {/* TODAY'S OUTFIT CARD */}
          <div className="todayOutfitCard glassCard">
            <span className="sectionSubhead">TODAY'S OUTFIT</span>

            <div className="outfitCompositeImageWrapper">
              <img src={compositeImg} alt="Today's Outfit" className="outfitCompositeImg" />

              <div className="matchTagFloating">
                <span className="sparkle">✦</span> 98% Match
              </div>
            </div>

            <div className="outfitCardFooter">
              <div className="outfitMeta">
                <strong>Neutral Elegance</strong>
                <small>Perfect for Dinner</small>
              </div>
            </div>
          </div>

          {/* AI SUGGESTIONS SECTION */}
          <div className="aiSuggestionsCard glassCard">
            <div className="suggestionsHeader">
              <span className="sectionSubhead">AI SUGGESTIONS</span>
              <button className="seeAllLink">See All</button>
            </div>

            {/* 3 Suggestions Mini Thumbnails */}
            <div className="suggestionsRow">
              <div className="suggestionThumb">
                <img src={dressImg} alt="Suggestion 1" />
              </div>
              <div className="suggestionThumb">
                <img src={showcaseImg} alt="Suggestion 2" />
              </div>
              <div className="suggestionThumb">
                <img src={blazerImg} alt="Suggestion 3" />
              </div>
            </div>

            {/* Generate Look Primary Button */}
            <button className="generateLookBtn" onClick={() => navigate("/outfits")}>
              <FiZap style={{ marginRight: 8 }} /> Generate Look
            </button>
          </div>
        </aside>

      </div>

      {/* --------------------------------------------------------------------------
         3. BOTTOM FLOATING BANNER
         -------------------------------------------------------------------------- */}
      <motion.div
        className="wardrobeBottomBanner glassCard"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="bannerLeft">
          <div className="bannerIconCircle">
            <FiStar />
          </div>

          <div className="bannerText">
            <strong>Wardrobe looks great!</strong>
            <p>Add more items to get better AI recommendations.</p>
          </div>
        </div>

        <button className="improveWardrobeBtn" onClick={() => navigate("/quiz")}>
          <span className="sparkle">✦</span> Improve My Wardrobe
        </button>
      </motion.div>
    </div>
  );
}