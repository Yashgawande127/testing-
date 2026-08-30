const mongoose = require('mongoose');
const Outfit = require('../models/Outfit');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/aistyler');
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Seed Outfits if collection is empty
    const count = await Outfit.countDocuments();
    if (count === 0) {
      console.log('Seeding initial outfits database...');
      await Outfit.insertMany([
        {
          name: "Ivory Tailored Blazer",
          category: "Outerwear",
          color: "Ivory",
          style: "Minimal",
          image: "wishlist_blazer.png"
        },
        {
          name: "Champagne Satin Dress",
          category: "Dresses",
          color: "Champagne",
          style: "Evening",
          image: "wishlist_satin_dress.png"
        },
        {
          name: "Blush Embroidered Lehenga",
          category: "Dresses",
          color: "Blush Pink",
          style: "Traditional",
          image: "stylist_lehenga.png"
        },
        {
          name: "Emerald Silk Saree",
          category: "Dresses",
          color: "Emerald",
          style: "Royal",
          image: "stylist_saree.png"
        },
        {
          name: "Ivory Gold Anarkali",
          category: "Dresses",
          color: "Ivory Gold",
          style: "Elegant",
          image: "stylist_anarkali.png"
        },
        {
          name: "Structured Cream Top",
          category: "Tops",
          color: "Cream",
          style: "Quiet Luxury",
          image: "wishlist_blazer.png"
        },
        {
          name: "Wide Leg Neutral Pants",
          category: "Bottoms",
          color: "Warm Beige",
          style: "Minimal",
          image: "wishlist_satin_dress.png"
        },
        {
          name: "Sculptural Evening Layer",
          category: "Outerwear",
          color: "Charcoal",
          style: "Evening",
          image: "stylist_anarkali.png"
        }
      ]);
      console.log('Outfits database seeded successfully.');
    }
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
