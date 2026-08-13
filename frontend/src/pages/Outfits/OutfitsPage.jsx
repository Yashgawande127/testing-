import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FiHeart,
  FiStar,
  FiPlus,
  FiCheck,
  FiX,
  FiChevronRight,
  FiRefreshCw,
  FiShoppingBag,
  FiLayers,
  FiZap,
} from "react-icons/fi";

import "./OutfitsPage.css";

// =========================================================
// ASSET IMPORTS
// Replace these paths with your actual fashion assets
// =========================================================

import blazerImg from "../../assets/wishlist_blazer.png";
import satinDressImg from "../../assets/wishlist_satin_dress.png";
import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";


// =========================================================
// CATEGORY TABS
// =========================================================

const CATEGORIES = [
  "All",
  "Tops",
  "Bottoms",
  "Dresses",
  "Outerwear",
  "Shoes",
  "Bags",
  "Accessories",
];


// =========================================================
// PRODUCT / GALLERY DATA
// =========================================================

const STYLE_ITEMS = [
  {
    id: 1,
    name: "Ivory Tailored Blazer",
    category: "Outerwear",
    color: "Ivory",
    style: "Minimal",
    image: blazerImg,
    match: 96,
  },
  {
    id: 2,
    name: "Champagne Satin Dress",
    category: "Dresses",
    color: "Champagne",
    style: "Evening",
    image: satinDressImg,
    match: 94,
  },
  {
    id: 3,
    name: "Blush Embroidered Lehenga",
    category: "Dresses",
    color: "Blush Pink",
    style: "Traditional",
    image: lehengaImg,
    match: 97,
  },
  {
    id: 4,
    name: "Emerald Silk Saree",
    category: "Dresses",
    color: "Emerald",
    style: "Royal",
    image: sareeImg,
    match: 95,
  },
  {
    id: 5,
    name: "Ivory Gold Anarkali",
    category: "Dresses",
    color: "Ivory Gold",
    style: "Elegant",
    image: anarkaliImg,
    match: 92,
  },
  {
    id: 6,
    name: "Structured Cream Top",
    category: "Tops",
    color: "Cream",
    style: "Quiet Luxury",
    image: blazerImg,
    match: 91,
  },
  {
    id: 7,
    name: "Wide Leg Neutral Pants",
    category: "Bottoms",
    color: "Warm Beige",
    style: "Minimal",
    image: satinDressImg,
    match: 93,
  },
  {
    id: 8,
    name: "Sculptural Evening Layer",
    category: "Outerwear",
    color: "Charcoal",
    style: "Evening",
    image: anarkaliImg,
    match: 89,
  },
];


// =========================================================
// CURATED LOOK OF THE DAY
// =========================================================

const LOOK_OF_THE_DAY = {
  title: "Quiet Luxury Workwear",
  description:
    "A refined neutral composition built around structured tailoring, soft monochrome layering and understated luxury.",
  match: 96,
  tags: ["Minimalist", "Workwear", "Neutral"],
};


// =========================================================
// COMPONENT
// =========================================================

export default function OutfitsPage() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedItems, setSelectedItems] = useState([]);

  const [likedItems, setLikedItems] = useState([]);

  const [showSmartPairings, setShowSmartPairings] = useState(true);


  // =========================================================
  // FILTERED ITEMS
  // =========================================================

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return STYLE_ITEMS;
    }

    return STYLE_ITEMS.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);


  // =========================================================
  // SELECT / REMOVE ITEM
  // =========================================================

  const toggleSelectedItem = (item) => {
    setSelectedItems((prev) => {
      const exists = prev.some(
        (selected) => selected.id === item.id
      );

      if (exists) {
        return prev.filter(
          (selected) => selected.id !== item.id
        );
      }

      return [...prev, item];
    });
  };


  // =========================================================
  // LIKE
  // =========================================================

  const toggleLike = (id, event) => {
    event.stopPropagation();

    setLikedItems((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };


  // =========================================================
  // CLEAR LOOK
  // =========================================================

  const clearLook = () => {
    setSelectedItems([]);
  };


  // =========================================================
  // REMIX LOOK
  // =========================================================

  const remixLook = () => {
    const shuffled = [...STYLE_ITEMS]
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);

    setSelectedItems(shuffled);
  };


  // =========================================================
  // TRY COMPLETE LOOK
  // =========================================================

  const handleTryCompleteLook = () => {
    if (selectedItems.length === 0) return;

    navigate("/try-on", {
      state: {
        selectedLook: selectedItems,
      },
    });
  };


  // =========================================================
  // SMART PAIRINGS
  // =========================================================

  const smartPairings = useMemo(() => {
    const selectedIds = selectedItems.map(
      (item) => item.id
    );

    return STYLE_ITEMS
      .filter(
        (item) => !selectedIds.includes(item.id)
      )
      .sort((a, b) => b.match - a.match)
      .slice(0, 3);
  }, [selectedItems]);


  return (
    <div className="pageContainer outfitsPage">

      <div className="pageBackgroundGlow" />


      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <motion.div
        className="pageHeader"
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
      >
        <div className="badge">
          <FiStar />
          AI Mix & Match Studio
        </div>

        <h1>
          Build Your Perfect Look
        </h1>

        <p>
          Mix, match and combine fashion pieces,
          then virtually try the complete look on
          your digital avatar.
        </p>
      </motion.div>



      {/* =====================================================
          CATEGORY RAIL
      ===================================================== */}

      <motion.div
        className="categoryRail glassCard"
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
          delay: 0.1,
        }}
      >

        {CATEGORIES.map((category) => (

          <button
            key={category}
            type="button"
            className={`categoryTab ${
              activeCategory === category
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveCategory(category)
            }
          >

            {category}

            {activeCategory === category && (

              <motion.span
                layoutId="categoryIndicator"
                className="categoryIndicator"
              />

            )}

          </button>

        ))}

      </motion.div>



      <div className="outfitsLayout">


        {/* ===================================================
            LOOK OF THE DAY HERO
        =================================================== */}

        <motion.div
          className="lookOfDayCard glassCard"
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.65,
            delay: 0.15,
          }}
        >

          {/* LEFT VISUAL */}

          <div className="lookVisualStage">

            <div className="lookOrbit orbitOne" />
            <div className="lookOrbit orbitTwo" />

            <motion.div
              className="floatingLookCard lookPieceOne"
              animate={{
                y: [0, -8, 0],
                rotate: [-2, 1, -2],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
            >
              <img
                src={blazerImg}
                alt="Blazer"
              />
            </motion.div>


            <motion.div
              className="floatingLookCard lookPieceTwo"
              animate={{
                y: [0, 7, 0],
                rotate: [2, -1, 2],
              }}
              transition={{
                repeat: Infinity,
                duration: 5.8,
                ease: "easeInOut",
              }}
            >
              <img
                src={satinDressImg}
                alt="Look piece"
              />
            </motion.div>


            <motion.div
              className="floatingLookCard lookPieceThree"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4.7,
                ease: "easeInOut",
              }}
            >
              <img
                src={anarkaliImg}
                alt="Accessory"
              />
            </motion.div>


            <div className="lookMatchBubble">
              <span>
                Style Match
              </span>

              <strong>
                {LOOK_OF_THE_DAY.match}%
              </strong>
            </div>

          </div>


          {/* RIGHT INFO */}

          <div className="lookOfDayInfo">

            <span className="featuredTag">
              LOOK OF THE DAY
            </span>

            <h2>
              {LOOK_OF_THE_DAY.title}
            </h2>

            <p>
              {LOOK_OF_THE_DAY.description}
            </p>


            <div className="bannerTags">

              {LOOK_OF_THE_DAY.tags.map(
                (tag) => (

                  <span
                    key={tag}
                    className="tag"
                  >
                    {tag}
                  </span>

                )
              )}

            </div>


            <div className="lookMetrics">

              <div>
                <strong>
                  5
                </strong>

                <span>
                  Pieces
                </span>
              </div>


              <div>
                <strong>
                  {LOOK_OF_THE_DAY.match}%
                </strong>

                <span>
                  Style Match
                </span>
              </div>


              <div>
                <strong>
                  AI
                </strong>

                <span>
                  Curated
                </span>
              </div>

            </div>


            <div className="bannerActions">

              <button
                type="button"
                className="secondaryBtn"
                onClick={remixLook}
              >
                <FiRefreshCw />
                Remix This Look
              </button>


              <button
                type="button"
                className="primaryBtn"
                onClick={() => {
                  setSelectedItems(
                    STYLE_ITEMS.slice(0, 4)
                  );
                }}
              >
                <FiLayers />
                Build This Look
              </button>

            </div>

          </div>

        </motion.div>



        {/* ===================================================
            MIX & MATCH WORKSPACE
        =================================================== */}

        <div className="mixMatchWorkspace">


          {/* =================================================
              GALLERY
          ================================================= */}

          <section className="gallerySection">

            <div className="sectionHeader">

              <div>

                <span className="sectionEyebrow">
                  STYLE GALLERY
                </span>

                <h2>
                  Mix & Match Pieces
                </h2>

                <p>
                  Select pieces to build your
                  personalized outfit.
                </p>

              </div>


              <div className="galleryCount">

                {filteredItems.length}
                {" "}
                items

              </div>

            </div>



            <motion.div
              layout
              className="fashionGallery"
            >

              <AnimatePresence mode="popLayout">

                {filteredItems.map(
                  (item, index) => {

                    const selected =
                      selectedItems.some(
                        (selectedItem) =>
                          selectedItem.id ===
                          item.id
                      );

                    const liked =
                      likedItems.includes(
                        item.id
                      );


                    return (

                      <motion.div
                        layout
                        key={item.id}
                        className={`fashionCard ${
                          selected
                            ? "selected"
                            : ""
                        } ${
                          index % 4 === 0
                            ? "tallCard"
                            : ""
                        }`}
                        initial={{
                          opacity: 0,
                          scale: 0.94,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.9,
                        }}
                        whileHover={{
                          y: -6,
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                      >

                        {/* IMAGE */}

                        <div className="fashionImageWrapper">

                          <img
                            src={item.image}
                            alt={item.name}
                          />


                          <button
                            type="button"
                            className={`fashionHeartBtn ${
                              liked
                                ? "active"
                                : ""
                            }`}
                            onClick={(event) =>
                              toggleLike(
                                item.id,
                                event
                              )
                            }
                          >
                            <FiHeart
                              fill={
                                liked
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          </button>


                          <div className="matchBadge">
                            ✦ {item.match}% Match
                          </div>

                        </div>


                        {/* INFO */}

                        <div className="fashionCardInfo">

                          <div>

                            <span className="fashionCategory">
                              {item.category}
                            </span>

                            <h3>
                              {item.name}
                            </h3>

                            <p>
                              {item.color}
                              {" • "}
                              {item.style}
                            </p>

                          </div>


                          <button
                            type="button"
                            className={`addToLookBtn ${
                              selected
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              toggleSelectedItem(
                                item
                              )
                            }
                          >

                            {selected ? (
                              <>
                                <FiCheck />
                                Added
                              </>
                            ) : (
                              <>
                                <FiPlus />
                                Add to Look
                              </>
                            )}

                          </button>

                        </div>

                      </motion.div>

                    );

                  }
                )}

              </AnimatePresence>

            </motion.div>

          </section>



          {/* =================================================
              YOUR LOOK TRAY
          ================================================= */}

          <motion.aside
            className="yourLookPanel glassCard"
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.25,
            }}
          >

            <div className="yourLookHeader">

              <div>

                <span className="sectionEyebrow">
                  YOUR LOOK
                </span>

                <h3>
                  Style Canvas
                </h3>

              </div>


              <span className="selectedCount">
                {selectedItems.length}
                {" "}
                items
              </span>

            </div>



            {/* EMPTY */}

            {selectedItems.length === 0 ? (

              <div className="emptyLook">

                <div className="emptyLookIcon">
                  <FiLayers />
                </div>

                <h4>
                  Start Building Your Look
                </h4>

                <p>
                  Add pieces from the gallery
                  to create a complete outfit.
                </p>

              </div>

            ) : (

              <>

                {/* SELECTED IMAGES */}

                <div className="selectedLookStack">

                  <AnimatePresence>

                    {selectedItems.map(
                      (item, index) => (

                        <motion.div
                          key={item.id}
                          className="selectedLookItem"
                          initial={{
                            opacity: 0,
                            scale: 0.8,
                            y: 15,
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.8,
                          }}
                          style={{
                            transform:
                              `rotate(${
                                index % 2 === 0
                                  ? -2
                                  : 2
                              }deg)`,
                          }}
                        >

                          <img
                            src={item.image}
                            alt={item.name}
                          />


                          <div className="selectedLookInfo">

                            <strong>
                              {item.name}
                            </strong>

                            <small>
                              {item.category}
                            </small>

                          </div>


                          <button
                            type="button"
                            className="removeLookItemBtn"
                            onClick={() =>
                              toggleSelectedItem(
                                item
                              )
                            }
                          >
                            <FiX />
                          </button>

                        </motion.div>

                      )
                    )}

                  </AnimatePresence>

                </div>


                {/* STYLE SCORE */}

                <div className="lookScoreBox">

                  <div>

                    <span>
                      Style Harmony
                    </span>

                    <strong>
                      96%
                    </strong>

                  </div>


                  <div className="scoreBar">

                    <motion.div
                      className="scoreBarFill"
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: "96%",
                      }}
                      transition={{
                        duration: 0.8,
                      }}
                    />

                  </div>

                </div>


                {/* ACTIONS */}

                <div className="yourLookActions">

                  <button
                    type="button"
                    className="clearLookBtn"
                    onClick={clearLook}
                  >
                    Clear
                  </button>


                  <button
                    type="button"
                    className="tryFullLookBtn"
                    onClick={
                      handleTryCompleteLook
                    }
                  >
                    ✦ Try Complete Look On Me
                  </button>

                </div>

              </>

            )}

          </motion.aside>

        </div>



        {/* ===================================================
            AI SMART PAIRINGS
        =================================================== */}

        {selectedItems.length > 0 &&
          showSmartPairings && (

            <motion.section
              className="smartPairingsCard glassCard"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >

              <div className="smartPairingHeader">

                <div>

                  <span className="sectionEyebrow">
                    AI SMART PAIRINGS
                  </span>

                  <h2>
                    Complete Your Look
                  </h2>

                  <p>
                    These pieces pair beautifully
                    with your current selection.
                  </p>

                </div>


                <button
                  type="button"
                  className="closePairingsBtn"
                  onClick={() =>
                    setShowSmartPairings(false)
                  }
                >
                  <FiX />
                </button>

              </div>


              <div className="pairingsGrid">

                {smartPairings.map(
                  (item) => (

                    <motion.div
                      key={item.id}
                      className="pairingCard"
                      whileHover={{
                        y: -5,
                      }}
                    >

                      <div className="pairingImage">

                        <img
                          src={item.image}
                          alt={item.name}
                        />

                      </div>


                      <div className="pairingInfo">

                        <span>
                          {item.match}% Match
                        </span>

                        <h4>
                          {item.name}
                        </h4>

                        <small>
                          {item.category}
                        </small>


                        <button
                          type="button"
                          onClick={() =>
                            toggleSelectedItem(
                              item
                            )
                          }
                        >
                          <FiPlus />
                          Add
                        </button>

                      </div>

                    </motion.div>

                  )
                )}

              </div>

            </motion.section>

          )}



        {/* ===================================================
            FLOATING BOTTOM LOOK BAR
        =================================================== */}

        <AnimatePresence>

          {selectedItems.length > 0 && (

            <motion.div
              className="floatingLookBar glassCard"
              initial={{
                opacity: 0,
                y: 80,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 80,
              }}
            >

              <div className="floatingLookSummary">

                <div className="floatingThumbnails">

                  {selectedItems
                    .slice(0, 4)
                    .map((item) => (

                      <img
                        key={item.id}
                        src={item.image}
                        alt={item.name}
                      />

                    ))}

                </div>


                <div>

                  <strong>
                    {selectedItems.length}
                    {" "}
                    pieces selected
                  </strong>

                  <span>
                    96% Style Harmony
                  </span>

                </div>

              </div>


              <div className="floatingLookActions">

                <button
                  type="button"
                  className="floatingClearBtn"
                  onClick={clearLook}
                >
                  Clear
                </button>


                <button
                  type="button"
                  className="floatingTryBtn"
                  onClick={
                    handleTryCompleteLook
                  }
                >
                  <FiShoppingBag />
                  Try Complete Look
                  <FiChevronRight />
                </button>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </div>
  );
}