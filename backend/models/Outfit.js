const mongoose = require('mongoose');

const OutfitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  category: {
    type: String
  },
  color: {
    type: String
  },
  style: {
    type: String
  },
  image: {
    type: String,
    required: [true, 'Please add an image path or URL']
  }
}, { timestamps: true });

module.exports = mongoose.model('Outfit', OutfitSchema);
