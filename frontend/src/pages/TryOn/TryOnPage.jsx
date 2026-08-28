import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiUploadCloud,
  FiCheck,
  FiRotateCw,
  FiHeart,
  FiShoppingBag,
  FiRefreshCw,
  FiTrash2,
  FiChevronDown,
  FiUser,
} from "react-icons/fi";

import ThreeTryOn from "../../components/ThreeTryOn";
import "./TryOnPage.css";

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export default function TryOnPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const userFileInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const stylistOutfit = location.state?.selectedOutfit || null;

  const [uploadedOutfit, setUploadedOutfit] = useState(null);
  const [outfitPreview, setOutfitPreview] = useState(null);

  const [userPhoto, setUserPhoto] = useState(null);
  const [userPreview, setUserPreview] = useState(null);

  const [tryOnStatus, setTryOnStatus] = useState("ready");
  // ready | analyzing | generating | completed | error
  const [tryOnResult, setTryOnResult] = useState(null);
  const [tryOnError, setTryOnError] = useState("");

  const [selectedPipeline, setSelectedPipeline] = useState("mask-free");
  const [selectedCategory, setSelectedCategory] = useState("overall");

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
  // OUTFIT FILE HANDLERS
  // =========================================================

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload JPG, PNG or WEBP image.");
      return;
    }

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_FILE_SIZE) {
      alert("Selected image is too large. Please select an image smaller than 5MB.");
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

  const handleRemoveOutfit = () => {
    setUploadedOutfit(null);
    setOutfitPreview(null);
    setTryOnStatus("ready");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================================================
  // USER PHOTO HANDLERS
  // =========================================================

  const handleUserFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload JPG, PNG or WEBP image.");
      return;
    }

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    if (file.size > MAX_FILE_SIZE) {
      alert("Selected portrait image is too large. Please select an image smaller than 5MB.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setUserPhoto({
      name: file.name,
      file,
      image: previewUrl,
    });
    setUserPreview(previewUrl);
    setTryOnStatus("ready");
  };

  const handleRemoveUserPhoto = () => {
    setUserPhoto(null);
    setUserPreview(null);
    setTryOnStatus("ready");
    if (userFileInputRef.current) {
      userFileInputRef.current.value = "";
    }
  };

  // =========================================================
  // SIMULATED AI TRY ON
  // Later replace this with actual API
  // =========================================================

  const handleGenerateTryOn = async () => {
    if (!uploadedOutfit || !userPreview) {
      alert("Please upload your portrait and select an outfit first.");
      return;
    }

    setTryOnStatus("analyzing");
    setTryOnError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("You must be logged in to perform Virtual Try-On.");
      }

      // Convert person image to Base64
      let personBase64 = "";
      if (userPhoto && userPhoto.file) {
        personBase64 = await toBase64(userPhoto.file);
      } else {
        personBase64 = userPreview;
      }

      // Convert outfit image to Base64 (if custom uploaded)
      let outfitBase64 = "";
      if (uploadedOutfit.file) {
        outfitBase64 = await toBase64(uploadedOutfit.file);
      }

      const payload = {
        personImage: personBase64,
        outfitName: !uploadedOutfit.file ? uploadedOutfit.name : undefined,
        outfitImage: uploadedOutfit.file ? outfitBase64 : undefined,
        pipeline: selectedPipeline,
        category: selectedCategory,
      };

      setTryOnStatus("generating");

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 180000); // 3 minutes timeout

      const response = await fetch("http://localhost:5000/api/tryon", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to generate virtual try-on result.");
      }

      setTryOnResult(data.resultImageUrl);
      setTryOnStatus("completed");
    } catch (error) {
      console.error(error);
      if (error.name === "AbortError") {
        setTryOnError("Request timed out. Virtual try-on inference took too long. Please try again.");
      } else {
        setTryOnError(error.message || "Failed to complete virtual try-on.");
      }
      setTryOnStatus("error");
    }
  };

  // =========================================================
  // RESET TRY ON
  // =========================================================

  const handleResetTryOn = () => {
    setTryOnResult(null);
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
              UPLOAD USER PHOTO
          ================================================= */}

          <div className="controlCard glassCard">

            <div className="controlCardHeader">
              <div>
                <span className="sectionEyebrow">
                  YOUR PHOTO
                </span>

                <h3>
                  <FiUser />
                  Upload Your Photo
                </h3>
              </div>
            </div>


            {!userPreview ? (

              <div
                className="outfitUploadZone"
                onClick={() =>
                  userFileInputRef.current?.click()
                }
              >

                <div className="uploadIconCircle">
                  <FiUploadCloud />
                </div>

                <h4>
                  Upload Your Portrait
                </h4>

                <p>
                  Drag & drop your portrait photo here
                  or click to browse
                </p>

                <button
                  type="button"
                  className="browseOutfitBtn"
                  onClick={(event) => {
                    event.stopPropagation();

                    userFileInputRef.current?.click();
                  }}
                >
                  Browse Portrait
                </button>

                <small>
                  JPG • PNG • WEBP
                </small>

              </div>

) : (

              <div className="uploadedOutfitCard">

                <div className="uploadedImageWrapper">

                  <img
                    src={userPreview}
                    alt={
                      userPhoto?.name ||
                      "User portrait"
                    }
                  />

                  <button
                    type="button"
                    className="removeOutfitBtn"
                    onClick={handleRemoveUserPhoto}
                    aria-label="Remove portrait"
                  >
                    <FiTrash2 />
                  </button>

                </div>


                <div className="uploadedOutfitInfo">

                  <div className="readyStatus">
                    <FiCheck />
                    Model Ready
                  </div>

                  <h4>
                    {userPhoto?.name}
                  </h4>

                  <button
                    type="button"
                    className="replaceOutfitBtn"
                    onClick={() =>
                      userFileInputRef.current?.click()
                    }
                  >
                    <FiRefreshCw />
                    Replace Photo
                  </button>

                </div>

              </div>

            )}


            <input
              ref={userFileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={handleUserFileSelect}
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

                {/* PIPELINE SELECTION */}
                <div className="advancedGroup">
                  <small className="advancedLabel">
                    Try-On Pipeline Mode
                  </small>
                  <div className="advancedOptions">
                    {[
                      { id: "mask-free", label: "Mask-Free (Fast)" },
                      { id: "masked", label: "Masked (Precise)" }
                    ].map((mode) => (
                      <button
                        type="button"
                        key={mode.id}
                        className={`advancedChip ${
                          selectedPipeline === mode.id
                            ? "active"
                            : ""
                        }`}
                        onClick={() => setSelectedPipeline(mode.id)}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CATEGORY OVERRIDE */}
                {selectedPipeline === "masked" && (
                  <div className="advancedGroup">
                    <small className="advancedLabel">
                      Garment Category
                    </small>
                    <div className="advancedOptions">
                      {[
                        { id: "overall", label: "Full Outfit / Saree" },
                        { id: "upper", label: "Upper Body / Kurti" },
                        { id: "lower", label: "Lower Body / Pants" }
                      ].map((cat) => (
                        <button
                          type="button"
                          key={cat.id}
                          className={`advancedChip ${
                            selectedCategory === cat.id
                              ? "active"
                              : ""
                          }`}
                          onClick={() => setSelectedCategory(cat.id)}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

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
              !userPreview ||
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


              <div className="studioTopActions">
                {tryOnStatus === "completed" && (
                  <span className="tryOnCompleteBadge">
                    <FiCheck />
                    Try-On Ready
                  </span>
                )}

                {uploadedOutfit && (
                  <button
                    type="button"
                    className="changeOutfitBtn"
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload different outfit"
                  >
                    <FiUploadCloud />
                    <span>Change Outfit</span>
                  </button>
                )}
              </div>

            </div>


            {/* ===============================================
                3D CANVAS
            =============================================== */}
            <div className="studioCanvasContainer">
              <ThreeTryOn />

              {/* Laser Scanline for Active Operations */}
              {(tryOnStatus === "analyzing" || tryOnStatus === "generating") && (
                <div className="studioScanline" />
              )}

              {/* NO OUTFIT */}
              {!uploadedOutfit && (
                <div className="studioStateOverlay emptyState">
                  <div className="studioStateIcon">
                    <FiUploadCloud />
                  </div>
                  <h3>Upload or Select Outfit</h3>
                  <p>
                    Your digital avatar is ready. Upload an outfit image here or select one from the AI Stylist recommendations to begin.
                  </p>
                  <button
                    type="button"
                    className="studioUploadBtn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FiUploadCloud />
                    <span>Upload Outfit</span>
                  </button>
                </div>
              )}

              {/* READY */}
              {uploadedOutfit && tryOnStatus === "ready" && (
                <div className="studioStateOverlay readyState">
                  <div className="selectedGarmentPreview">
                    <img src={outfitPreview} alt={uploadedOutfit.name} />
                  </div>
                  <div className="readyText">
                    <FiCheck />
                    <span>Garment Detected</span>
                  </div>
                  <small>
                    Click “Try This Outfit On Me” below to generate the virtual look.
                  </small>
                </div>
              )}

              {/* ANALYZING */}
              {tryOnStatus === "analyzing" && (
                <div className="studioStateOverlay processingState">
                  <span className="largeAiSpinner" />
                  <h3>Analyzing Garment Structures</h3>
                  <p>
                    Detecting seams, pattern details, visual textures, and dimensions...
                  </p>
                  <div className="processingChecklist">
                    <span className="active">
                      <FiCheck />
                      Garment boundary analysis
                    </span>
                    <span>Fabric texture mapping</span>
                    <span>Avatar alignment setup</span>
                  </div>
                </div>
              )}

              {/* GENERATING */}
              {tryOnStatus === "generating" && (
                <div className="studioStateOverlay processingState">
                  <span className="largeAiSpinner" />
                  <h3>Rendering Virtual Fit</h3>
                  <p>
                    Generating your try-on... this may take a minute.
                  </p>
                  <p style={{ fontSize: "10px", color: "#9c938a", marginTop: "4px" }}>
                    Rendering your look. Processing can take up to 2-3 minutes depending on server load.
                  </p>
                  <div className="processingChecklist">
                    <span className="done">
                      <FiCheck />
                      Garment boundary analysis
                    </span>
                    <span className="active">
                      <FiCheck />
                      Draping fabric onto mesh
                    </span>
                    <span>Final render output</span>
                  </div>
                </div>
              )}

              {/* ERROR STATE */}
              {tryOnStatus === "error" && (
                <div className="studioStateOverlay errorState" style={{ padding: "20px" }}>
                  <div className="studioStateIcon" style={{ background: "rgba(239, 68, 68, 0.1)", color: "#ef4444" }}>
                    <FiRefreshCw style={{ animation: "none" }} />
                  </div>
                  <h3>Try-On Failed</h3>
                  <p style={{ color: "#ef4444", marginBottom: "16px", fontSize: "11.5px", maxWidth: "260px" }}>
                    {tryOnError}
                  </p>
                  <button
                    type="button"
                    className="studioUploadBtn"
                    onClick={handleGenerateTryOn}
                    style={{ background: "linear-gradient(135deg, #c6a46d 0%, #a88d65 100%)", color: "#fff" }}
                  >
                    <FiRefreshCw />
                    <span>Retry Try-On</span>
                  </button>
                </div>
              )}

              {/* COMPLETED VIRTUAL FIT RESULT */}
              {tryOnStatus === "completed" && tryOnResult && (
                <div className="studioStateOverlay completedState">
                  <div className="tryOnComparisonGrid">
                    <div className="comparisonCard">
                      <span className="comparisonLabel">Original Portrait</span>
                      <div className="comparisonImageWrapper">
                        <img src={userPreview} alt="Original portrait" />
                      </div>
                    </div>
                    <div className="comparisonCard">
                      <span className="comparisonLabel">Selected Garment</span>
                      <div className="comparisonImageWrapper">
                        <img src={outfitPreview} alt="Selected garment" />
                      </div>
                    </div>
                    <div className="comparisonCard resultCard">
                      <span className="comparisonLabel highlight">AI Try-On Result</span>
                      <div className="comparisonImageWrapper resultWrapper">
                        <img src={tryOnResult} alt="Virtual try-on result" />
                      </div>
                    </div>
                  </div>
                  <div className="tryOnMetricsGrid">
                    <div className="metricPill">
                      <span className="metricLabel">Fabric drape</span>
                      <span className="metricVal">{selectedFabric} finish</span>
                    </div>
                    <div className="metricPill">
                      <span className="metricLabel">Avatar fit</span>
                      <span className="metricVal">{selectedFit} fit</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={handleFileSelect}
            />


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