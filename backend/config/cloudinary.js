const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'ebzd0jzo',
  api_key: process.env.CLOUDINARY_API_KEY || '473982869537123',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'MRPZPny3a46f4UQt71ztMhfXM5M'
});

/**
 * Uploads a base64 encoded image string directly to Cloudinary
 * @param {string} base64Str - The raw base64 or data URI image string
 * @param {string} folder - Target folder in Cloudinary
 * @returns {Promise<string>} The secure URL of the uploaded image
 */
const uploadBase64Image = async (base64Str, folder = 'aistyler_tryon') => {
  // Graceful fallback if Cloudinary credentials are not set/placeholder
  const isConfigured = 
    process.env.CLOUDINARY_CLOUD_NAME && 
    process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET;

  if (!isConfigured) {
    console.warn('Cloudinary is not fully configured. Using mock fallback URL.');
    // Return a mock placeholder URL
    return `https://res.cloudinary.com/demo/image/upload/v12345678/mock_tryon_placeholder.png`;
  }

  try {
    // Format Base64 string if it doesn't already have the data URI prefix
    let formattedStr = base64Str;
    if (!base64Str.startsWith('data:image')) {
      formattedStr = `data:image/jpeg;base64,${base64Str}`;
    }

    const uploadResponse = await cloudinary.uploader.upload(formattedStr, {
      folder: folder,
      resource_type: 'image'
    });

    return uploadResponse.secure_url;
  } catch (error) {
    console.warn('Cloudinary upload failed. Falling back to inline Base64 data URI.');
    let formattedStr = base64Str;
    if (!base64Str.startsWith('data:image')) {
      formattedStr = `data:image/jpeg;base64,${base64Str}`;
    }
    return formattedStr;
  }
};

module.exports = {
  cloudinary,
  uploadBase64Image
};
