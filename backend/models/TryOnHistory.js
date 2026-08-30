const mongoose = require('mongoose');

const TryOnHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  outfitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Outfit'
  },
  personImageUrl: {
    type: String,
    required: [true, 'Please add a person image URL']
  },
  resultImageUrl: {
    type: String,
    required: [true, 'Please add a result image URL']
  }
}, { timestamps: true });

module.exports = mongoose.model('TryOnHistory', TryOnHistorySchema);
