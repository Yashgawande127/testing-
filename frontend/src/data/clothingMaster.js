// src/data/clothingMaster.js

export const clothingMaster = [
  {
    id: "TRD-001",
    title: "Traditional Look 01",
    category: "Traditional",
    subCategory: "Ethnic Wear",
    style: "Indian Traditional",
    occasion: "Wedding",
    image:
      "https://i.pinimg.com/736x/8b/e7/b8/8be7b83efb29c76ebaa33e9e7f7fad66.jpg",

    tags: [
      "Traditional",
      "Indian",
      "Ethnic",
      "Wedding",
    ],

    isLiked: true,
    wardrobeStatus: "owned",

    collectionIds: [
      "traditional",
      "wedding",
    ],
  },

  {
    id: "TRD-002",
    title: "Traditional Look 02",
    category: "Traditional",
    subCategory: "Ethnic Wear",
    style: "Indian Traditional",
    occasion: "Festive",
    image:
      "https://i.pinimg.com/736x/f8/b1/2f/f8b12f2242943b002bcf1aeead5e56e2.jpg",

    tags: [
      "Traditional",
      "Indian",
      "Ethnic",
      "Festive",
    ],

    isLiked: true,
    wardrobeStatus: "owned",

    collectionIds: [
      "traditional",
      "festive",
    ],
  },

  {
    id: "TRD-003",
    title: "Traditional Look 03",
    category: "Traditional",
    subCategory: "Ethnic Wear",
    style: "Indian Traditional",
    occasion: "Wedding",
    image:
      "https://i.pinimg.com/1200x/67/3f/af/673faf8b6ed97634c8f69ec512dfc1e6.jpg",

    tags: [
      "Traditional",
      "Indian",
      "Ethnic",
      "Wedding",
      "Premium",
    ],

    isLiked: true,
    wardrobeStatus: "owned",

    collectionIds: [
      "traditional",
      "wedding",
      "premium",
    ],
  },

  {
    id: "TRD-004",
    title: "Traditional Look 04",
    category: "Traditional",
    subCategory: "Ethnic Wear",
    style: "Indian Traditional",
    occasion: "Celebration",
    image:
      "https://i.pinimg.com/736x/e8/9b/67/e89b676ebad696cd4dd91f103cede6f4.jpg",

    tags: [
      "Traditional",
      "Indian",
      "Ethnic",
      "Celebration",
    ],

    isLiked: true,
    wardrobeStatus: "owned",

    collectionIds: [
      "traditional",
      "celebration",
    ],
  },

  {
    id: "TRD-005",
    title: "Traditional Look 05",
    category: "Traditional",
    subCategory: "Ethnic Wear",
    style: "Indian Traditional",
    occasion: "Wedding",
    image:
      "https://i.pinimg.com/1200x/96/33/8f/96338f31953a04ddde90b190dd83783a.jpg",

    tags: [
      "Traditional",
      "Indian",
      "Ethnic",
      "Wedding",
      "Premium",
    ],

    isLiked: true,
    wardrobeStatus: "owned",

    collectionIds: [
      "traditional",
      "wedding",
      "premium",
    ],
  },
];


/* =========================================================
   REUSABLE SELECTORS
========================================================= */

// All Traditional Clothes
export const traditionalClothes = clothingMaster.filter(
  (item) => item.category === "Traditional"
);


// Liked Page
export const likedClothes = clothingMaster.filter(
  (item) => item.isLiked
);


// Wardrobe Page
export const wardrobeClothes = clothingMaster.filter(
  (item) => item.wardrobeStatus === "owned"
);


// Traditional Collection
export const traditionalCollection = clothingMaster.filter(
  (item) => item.collectionIds.includes("traditional")
);


// Wedding Collection
export const weddingCollection = clothingMaster.filter(
  (item) => item.collectionIds.includes("wedding")
);


// Festive Collection
export const festiveCollection = clothingMaster.filter(
  (item) => item.collectionIds.includes("festive")
);