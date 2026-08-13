import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiUploadCloud,
  FiImage,
  FiCheck,
  FiRotateCw,
  FiHeart,
  FiShoppingBag,
  FiRefreshCw,
  FiTrash2,
  FiChevronDown,
} from "react-icons/fi";

import ThreeTryOn from "../../components/ThreeTryOn";
import "./TryOnPage.css";

export default function TryOnPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const fileInputRef = useRef(null);

  // Outfit received from AI Stylist page
  const stylistOutfit = location.state?.selectedOutfit || null;

  const [uploadedOutfit, setUploadedOutfit] = useState(null);
  const [outfitPreview, setOutfitPreview] = useState(null);

  const [tryOnStatus, setTryOnStatus] = useState("ready");
  // ready | analyzing | generating | completed

  const [advancedOpen, setAdvancedOpen] = useState(false);

  const [selectedFabric, setSelectedFabric] = useState("Original");
  const [selectedFit, setSelectedFit] = useState("Original");

  const [selectedColor, setSelectedColor] = useState("#d9c3aa");

  // =========================================================
  // LOAD OUTFIT COMING FROM AI STYLIST
  // =========================================================

  useEffect(() => {
    if (!stylistOutfit) return;

    setUploadedOutfit({
      name: stylistOutfit.title || "Selected Outfit",
      category: stylistOutfit.tag || "AI Stylist Recommendation",
      subtitle: stylistOutfit.subtitle || "",
      source: "AI Stylist",
      image: stylistOutfit.image,
    });

    setOutfitPreview(stylistOutfit.image);

    setTryOnStatus("ready");
  }, [stylistOutfit]);

  // =========================================================
  // FILE SELECT
  // =========================================================

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload JPG, PNG or WEBP image.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setUploadedOutfit({
      name: file.name,
      category: "Uploaded Outfit",
      subtitle: "Ready for AI Try-On",
      source: "Upload",
      file,
      image: previewUrl,
    });

    setOutfitPreview(previewUrl);

    setTryOnStatus("ready");
  };

  // =========================================================
  // DRAG & DROP
  // =========================================================

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();

    const file = event.dataTransfer.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload JPG, PNG or WEBP image.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setUploadedOutfit({
      name: file.name,
      category: "Uploaded Outfit",
      subtitle: "Ready for AI Try-On",
      source: "Upload",
      file,
      image: previewUrl,
    });

    setOutfitPreview(previewUrl);

    setTryOnStatus("ready");
  };

  // =========================================================
  // REMOVE OUTFIT
  // =========================================================

  const handleRemoveOutfit = () => {
    setUploadedOutfit(null);
    setOutfitPreview(null);
    setTryOnStatus("ready");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================================================
  // SIMULATED AI TRY ON
  // Later replace this with actual API
  // =========================================================

  const handleGenerateTryOn = () => {
    if (!uploadedOutfit) return;

    setTryOnStatus("analyzing");

    setTimeout(() => {
      setTryOnStatus("generating");
    }, 1200);

    setTimeout(() => {
      setTryOnStatus("completed");
    }, 3200);
  };

  // =========================================================
  // RESET TRY ON
  // =========================================================

  const handleResetTryOn = () => {
    setTryOnStatus("ready");
  };

  // =========================================================
  // STATUS STEP
  // =========================================================

  const getStepClass = (step) => {
    if (!uploadedOutfit) {
      return step === 1 ? "active" : "";
    }

    if (tryOnStatus === "ready") {
      return step === 1 ? "completed" : step === 2 ? "active" : "";
    }

    if (tryOnStatus === "analyzing") {
      return step === 1
        ? "completed"
        : step === 2
        ? "active"
        : "";
    }

    if (tryOnStatus === "generating") {
      return step <= 2
        ? "completed"
        : step === 3
        ? "active"
        : "";
    }

    if (tryOnStatus === "completed") {
      return "completed";
    }

    return "";
  };

  return (
    <div className="pageContainer tryOnPage">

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
          ✦ AI Virtual Try-On
        </div>

        <h1>
          Try Any Outfit on Your Digital Avatar
        </h1>

        <p>
          Upload any outfit image and preview how it could
          look on your personalized 3D model.
        </p>
      </motion.div>


      {/* =====================================================
          PROCESS STEPS
      ===================================================== */}

      <motion.div
        className="tryOnSteps"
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
        <div className={`tryStep ${getStepClass(1)}`}>
          <span className="stepNumber">
            {uploadedOutfit ? <FiCheck /> : "1"}
          </span>

          <div>
            <strong>
              Upload Outfit
            </strong>

            <small>
              Choose your garment
            </small>
          </div>
        </div>

        <div className="stepLine" />

        <div className={`tryStep ${getStepClass(2)}`}>
          <span className="stepNumber">
            {tryOnStatus === "generating" ||
            tryOnStatus === "completed"
              ? <FiCheck />
              : "2"}
          </span>

          <div>
            <strong>
              AI Analysis
            </strong>

            <small>
              Detect style & garment
            </small>
          </div>
        </div>

        <div className="stepLine" />

        <div className={`tryStep ${getStepClass(3)}`}>
          <span className="stepNumber">
            {tryOnStatus === "completed"
              ? <FiCheck />
              : "3"}
          </span>

          <div>
            <strong>
              Virtual Try-On
            </strong>

            <small>
              Generate your look
            </small>
          </div>
        </div>
      </motion.div>


      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div className="tryOnGrid">

        {/* ===================================================
            LEFT SIDE
        =================================================== */}

        <motion.div
          className="tryOnControls"
          initial={{
            opacity: 0,
            x: -30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
        >

          {/* =================================================
              UPLOAD OUTFIT
          ================================================= */}

          <div className="controlCard glassCard">

            <div className="controlCardHeader">
              <div>
                <span className="sectionEyebrow">
                  YOUR OUTFIT
                </span>

                <h3>
                  <FiImage />
                  Upload Outfit
                </h3>
              </div>
            </div>


            {!outfitPreview ? (

              <div
                className="outfitUploadZone"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >

                <div className="uploadIconCircle">
                  <FiUploadCloud />
                </div>

                <h4>
                  Upload Your Outfit
                </h4>

                <p>
                  Drag & drop an outfit image here
                  or click to browse
                </p>

                <button
                  type="button"
                  className="browseOutfitBtn"
                  onClick={(event) => {
                    event.stopPropagation();

                    fileInputRef.current?.click();
                  }}
                >
                  Browse Outfit
                </button>

                <small>
                  JPG • PNG • WEBP
                </small>

              </div>

            ) : (

              <div className="uploadedOutfitCard">

                <div className="uploadedImageWrapper">

                  <img
                    src={outfitPreview}
                    alt={
                      uploadedOutfit?.name ||
                      "Uploaded outfit"
                    }
                  />

                  <button
                    type="button"
                    className="removeOutfitBtn"
                    onClick={handleRemoveOutfit}
                    aria-label="Remove outfit"
                  >
                    <FiTrash2 />
                  </button>

                </div>


                <div className="uploadedOutfitInfo">

                  <div className="readyStatus">
                    <FiCheck />
                    Ready for Virtual Try-On
                  </div>

                  <h4>
                    {uploadedOutfit?.name}
                  </h4>

                  {uploadedOutfit?.subtitle && (
                    <p>
                      {uploadedOutfit.subtitle}
                    </p>
                  )}

                  <small>
                    {uploadedOutfit?.source ===
                    "AI Stylist"
                      ? "Imported from AI Stylist"
                      : "Uploaded from your device"}
                  </small>


                  <button
                    type="button"
                    className="replaceOutfitBtn"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                  >
                    <FiRefreshCw />
                    Replace Outfit
                  </button>

                </div>

              </div>

            )}


            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={handleFileSelect}
            />

          </div>


          {/* =================================================
              GARMENT ANALYSIS
          ================================================= */}

          {uploadedOutfit && (

            <motion.div
              className="controlCard glassCard garmentAnalysisCard"
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >

              <div className="analysisHeader">

                <div>
                  <span className="sectionEyebrow">
                    AI GARMENT ANALYSIS
                  </span>

                  <h3>
                    Outfit Details
                  </h3>
                </div>

                <span className="analysisConfidence">
                  97%
                </span>

              </div>


              <div className="analysisGrid">

                <div className="analysisItem">
                  <small>
                    Garment
                  </small>

                  <strong>
                    {uploadedOutfit.category ||
                      "Detected Outfit"}
                  </strong>
                </div>


                <div className="analysisItem">
                  <small>
                    Source
                  </small>

                  <strong>
                    {uploadedOutfit.source}
                  </strong>
                </div>


                <div className="analysisItem">
                  <small>
                    Image
                  </small>

                  <strong>
                    Ready
                  </strong>
                </div>


                <div className="analysisItem">
                  <small>
                    Status
                  </small>

                  <strong>
                    AI Compatible
                  </strong>
                </div>

              </div>

            </motion.div>

          )}


          {/* =================================================
              ADVANCED CUSTOMIZATION
          ================================================= */}

          <div className="controlCard glassCard advancedCard">

            <button
              type="button"
              className="advancedToggle"
              onClick={() =>
                setAdvancedOpen((prev) => !prev)
              }
            >

              <span>
                Advanced Customization
              </span>

              <FiChevronDown
                className={
                  advancedOpen
                    ? "advancedArrow open"
                    : "advancedArrow"
                }
              />

            </button>


            {advancedOpen && (

              <motion.div
                className="advancedContent"
                initial={{
                  opacity: 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                }}
              >

                {/* FABRIC */}

                <div className="advancedGroup">

                  <small className="advancedLabel">
                    Fabric Finish
                  </small>

                  <div className="advancedOptions">

                    {[
                      "Original",
                      "Satin",
                      "Cotton",
                      "Linen",
                    ].map((fabric) => (

                      <button
                        type="button"
                        key={fabric}
                        className={`advancedChip ${
                          selectedFabric === fabric
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedFabric(fabric)
                        }
                      >
                        {fabric}
                      </button>

                    ))}

                  </div>

                </div>


                {/* FIT */}

                <div className="advancedGroup">

                  <small className="advancedLabel">
                    Garment Fit
                  </small>

                  <div className="advancedOptions">

                    {[
                      "Original",
                      "Fitted",
                      "Relaxed",
                    ].map((fit) => (

                      <button
                        type="button"
                        key={fit}
                        className={`advancedChip ${
                          selectedFit === fit
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedFit(fit)
                        }
                      >
                        {fit}
                      </button>

                    ))}

                  </div>

                </div>


                {/* COLOR */}

                <div className="advancedGroup">

                  <small className="advancedLabel">
                    Color Variation
                  </small>

                  <div className="swatchRow">

                    {[
                      "#d9c3aa",
                      "#171717",
                      "#8b2635",
                      "#315c46",
                      "#e8d7c0",
                      "#ffffff",
                    ].map((hex) => (

                      <button
                        type="button"
                        key={hex}
                        className={`swatch ${
                          selectedColor === hex
                            ? "active"
                            : ""
                        }`}
                        style={{
                          background: hex,
                        }}
                        onClick={() =>
                          setSelectedColor(hex)
                        }
                        aria-label={`Select ${hex}`}
                      />

                    ))}

                  </div>

                </div>

              </motion.div>

            )}

          </div>


          {/* =================================================
              MAIN CTA
          ================================================= */}

          <button
            type="button"
            className={`generateTryOnBtn ${
              tryOnStatus === "analyzing" ||
              tryOnStatus === "generating"
                ? "processing"
                : ""
            }`}
            disabled={
              !uploadedOutfit ||
              tryOnStatus === "analyzing" ||
              tryOnStatus === "generating"
            }
            onClick={handleGenerateTryOn}
          >

            {tryOnStatus === "analyzing" ||
            tryOnStatus === "generating" ? (

              <>
                <span className="aiSpinner" />

                Creating Your Look...
              </>

            ) : tryOnStatus === "completed" ? (

              <>
                <FiRefreshCw />
                Generate Again
              </>

            ) : (

              <>
                ✦ Try This Outfit On Me
              </>

            )}

          </button>

        </motion.div>


        {/* ===================================================
            RIGHT SIDE
        =================================================== */}

        <motion.div
          className="tryOnStudio"
          initial={{
            opacity: 0,
            x: 30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.3,
          }}
        >

          <div className="studioCard glassCard">

            {/* ===============================================
                TOP BAR
            =============================================== */}

            <div className="studioTopBar">

              <div>

                <span className="sectionEyebrow">
                  VIRTUAL TRY-ON PREVIEW
                </span>

                <h3>
                  Your Personalized 3D Avatar
                </h3>

                <p>
                  {uploadedOutfit
                    ? uploadedOutfit.name
                    : "Upload an outfit to begin"}
                </p>

              </div>


              {tryOnStatus === "completed" && (

                <span className="tryOnCompleteBadge">
                  <FiCheck />
                  Try-On Ready
                </span>

              )}

            </div>


            {/* ===============================================
                3D CANVAS
            =============================================== */}

            <div className="studioCanvasContainer">

              <ThreeTryOn />


              {/* NO OUTFIT */}

              {!uploadedOutfit && (

                <div className="studioStateOverlay emptyState">

                  <div className="studioStateIcon">
                    <FiUploadCloud />
                  </div>

                  <h3>
                    Upload an Outfit to Start
                  </h3>

                  <p>
                    Your digital avatar is ready.
                    Add an outfit image to begin your
                    virtual try-on.
                  </p>

                  <button
                    type="button"
                    className="studioUploadBtn"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                  >
                    <FiUploadCloud />
                    Upload Outfit
                  </button>

                </div>

              )}


              {/* READY */}

              {uploadedOutfit &&
                tryOnStatus === "ready" && (

                  <div className="studioStateOverlay readyState">

                    <div className="selectedGarmentPreview">

                      <img
                        src={outfitPreview}
                        alt={uploadedOutfit.name}
                      />

                    </div>

                    <div className="readyText">

                      <FiCheck />

                      <span>
                        Outfit Ready
                      </span>

                    </div>

                    <small>
                      Click “Try This Outfit On Me”
                      to generate the virtual fit.
                    </small>

                  </div>

                )}


              {/* ANALYZING */}

              {tryOnStatus === "analyzing" && (

                <div className="studioStateOverlay processingState">

                  <span className="largeAiSpinner" />

                  <h3>
                    Analyzing Your Outfit
                  </h3>

                  <p>
                    Detecting garment type, style,
                    shape and visual details...
                  </p>

                  <div className="processingChecklist">

                    <span className="active">
                      <FiCheck />
                      Outfit detected
                    </span>

                    <span>
                      Garment analysis
                    </span>

                    <span>
                      Preparing avatar
                    </span>

                  </div>

                </div>

              )}


              {/* GENERATING */}

              {tryOnStatus === "generating" && (

                <div className="studioStateOverlay processingState">

                  <span className="largeAiSpinner" />

                  <h3>
                    Creating Your Look
                  </h3>

                  <p>
                    AI is matching the outfit with
                    your 3D avatar and generating the
                    virtual fit.
                  </p>

                  <div className="processingChecklist">

                    <span className="done">
                      <FiCheck />
                      Outfit analyzed
                    </span>

                    <span className="active">
                      <FiCheck />
                      Matching proportions
                    </span>

                    <span>
                      Rendering virtual fit
                    </span>

                  </div>

                </div>

              )}

            </div>


            {/* ===============================================
                RESULT BAR
            =============================================== */}

            <div className="studioBottomBar">

              {tryOnStatus === "completed" ? (

                <>
                  <div className="fitMetrics">

                    <span className="resultLabel">
                      AI TRY-ON RESULT
                    </span>

                    <span>
                      Garment Alignment:
                      {" "}
                      <strong>
                        98% Match
                      </strong>
                    </span>

                    <span>
                      Fabric: {selectedFabric}
                      {" • "}
                      Fit: {selectedFit}
                    </span>

                  </div>


                  <div className="studioActions">

                    <button
                      type="button"
                      className="secondaryBtn"
                      onClick={handleResetTryOn}
                    >
                      <FiRotateCw />
                      Try Again
                    </button>


                    <button
                      type="button"
                      className="secondaryBtn"
                    >
                      <FiHeart />
                      Save Look
                    </button>


                    <button
                      type="button"
                      className="secondaryBtn"
                      onClick={() =>
                        navigate("/wardrobe")
                      }
                    >
                      + Wardrobe
                    </button>


                    <button
                      type="button"
                      className="primaryBtn"
                    >
                      <FiShoppingBag />
                      Add to Cart
                    </button>

                  </div>
                </>

              ) : (

                <div className="studioWaitingBar">

                  <span>
                    {uploadedOutfit
                      ? "Your outfit is ready for AI virtual try-on."
                      : "Upload an outfit image to begin."}
                  </span>

                </div>

              )}

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}