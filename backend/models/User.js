const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const styleProfileSchema = new mongoose.Schema({
  gender: { type: String, default: "Female" },
  bodyType: { type: String, default: "Hourglass" },
  heightCm: { type: Number, default: 168 },
  heightCategory: { type: String, default: "Average" },
  proportion: { type: String, default: "Balanced Proportions" },
  skinTone: { type: String, default: "#E2B28B" },
  skinToneName: { type: String, default: "Golden Olive" },
  profession: { type: String, default: "Corporate / Executive" },
  stylePreference: { type: String, default: "Minimalist Luxury" },
  previewImage: { type: String, default: "" }
}, { _id: false });

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  phone: {
    type: String,
    unique: true,
    sparse: true
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: true
  },
  styleProfile: {
    type: styleProfileSchema,
    default: () => ({})
  },
  stats: {
    savedLooksCount: { type: Number, default: 24 },
    styleMatchScore: { type: Number, default: 98 },
    collectionsCount: { type: Number, default: 12 }
  },
  savedLooks: {
    type: [{
      title: String,
      desc: String
    }],
    default: [
      { title: "Embroidered Lehenga", desc: "Shaadi Collection" },
      { title: "Designer Silk Saree", desc: "Festive Editorial" },
      { title: "Anarkali Suit", desc: "Royal Drape" }
    ]
  }
}, { timestamps: true });

// Encrypt password using bcrypt before saving
UserSchema.pre('save', async function() {
  if (!this.isModified('password')) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
