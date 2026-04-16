// ============================================
//   LUMIÈRE — Product Data
//   data.js
// ============================================

const PRODUCTS = [
  {
    id: 1,
    name: "Étoile Diamond Solitaire Ring",
    category: "rings",
    price: 4890,
    originalPrice: null,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 214,
    stone: "diamond",
    metal: "yellow-gold",
    description: "A breathtaking solitaire ring featuring a 1.2ct round brilliant diamond set in 18k yellow gold. The classic four-prong setting allows maximum light to enter the stone, creating extraordinary brilliance. Each stone is individually selected by our gemologists for exceptional cut, clarity, and color.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
      "https://images.unsplash.com/photo-1599459182999-d914a4f9fc49?w=800&q=80",
      "https://images.unsplash.com/photo-1573408301185-9519f94816f5?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: 0 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 200 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 150 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 500 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -200 },
      { id: "ruby", label: "Ruby", color: "#8b0000", priceAdd: -150 }
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"]
  },
  {
    id: 2,
    name: "Céleste Sapphire Pendant",
    category: "necklaces",
    price: 2690,
    originalPrice: 3200,
    badge: "Sale",
    rating: 4.8,
    reviews: 89,
    stone: "sapphire",
    metal: "white-gold",
    description: "An ethereal pendant featuring a 2ct Ceylon sapphire surrounded by a halo of brilliant-cut diamonds. Suspended from a delicate 18k white gold chain, this piece captures the essence of celestial elegance.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -200 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 0 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: -100 }
    ],
    stones: [
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: 0 },
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 300 },
      { id: "emerald", label: "Emerald", color: "#0a5c2a", priceAdd: 100 }
    ],
    sizes: ["16\"", "18\"", "20\"", "22\""]
  },
  {
    id: 3,
    name: "Lumière Drop Earrings",
    category: "earrings",
    price: 1890,
    originalPrice: null,
    badge: "New",
    rating: 5.0,
    reviews: 42,
    stone: "diamond",
    metal: "yellow-gold",
    description: "Graceful drop earrings featuring cascading brilliant-cut diamonds set in 18k yellow gold. The fluid design catches light with every movement, creating a mesmerizing dance of brilliance.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80",
      "https://images.unsplash.com/photo-1599459182999-d914a4f9fc49?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: 0 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 150 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 100 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 },
      { id: "pearl", label: "Pearl", color: "#f0e6d3", priceAdd: -400 }
    ],
    sizes: ["Standard"]
  },
  {
    id: 4,
    name: "Rêve Emerald Tennis Bracelet",
    category: "bracelets",
    price: 6490,
    originalPrice: null,
    badge: "Limited",
    rating: 4.9,
    reviews: 31,
    stone: "emerald",
    metal: "white-gold",
    description: "A magnificent tennis bracelet featuring 12 perfectly matched Colombian emeralds, each surrounded by a diamond halo. Set in 18k white gold, this bracelet is the epitome of luxury.",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9519f94816f5?w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -500 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 0 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 800 }
    ],
    stones: [
      { id: "emerald", label: "Emerald", color: "#0a5c2a", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -200 },
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 600 }
    ],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 5,
    name: "Amore Ruby Engagement Ring",
    category: "rings",
    price: 5290,
    originalPrice: null,
    badge: "Signature",
    rating: 4.9,
    reviews: 67,
    stone: "ruby",
    metal: "rose-gold",
    description: "A romantically stunning engagement ring featuring a 1.5ct Burmese ruby flanked by two trillion-cut diamonds. Set in 18k rose gold, this ring is a celebration of love and passion.",
    images: [
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -150 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 100 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 0 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 600 }
    ],
    stones: [
      { id: "ruby", label: "Ruby", color: "#8b0000", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -200 },
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 400 }
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8"]
  },
  {
    id: 6,
    name: "Perle Baroque Necklace",
    category: "necklaces",
    price: 1490,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 53,
    stone: "pearl",
    metal: "yellow-gold",
    description: "A modern interpretation of the classic pearl necklace, featuring hand-picked South Sea baroque pearls interspersed with delicate 18k gold links. Each pearl is unique in shape, telling its own story.",
    images: [
      "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: 0 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 150 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 100 }
    ],
    stones: [
      { id: "pearl", label: "Pearl", color: "#f0e6d3", priceAdd: 0 }
    ],
    sizes: ["16\"", "18\"", "20\""]
  },
  {
    id: 7,
    name: "Versailles Diamond Hoop Earrings",
    category: "earrings",
    price: 3190,
    originalPrice: 3800,
    badge: "Sale",
    rating: 4.8,
    reviews: 78,
    stone: "diamond",
    metal: "white-gold",
    description: "Opulent diamond hoop earrings featuring channel-set brilliant-cut diamonds throughout. These 18k white gold hoops deliver maximum sparkle with a modern silhouette.",
    images: [
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -200 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 0 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: -100 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 }
    ],
    sizes: ["Small (25mm)", "Medium (35mm)", "Large (45mm)"]
  },
  {
    id: 8,
    name: "Serpent Chain Bracelet",
    category: "bracelets",
    price: 980,
    originalPrice: null,
    badge: "New",
    rating: 4.6,
    reviews: 29,
    stone: null,
    metal: "yellow-gold",
    description: "An elegant serpentine chain bracelet crafted in 18k yellow gold. The fluid, snake-like links create a tactile and visually stunning bracelet that moves beautifully on the wrist.",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9519f94816f5?w=800&q=80",
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: 0 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 100 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 80 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 400 }
    ],
    stones: [],
    sizes: ["6\"", "6.5\"", "7\"", "7.5\"", "8\""]
  },
  {
    id: 9,
    name: "Vintage Rose Diamond Ring",
    category: "rings",
    price: 7890,
    originalPrice: null,
    badge: "Exclusive",
    rating: 5.0,
    reviews: 18,
    stone: "diamond",
    metal: "rose-gold",
    description: "An exceptional vintage-inspired ring featuring a 2ct cushion-cut diamond in a hand-engraved 18k rose gold setting. The intricate milgrain detailing and side diamonds create a romantic, heirloom quality piece.",
    images: [
      "https://images.unsplash.com/photo-1599459182999-d914a4f9fc49?w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -500 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: -200 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 0 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 800 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -1500 },
      { id: "emerald", label: "Emerald", color: "#0a5c2a", priceAdd: -1200 }
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5"]
  },
  {
    id: 10,
    name: "Lumière Signature Choker",
    category: "necklaces",
    price: 3490,
    originalPrice: null,
    badge: "Signature",
    rating: 4.9,
    reviews: 44,
    stone: "diamond",
    metal: "white-gold",
    description: "Our iconic choker necklace featuring a continuous line of brilliant-cut diamonds set in 18k white gold. A modern classic that transitions effortlessly from day to evening.",
    images: [
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=80",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -200 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 0 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: -100 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -500 }
    ],
    sizes: ["14\"", "16\"", "18\""]
  },
  {
    id: 11,
    name: "Amethyst Statement Earrings",
    category: "earrings",
    price: 1290,
    originalPrice: null,
    badge: null,
    rating: 4.7,
    reviews: 36,
    stone: "amethyst",
    metal: "yellow-gold",
    description: "Bold statement earrings featuring deep purple amethysts encased in a geometric 18k yellow gold setting. These earrings make a powerful statement while maintaining the elegance LUMIÈRE is known for.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: 0 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 120 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: 80 }
    ],
    stones: [
      { id: "amethyst", label: "Amethyst", color: "#9b30d0", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: 200 }
    ],
    sizes: ["Standard"]
  },
  {
    id: 12,
    name: "Infinity Diamond Band",
    category: "rings",
    price: 2190,
    originalPrice: null,
    badge: "Popular",
    rating: 4.8,
    reviews: 92,
    stone: "diamond",
    metal: "white-gold",
    description: "A modern eternity band featuring 20 brilliant-cut diamonds channel-set in polished 18k white gold. Perfect as a wedding band or a right-hand statement ring.",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9519f94816f5?w=800&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
    ],
    metals: [
      { id: "yellow-gold", label: "Yellow Gold", color: "#d4a017", priceAdd: -200 },
      { id: "white-gold", label: "White Gold", color: "#c8c8c8", priceAdd: 0 },
      { id: "rose-gold", label: "Rose Gold", color: "#c5836b", priceAdd: -150 },
      { id: "platinum", label: "Platinum", color: "#aaaaaa", priceAdd: 500 }
    ],
    stones: [
      { id: "diamond", label: "Diamond", color: "#e0f0ff", priceAdd: 0 },
      { id: "sapphire", label: "Sapphire", color: "#1a3a8f", priceAdd: -300 }
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"]
  }
];

// Featured product IDs (shown on homepage)
const FEATURED_IDS = [1, 2, 3, 4, 5, 6, 9, 12];
