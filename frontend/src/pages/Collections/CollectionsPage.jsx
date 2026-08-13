import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  traditionalCollection,
  weddingCollection,
  festiveCollection,
} from "../../data/clothingMaster";


import {
  FiLayers,
  FiArrowRight,
  FiPlus,
  FiHeart,
  FiClock,
  FiStar,
  FiMoreHorizontal,
  FiBookmark,
  FiZap,
  FiX,
} from "react-icons/fi";

import "./CollectionsPage.css";

// Assets
import blazerImg from "../../assets/wishlist_blazer.png";
import satinDressImg from "../../assets/wishlist_satin_dress.png";
import lehengaImg from "../../assets/stylist_lehenga.png";
import sareeImg from "../../assets/stylist_saree.png";
import anarkaliImg from "../../assets/stylist_anarkali.png";


// =========================================================
// FILTERS
// =========================================================

const COLLECTION_FILTERS = [
  "All Collections",
  "My Collections",
  "AI Curated",
  "Saved Looks",
  "Recently Styled",
  "Seasonal",
];


// =========================================================
// COLLECTION DATA
// =========================================================

const COLLECTIONS_LIST = [
  {
    id: 1,
    title: "Quiet Luxury Office",
    type: "My Collection",
    itemsCount: 12,
    updated: "Updated today",
    tags: ["Workwear", "Minimal", "Neutral"],
    description:
      "Refined everyday looks built around structured tailoring, warm neutrals and timeless silhouettes.",
    images: [blazerImg, satinDressImg, anarkaliImg],
    match: 96,
  },
  {
    id: 2,
    title: "Wedding Guest Edit",
    type: "AI Curated",
    itemsCount: 9,
    updated: "Updated yesterday",
    tags: ["Wedding", "Elegant", "Festive"],
    description:
      "A polished collection of festive looks curated from your saved, styled and recommended outfits.",
    images: [lehengaImg, sareeImg, anarkaliImg],
    match: 94,
  },
  {
    id: 3,
    title: "Evening Essentials",
    type: "Saved Looks",
    itemsCount: 8,
    updated: "Updated 3 days ago",
    tags: ["Evening", "Satin", "Luxury"],
    description:
      "Your most loved evening combinations, saved looks and sophisticated statement pieces.",
    images: [satinDressImg, blazerImg, sareeImg],
    match: 91,
  },
  {
    id: 4,
    title: "Neutral Travel Capsule",
    type: "AI Curated",
    itemsCount: 14,
    updated: "Updated Aug 5",
    tags: ["Travel", "Layering", "Neutral"],
    description:
      "Easy-to-style travel pieces grouped around versatility, comfort and coordinated neutral tones.",
    images: [blazerImg, anarkaliImg, satinDressImg],
    match: 93,
  },
  {
    id: 5,
    title: "Festive Favorites",
    type: "Seasonal",
    itemsCount: 11,
    updated: "Updated Aug 3",
    tags: ["Traditional", "Festive", "Color"],
    description:
      "Seasonal favorites from your previously styled and saved traditional looks.",
    images: [lehengaImg, sareeImg, anarkaliImg],
    match: 97,
  },
  {
    id: 6,
    title: "Minimal Everyday",
    type: "My Collection",
    itemsCount: 16,
    updated: "Updated Aug 1",
    tags: ["Casual", "Minimal", "Everyday"],
    description:
      "Your go-to minimal combinations organized from your wardrobe and recent styling history.",
    images: [blazerImg, satinDressImg, anarkaliImg],
    match: 95,
  },
];


// =========================================================
// RECENTLY STYLED
// =========================================================

const RECENTLY_STYLED = [
  {
    id: 1,
    title: "Emerald Silk Saree",
    action: "Saved to Wedding Guest Edit",
    time: "Today",
    image: sareeImg,
  },
  {
    id: 2,
    title: "Neutral Office Layering",
    action: "Virtual Try-On Completed",
    time: "Yesterday",
    image: blazerImg,
  },
  {
    id: 3,
    title: "Ivory Gold Anarkali",
    action: "Added to Festive Favorites",
    time: "Aug 5",
    image: anarkaliImg,
  },
  {
    id: 4,
    title: "Champagne Evening Look",
    action: "Saved to Evening Essentials",
    time: "Aug 3",
    image: satinDressImg,
  },
];


// =========================================================
// SMART COLLECTIONS
// =========================================================

const SMART_COLLECTIONS = [
  {
    id: 1,
    title: "Work Ready",
    looks: 8,
    relevance: 94,
    image: blazerImg,
  },
  {
    id: 2,
    title: "Wedding Season",
    looks: 6,
    relevance: 91,
    image: lehengaImg,
  },
  {
    id: 3,
    title: "Neutral Luxury",
    looks: 12,
    relevance: 97,
    image: satinDressImg,
  },
];


// =========================================================
// COMPONENT
// =========================================================

export default function CollectionsPage() {
  const [activeFilter, setActiveFilter] =
    useState("All Collections");

  const [selectedCollection, setSelectedCollection] =
    useState(null);

  const [likedCollections, setLikedCollections] =
    useState([]);

  const [savedSmartCollections, setSavedSmartCollections] =
    useState([]);


  // =========================================================
  // FILTER
  // =========================================================

  const filteredCollections = useMemo(() => {
    if (activeFilter === "All Collections") {
      return COLLECTIONS_LIST;
    }

    return COLLECTIONS_LIST.filter(
      (item) => item.type === activeFilter
    );
  }, [activeFilter]);


  // =========================================================
  // LIKE COLLECTION
  // =========================================================

  const toggleLike = (id, event) => {
    event.stopPropagation();

    setLikedCollections((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };


  // =========================================================
  // SAVE SMART COLLECTION
  // =========================================================

  const saveSmartCollection = (id) => {
    setSavedSmartCollections((prev) =>
      prev.includes(id)
        ? prev
        : [...prev, id]
    );
  };


  return (
    <div className="pageContainer collectionsPage">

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
          <FiLayers />
          Personal Style Library
        </div>

        <h1>
          Your Curated Style Collections
        </h1>

        <p>
          Organize saved looks, previously styled outfits
          and AI-curated combinations into your personal
          fashion archive.
        </p>

      </motion.div>



      {/* =====================================================
          FILTER BAR
      ===================================================== */}

      <motion.div
        className="collectionFilterBar glassCard"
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

        <div className="filterTabs">

          {COLLECTION_FILTERS.map((filter) => (

            <button
              type="button"
              key={filter}
              className={`collectionFilterBtn ${
                activeFilter === filter
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveFilter(filter)
              }
            >

              {filter}

              {activeFilter === filter && (

                <motion.span
                  className="filterActiveBg"
                  layoutId="collectionFilterActive"
                />

              )}

            </button>

          ))}

        </div>


        <button
          type="button"
          className="createCollectionBtn"
        >
          <FiPlus />
          Create Collection
        </button>

      </motion.div>



      <div className="collectionsLayout">


        {/* ===================================================
            STYLE ARCHIVE HERO
        =================================================== */}

        <motion.section
          className="styleArchiveHero glassCard"
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
        >

          {/* LEFT CONTENT */}

          <div className="archiveHeroContent">

            <span className="archiveEyebrow">
              YOUR STYLE ARCHIVE
            </span>

            <h2>
              Your Fashion Story,
              <br />
              Beautifully Organized
            </h2>

            <p>
              Your library grows every time you save,
              style or virtually try a look.
            </p>


            <div className="archiveStats">

              <div className="archiveStat">
                <strong>
                  36
                </strong>

                <span>
                  Saved Looks
                </span>
              </div>


              <div className="archiveStat">
                <strong>
                  8
                </strong>

                <span>
                  Collections
                </span>
              </div>


              <div className="archiveStat">
                <strong>
                  5
                </strong>

                <span>
                  AI Capsules
                </span>
              </div>

            </div>


            <div className="signatureStyleBox">

              <span>
                Your Signature Style
              </span>

              <strong>
                Minimal Elegance
              </strong>

              <small>
                Warm Neutral • Refined • Modern
              </small>

            </div>


            <button
              type="button"
              className="archiveExploreBtn"
            >
              Explore My Archive

              <FiArrowRight />
            </button>

          </div>



          {/* RIGHT FLOATING GLASS PHOTO STACK */}

          <div className="archiveVisual">

            <div className="archiveGlow" />

            <div className="archiveOrbit orbitA" />
            <div className="archiveOrbit orbitB" />


            <motion.div
              className="archivePhoto archivePhotoOne"
              animate={{
                y: [0, -10, 0],
                rotate: [-7, -4, -7],
              }}
              transition={{
                repeat: Infinity,
                duration: 6,
                ease: "easeInOut",
              }}
            >

              <img
                src={lehengaImg}
                alt="Wedding collection"
              />

              <span>
                Wedding Edit
              </span>

            </motion.div>


            <motion.div
              className="archivePhoto archivePhotoTwo"
              animate={{
                y: [0, 8, 0],
                rotate: [5, 2, 5],
              }}
              transition={{
                repeat: Infinity,
                duration: 5.2,
                ease: "easeInOut",
              }}
            >

              <img
                src={blazerImg}
                alt="Office collection"
              />

              <span>
                Work Capsule
              </span>

            </motion.div>


            <motion.div
              className="archivePhoto archivePhotoThree"
              animate={{
                y: [0, -6, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                repeat: Infinity,
                duration: 5.8,
                ease: "easeInOut",
              }}
            >

              <img
                src={satinDressImg}
                alt="Evening collection"
              />

              <span>
                Evening Edit
              </span>

            </motion.div>


            <motion.div
              className="archiveMatchGlass"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >

              <FiStar />

              <div>
                <small>
                  Style Identity
                </small>

                <strong>
                  96% Defined
                </strong>
              </div>

            </motion.div>

          </div>

        </motion.section>



        {/* ===================================================
            MY COLLECTIONS
        =================================================== */}

        <section className="collectionsSection">

          <div className="collectionSectionHeader">

            <div>

              <span className="sectionEyebrow">
                MY COLLECTIONS
              </span>

              <h2>
                Your Style Folders
              </h2>

              <p>
                Saved, styled and curated looks grouped
                around your lifestyle.
              </p>

            </div>


            <span className="collectionCountBadge">
              {filteredCollections.length}
              {" "}
              Collections
            </span>

          </div>



          <motion.div
            layout
            className="collectionsGrid"
          >

            <AnimatePresence mode="popLayout">

              {filteredCollections.map(
                (collection, index) => {

                  const isLiked =
                    likedCollections.includes(
                      collection.id
                    );


                  return (

                    <motion.article
                      layout
                      key={collection.id}
                      className="collectionFolderCard glassCard"
                      initial={{
                        opacity: 0,
                        y: 25,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.92,
                      }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.4,
                      }}
                      whileHover={{
                        y: -7,
                      }}
                      onClick={() =>
                        setSelectedCollection(
                          collection
                        )
                      }
                    >

                      {/* COLLAGE */}

                      <div className="collectionCollage">

                        <div className="collectionMainImage">

                          <img
                            src={
                              collection.images[0]
                            }
                            alt={
                              collection.title
                            }
                          />

                        </div>


                        <div className="collectionSmallImages">

                          <img
                            src={
                              collection.images[1]
                            }
                            alt=""
                          />

                          <div className="lastCollectionImage">

                            <img
                              src={
                                collection.images[2]
                              }
                              alt=""
                            />

                            <span>
                              +
                              {Math.max(
                                collection.itemsCount -
                                  3,
                                0
                              )}
                            </span>

                          </div>

                        </div>


                        <span className="collectionTypeBadge">
                          {collection.type}
                        </span>


                        <button
                          type="button"
                          className={`collectionHeartBtn ${
                            isLiked
                              ? "active"
                              : ""
                          }`}
                          onClick={(event) =>
                            toggleLike(
                              collection.id,
                              event
                            )
                          }
                        >
                          <FiHeart
                            fill={
                              isLiked
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>

                      </div>



                      {/* CONTENT */}

                      <div className="collectionFolderContent">

                        <div className="collectionFolderTop">

                          <div>

                            <h3>
                              {collection.title}
                            </h3>

                            <span>
                              {collection.itemsCount}
                              {" "}
                              Looks
                            </span>

                          </div>


                          <button
                            type="button"
                            className="collectionMoreBtn"
                            onClick={(event) =>
                              event.stopPropagation()
                            }
                          >
                            <FiMoreHorizontal />
                          </button>

                        </div>


                        <p>
                          {collection.description}
                        </p>


                        <div className="collectionTags">

                          {collection.tags.map(
                            (tag) => (

                              <span key={tag}>
                                {tag}
                              </span>

                            )
                          )}

                        </div>


                        <div className="collectionFolderFooter">

                          <div>

                            <small>
                              {collection.updated}
                            </small>

                            <strong>
                              ✦ {collection.match}%
                              relevance
                            </strong>

                          </div>


                          <button
                            type="button"
                            className="exploreCollectionBtn"
                            onClick={(event) => {
                              event.stopPropagation();

                              setSelectedCollection(
                                collection
                              );
                            }}
                          >
                            Explore

                            <FiArrowRight />
                          </button>

                        </div>

                      </div>

                    </motion.article>

                  );

                }
              )}

            </AnimatePresence>

          </motion.div>

        </section>



        {/* ===================================================
            RECENTLY STYLED
        =================================================== */}

        <section className="recentlyStyledSection">

          <div className="collectionSectionHeader">

            <div>

              <span className="sectionEyebrow">
                RECENTLY STYLED
              </span>

              <h2>
                Your Recent Style Journey
              </h2>

              <p>
                Looks you recently styled, saved or tried on.
              </p>

            </div>

          </div>



          <div className="recentlyStyledRail">

            {RECENTLY_STYLED.map(
              (item, index) => (

                <motion.div
                  key={item.id}
                  className="recentStyleCard glassCard"
                  initial={{
                    opacity: 0,
                    x: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                >

                  <div className="recentStyleImage">

                    <img
                      src={item.image}
                      alt={item.title}
                    />

                    <span>
                      <FiClock />
                      {item.time}
                    </span>

                  </div>


                  <div className="recentStyleInfo">

                    <h4>
                      {item.title}
                    </h4>

                    <p>
                      {item.action}
                    </p>

                  </div>

                </motion.div>

              )
            )}

          </div>

        </section>



        {/* ===================================================
            AI SMART COLLECTIONS
        =================================================== */}

        <motion.section
          className="smartCollectionsSection glassCard"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >

          <div className="smartCollectionHeader">

            <div>

              <span className="sectionEyebrow">
                AI SMART COLLECTIONS
              </span>

              <h2>
                Suggested From Your Style Activity
              </h2>

              <p>
                AI has grouped your saved and styled
                looks into collections you may want
                to keep.
              </p>

            </div>


            <div className="smartAiIcon">
              <FiZap />
            </div>

          </div>



          <div className="smartCollectionsGrid">

            {SMART_COLLECTIONS.map(
              (collection) => {

                const saved =
                  savedSmartCollections.includes(
                    collection.id
                  );


                return (

                  <motion.div
                    key={collection.id}
                    className="smartCollectionCard"
                    whileHover={{
                      y: -6,
                      rotateX: 2,
                    }}
                  >

                    <div className="smartCollectionImage">

                      <img
                        src={collection.image}
                        alt={collection.title}
                      />

                      <span className="smartRelevance">
                        {collection.relevance}%
                      </span>

                    </div>


                    <div className="smartCollectionInfo">

                      <h4>
                        {collection.title}
                      </h4>

                      <span>
                        {collection.looks}
                        {" "}
                        Looks
                      </span>


                      <button
                        type="button"
                        className={
                          saved
                            ? "savedSmartBtn"
                            : "saveSmartBtn"
                        }
                        onClick={() =>
                          saveSmartCollection(
                            collection.id
                          )
                        }
                      >

                        {saved ? (
                          <>
                            <FiBookmark />
                            Saved
                          </>
                        ) : (
                          <>
                            <FiPlus />
                            Save as Collection
                          </>
                        )}

                      </button>

                    </div>

                  </motion.div>

                );

              }
            )}

          </div>

        </motion.section>



        {/* ===================================================
            STYLE EVOLUTION
        =================================================== */}

        <motion.section
          className="styleEvolutionCard glassCard"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >

          <div className="styleEvolutionLeft">

            <span className="sectionEyebrow">
              YOUR STYLE EVOLUTION
            </span>

            <h2>
              Your Taste Is Becoming More Refined
            </h2>

            <p>
              Based on the outfits you save, style and
              virtually try.
            </p>


            <div className="evolutionTimeline">

              <div className="timelineLine" />

              <div className="timelinePoint active">
                <span />
                <small>
                  Classic
                </small>
              </div>

              <div className="timelinePoint active">
                <span />
                <small>
                  Minimal
                </small>
              </div>

              <div className="timelinePoint active">
                <span />
                <small>
                  Neutral
                </small>
              </div>

              <div className="timelinePoint current">
                <span />
                <small>
                  Quiet Luxury
                </small>
              </div>

            </div>

          </div>



          <div className="styleEvolutionStats">

            <div className="evolutionStatCard">

              <span>
                Most Saved Colors
              </span>

              <div className="colorPreferenceRow">

                <i
                  style={{
                    background: "#e8dfd2",
                  }}
                />

                <i
                  style={{
                    background: "#c8b49b",
                  }}
                />

                <i
                  style={{
                    background: "#222222",
                  }}
                />

                <i
                  style={{
                    background: "#315b46",
                  }}
                />

              </div>

            </div>


            <div className="evolutionStatCard">

              <span>
                Most Styled Occasion
              </span>

              <strong>
                Workwear
              </strong>

              <small>
                42% of styled looks
              </small>

            </div>


            <div className="evolutionStatCard">

              <span>
                Preferred Style
              </span>

              <strong>
                Minimal Elegance
              </strong>

              <small>
                96% confidence
              </small>

            </div>

          </div>

        </motion.section>

      </div>



      {/* =====================================================
          COLLECTION PREVIEW DRAWER
      ===================================================== */}

      <AnimatePresence>

        {selectedCollection && (

          <>

            <motion.div
              className="collectionDrawerBackdrop"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setSelectedCollection(null)
              }
            />


            <motion.aside
              className="collectionPreviewDrawer glassCard"
              initial={{
                x: 420,
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: 420,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 28,
              }}
            >

              <div className="drawerTop">

                <div>

                  <span className="sectionEyebrow">
                    COLLECTION
                  </span>

                  <h3>
                    {selectedCollection.title}
                  </h3>

                </div>


                <button
                  type="button"
                  className="drawerCloseBtn"
                  onClick={() =>
                    setSelectedCollection(null)
                  }
                >
                  <FiX />
                </button>

              </div>


              <div className="drawerCollage">

                {selectedCollection.images.map(
                  (image, index) => (

                    <img
                      key={index}
                      src={image}
                      alt=""
                    />

                  )
                )}

              </div>


              <div className="drawerCollectionMeta">

                <span>
                  {selectedCollection.itemsCount}
                  {" "}
                  Looks
                </span>

                <span>
                  {selectedCollection.match}%
                  {" "}
                  Relevance
                </span>

              </div>


              <p>
                {selectedCollection.description}
              </p>


              <div className="drawerTags">

                {selectedCollection.tags.map(
                  (tag) => (

                    <span key={tag}>
                      {tag}
                    </span>

                  )
                )}

              </div>


              <div className="drawerActions">

                <button
                  type="button"
                  className="drawerSecondaryBtn"
                >
                  <FiPlus />
                  Add New Look
                </button>


                <button
                  type="button"
                  className="drawerPrimaryBtn"
                >
                  Open Collection

                  <FiArrowRight />
                </button>

              </div>

            </motion.aside>

          </>

        )}

      </AnimatePresence>

    </div>
  );
}