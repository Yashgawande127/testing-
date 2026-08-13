import React, { useState } from "react";
import { motion } from "framer-motion";

import {
  FiHeart,
  FiSearch,
  FiGrid,
  FiBookmark,
  FiEye,
  FiTrash2,
} from "react-icons/fi";
import "./SavedLooks.css";

import img1 from "../../assets/wishlist_blazer.png";
import img2 from "../../assets/wishlist_satin_dress.png";
import img3 from "../../assets/stylist_lehenga.png";
import img4 from "../../assets/stylist_saree.png";
import img5 from "../../assets/stylist_anarkali.png";

const SAVED_LOOKS = [
  {
    id: 1,
    image: img1,
    title: "Minimal Office Luxe",
    category: "Workwear",
    match: "98%",
    height: "tall",
  },
  {
    id: 2,
    image: img2,
    title: "Evening Satin",
    category: "Party",
    match: "96%",
    height: "medium",
  },
  {
    id: 3,
    image: img3,
    title: "Royal Wedding",
    category: "Wedding",
    match: "99%",
    height: "large",
  },
  {
    id: 4,
    image: img4,
    title: "Classic Saree",
    category: "Traditional",
    match: "97%",
    height: "medium",
  },
  {
    id: 5,
    image: img5,
    title: "Festive Glow",
    category: "Festival",
    match: "95%",
    height: "tall",
  },
];

export default function SavedLooks() {
  const [search, setSearch] = useState("");

  const filtered = SAVED_LOOKS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="savedLooksPage">

      {/* Header */}

      <motion.div
        className="savedHeader"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <span className="savedBadge">
            <FiBookmark />
            Pinterest Style Gallery
          </span>

          <h1>Saved Looks</h1>

          <p>
            Every AI generated look you've loved,
            beautifully organized in one place.
          </p>
        </div>

        <div className="savedStats glassCard">
          <div>
            <strong>124</strong>
            <span>Saved</span>
          </div>

          <div>
            <strong>98%</strong>
            <span>Avg Match</span>
          </div>

          <div>
            <strong>42</strong>
            <span>Favorites</span>
          </div>
        </div>
      </motion.div>

      {/* Search */}

      <div className="savedToolbar glassCard">

        <div className="searchBox">
          <FiSearch />
          <input
            placeholder="Search saved looks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="gridBtn">
          <FiGrid />
        </button>

      </div>

      {/* Masonry Gallery */}

      <div className="savedGallery">

        {filtered.map((look, index) => (

          <motion.div
            key={look.id}
            className={`lookCard ${look.height}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <img
              src={look.image}
              alt={look.title}
            />

            <div className="lookOverlay">

              <div className="topRow">

                <span className="matchScore">
                  {look.match}
                </span>

                <button>
                  <FiHeart />
                </button>

              </div>

              <div className="bottomInfo">

                <div>

                  <h3>{look.title}</h3>

                  <span>{look.category}</span>

                </div>

                <div className="cardActions">

                  <button className="tryBtn">
                    <FiEye />
                    Try On Me
                  </button>

                  <button>
                    <FiTrash2 />
                  </button>

                </div>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}