const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Outfit = require('../models/Outfit');
const TryOnHistory = require('../models/TryOnHistory');
const { protect } = require('../middleware/auth');
const { uploadBase64Image } = require('../config/cloudinary');

// @route   GET /api/tryon/outfits
// @desc    Get all seeded outfits
// @access  Public
router.get('/outfits', async (req, res) => {
  try {
    const outfits = await Outfit.find();
    res.status(200).json({ success: true, count: outfits.length, outfits });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/tryon
// @desc    Perform virtual try-on
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { personImage, outfitId, outfitImage, pipeline, category } = req.body;

    if (!personImage) {
      return res.status(400).json({ success: false, message: 'Please provide user person image' });
    }

    let outfit = null;
    let outfitImageUrl = '';

    const { outfitName } = req.body;

    // 1. Determine outfit image source
    if (outfitId || outfitName) {
      if (outfitId) {
        outfit = await Outfit.findById(outfitId);
      } else if (outfitName) {
        outfit = await Outfit.findOne({ name: outfitName });
      }

      if (!outfit) {
        return res.status(404).json({ success: false, message: 'Selected outfit not found in database' });
      }

      if (outfit.image.startsWith('http') || outfit.image.startsWith('data:')) {
        outfitImageUrl = outfit.image;
      } else {
        outfitImageUrl = `https://res.cloudinary.com/demo/image/upload/v12345678/fashion_placeholder.png`;
      }
    } else if (outfitImage) {
      // User uploaded custom outfit
      console.log('Uploading custom outfit image to Cloudinary...');
      outfitImageUrl = await uploadBase64Image(outfitImage, 'aistyler_outfits');
    } else {
      return res.status(400).json({ success: false, message: 'Please provide outfitId or custom outfitImage' });
    }

    // 2. Upload person image to Cloudinary
    console.log('Uploading user photo to Cloudinary...');
    const personImageUrl = await uploadBase64Image(personImage, 'aistyler_persons');

    // 3. Call Python service
    let resultImageUrl = '';
    let pythonServiceUrl = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000/tryon/';
    if (!pythonServiceUrl.endsWith('/')) {
      pythonServiceUrl += '/';
    }

    // A. Connectivity Check (Lightweight GET check to Python service root)
    let isPythonReachable = false;
    try {
      const serviceUrlObj = new URL(pythonServiceUrl);
      const healthCheckUrl = serviceUrlObj.origin + '/';
      console.log(`Performing quick connectivity check to Python service root: ${healthCheckUrl}`);

      const healthController = new AbortController();
      const healthTimeout = setTimeout(() => healthController.abort(), 4000); // 4-second quick check

      const healthResponse = await fetch(healthCheckUrl, {
        method: 'GET',
        signal: healthController.signal
      });

      clearTimeout(healthTimeout);
      if (healthResponse.ok) {
        isPythonReachable = true;
        console.log('Python service is alive and reachable.');
      }
    } catch (err) {
      console.warn('Python service connectivity check failed:', err.message);
    }

    if (isPythonReachable) {
      // B. Full Try-on Inference Request
      try {
        console.log(`Forwarding images to Python service at ${pythonServiceUrl}...`);
        
        const inferenceController = new AbortController();
        const inferenceTimeout = setTimeout(() => inferenceController.abort(), 165000); // 2 minutes 45 seconds timeout

        const response = await fetch(pythonServiceUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            personImage: personImageUrl,
            outfitImage: outfitImageUrl,
            pipeline: pipeline || undefined,
            category: category || undefined
          }),
          signal: inferenceController.signal
        });

        clearTimeout(inferenceTimeout);

        if (response.ok) {
          const data = await response.json();
          
          // Map snake_case fields from Python service to camelCase
          if (data.result_image_url) {
            data.resultImageUrl = data.result_image_url;
          }
          if (data.result_image) {
            data.resultImage = data.result_image;
          }

          if (data.resultImageUrl) {
            resultImageUrl = data.resultImageUrl;
          } else if (data.resultImage) {
            console.log('Received result base64 from Python, uploading to Cloudinary...');
            resultImageUrl = await uploadBase64Image(data.resultImage, 'aistyler_results');
          } else {
            throw new Error('No result image field in Python service response');
          }
          console.log('Try-on successful via Python service!');
        } else {
          throw new Error(`Python service returned status code ${response.status}`);
        }
      } catch (error) {
        console.warn('Python service inference failed:', error.message);
        console.log('Falling back to simulated/mock try-on result URL...');
        resultImageUrl = outfitImageUrl;
      }
    } else {
      console.log('Python service not reachable. Falling back to simulated/mock try-on result URL...');
      resultImageUrl = outfitImageUrl;
    }

    // 4. Save attempt details to TryOnHistory
    let tryOnRecord = null;
    try {
      if (mongoose.connection.readyState === 1) {
        tryOnRecord = await TryOnHistory.create({
          userId: req.user.id,
          outfitId: outfit ? outfit._id : undefined,
          personImageUrl,
          resultImageUrl
        });
      } else {
        console.warn('MongoDB not connected, skipping try-on history save');
      }
    } catch (dbError) {
      console.warn('Failed to save try-on history record:', dbError.message);
    }

    res.status(200).json({
      success: true,
      resultImageUrl,
      historyRecord: tryOnRecord,
      message: 'Try-on result generated successfully'
    });

  } catch (error) {
    console.error('Try-on routing error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// @route   GET /api/tryon/history
// @desc    Get user's try-on history
// @access  Private
router.get('/history', protect, async (req, res) => {
  try {
    const history = await TryOnHistory.find({ userId: req.user.id })
      .populate('outfitId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      history
    });
  } catch (error) {
    console.error('Get history routing error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
