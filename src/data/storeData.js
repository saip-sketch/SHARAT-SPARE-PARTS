
/* =========================================================
   SHARAT SPARE PARTS
   Motorcycle Spare Parts E-Commerce Catalogue
   ========================================================= */

/* =========================
   BIKE BRANDS
========================= */

export const bikeBrands = [
  "All Bikes",
  "Hero",
  "Honda",
  "Bajaj",
  "TVS",
  "Yamaha",
  "Royal Enfield",
  "Suzuki",
  "KTM",
  "Kawasaki",
  "Jawa",
  "Aprilia",
];

/* =========================
   BIKE MODELS
========================= */

export const bikeModels = {
  Hero: [
    "Splendor Plus",
    "Splendor Plus XTEC",
    "HF Deluxe",
    "Passion Pro",
    "Passion XTEC",
    "Glamour",
    "Glamour XTEC",
    "Super Splendor",
    "Xtreme 125R",
    "Xtreme 160R",
    "Xpulse 200 4V",
    "Karizma XMR",
    "Destini 125",
    "Pleasure Plus",
    "Maestro Edge",
  ],

  Honda: [
    "Activa 6G",
    "Activa 125",
    "Shine 100",
    "Shine 125",
    "SP 125",
    "Unicorn",
    "Hornet 2.0",
    "SP160",
    "CB350",
    "Hness CB350",
    "CB350RS",
    "Dio",
    "Livo",
  ],

  Bajaj: [
    "Pulsar 125",
    "Pulsar NS125",
    "Pulsar NS160",
    "Pulsar N160",
    "Pulsar NS200",
    "Pulsar N250",
    "Pulsar RS200",
    "Platina 100",
    "Platina 110",
    "CT 110X",
    "Avenger Street 160",
    "Dominar 250",
    "Dominar 400",
  ],

  TVS: [
    "Apache RTR 160",
    "Apache RTR 160 4V",
    "Apache RTR 180",
    "Apache RTR 200 4V",
    "Apache RR 310",
    "Raider 125",
    "Sport",
    "Star City Plus",
    "Ronin",
    "Jupiter",
    "NTorq 125",
    "Radeon",
    "XL100",
  ],

  Yamaha: [
    "FZ-S FI",
    "FZ-FI",
    "FZ-X",
    "MT-15",
    "R15 V4",
    "R15M",
    "Fascino 125",
    "Ray ZR 125",
    "Aerox 155",
    "FZ25",
    "R3",
    "XSR155",
  ],

  "Royal Enfield": [
    "Classic 350",
    "Bullet 350",
    "Hunter 350",
    "Meteor 350",
    "Himalayan 450",
    "Scram 411",
    "Interceptor 650",
    "Continental GT 650",
    "Super Meteor 650",
    "Shotgun 650",
    "Guerrilla 450",
    "Bear 650",
  ],

  Suzuki: [
    "Access 125",
    "Burgman Street",
    "Avenis 125",
    "Gixxer",
    "Gixxer SF",
    "Gixxer 250",
    "Gixxer SF 250",
    "V-Strom SX",
    "Hayabusa",
  ],

  KTM: [
    "Duke 125",
    "Duke 200",
    "Duke 250",
    "Duke 390",
    "RC 200",
    "RC 390",
    "Adventure 250",
    "Adventure 390",
  ],

  Kawasaki: [
    "Ninja 300",
    "Ninja 400",
    "Ninja 500",
    "Ninja 650",
    "Ninja ZX-6R",
    "Ninja ZX-10R",
    "Z650",
    "Z900",
    "Versys 650",
    "Vulcan S",
  ],

  Jawa: [
    "Jawa 42",
    "Jawa 42 FJ",
    "Jawa 350",
    "Perak",
    "42 Bobber",
    "Yezdi Roadster",
    "Yezdi Adventure",
    "Yezdi Scrambler",
  ],

  Aprilia: [
    "SR 125",
    "SR 160",
    "SXR 125",
    "SXR 160",
    "RS 457",
    "RS 660",
    "Tuono 457",
    "Tuono 660",
  ],
};

/* =========================
   PRODUCT CATEGORIES
========================= */

// Object format for category cards.

export const categories = [
  {
    id: "engine-parts",
    name: "Engine Parts",
    description: "Air filters, engine components and replacement parts.",
    icon: "⚙️",
    count: "Explore parts",
    slug: "engine-parts",
  },
  {
    id: "brake-parts",
    name: "Brake Parts",
    description: "Brake shoes, brake pads and braking components.",
    icon: "🛑",
    count: "4 products",
    slug: "brake-parts",
  },
  {
    id: "electrical-parts",
    name: "Electrical Parts",
    description: "Lights, indicators, switches and electrical components.",
    icon: "⚡",
    count: "Explore parts",
    slug: "electrical-parts",
  },
  {
    id: "body-parts",
    name: "Body Parts",
    description: "Mirrors, panels and exterior replacement components.",
    icon: "🪞",
    count: "Explore parts",
    slug: "body-parts",
  },
  {
    id: "chain-sprockets",
    name: "Chain & Sprockets",
    description: "Drive chains, sprockets and chain kits.",
    icon: "⛓️",
    count: "2 products",
    slug: "chain-sprockets",
  },
  {
    id: "clutch-parts",
    name: "Clutch Parts",
    description: "Clutch plates, cables and clutch assemblies.",
    icon: "🔧",
    count: "Explore parts",
    slug: "clutch-parts",
  },
  {
    id: "suspension",
    name: "Suspension",
    description: "Front forks, shock absorbers and suspension parts.",
    icon: "🏍️",
    count: "Explore parts",
    slug: "suspension",
  },
  {
    id: "bike-accessories",
    name: "Bike Accessories",
    description: "Useful accessories and riding essentials.",
    icon: "🧰",
    count: "Explore parts",
    slug: "bike-accessories",
  },
];

// String format for dropdown filters.

export const categoryNames = [
  "All Categories",
  ...categories.map((category) => category.name),
];

// Detailed category information for future category pages.

export const categoryDetails = categories.map((category) => ({
  id: category.id,
  name: category.name,
  description: category.description,
  icon: category.icon,
  slug: category.slug,
}));

/* =========================
   PRODUCT IMAGES
========================= */

export const productImages = {
  1: "https://arovehic.com/cdn/shop/files/28111.jpg?v=1728357978",
  2: "https://cpimg.tistatic.com/7211223/b/1/honda-activa-6g-air-filter.jpg",
  3: "https://varrocaftermarket.com/cdn/shop/files/1_22803d12-98b2-4868-a527-deb215607a3c.jpg?v=1771997773&width=1445",
  4: "https://arovehic.com/cdn/shop/files/28103.jpg?v=1728357938",
  5: "https://img.drz.lazcdn.com/static/np/p/9bf602056fc7068c98fdc5cfa67f2691.jpg_720x720q80.jpg",
  6: "https://partonwheels.com/wp-content/uploads/2022/03/shine-chain-set.webp",
  7: "https://mundimotos.com/cdn/shop/products/BDJ-1510-71_7edb02c6-821b-45ac-b994-319dc89db405_1024x1024%402x.png?v=1754716562",
  8: "https://elgaragedemimoto.com/5458-large_default/filtro-aire-bajaj-pulsar-n160-n250.jpg",
  9: "https://bikespares.in/cdn/shop/files/chain_sprocket_kit-hero_honda-splendor_y2kplus_--_hero-honda-splendor-plus_1_600x.webp?v=1759981841",
  10: "https://motojp.japanparts.com.bd/cdn/shop/products/TVSBrakePad_cleanup_ae0a0b12-af46-42ee-8752-7d4c16ccb89f.jpg?v=1655640113",
  11: "https://tienda.servimotosmr.cl/cdn/shop/files/PastillasdeFrenodelanterasYamahaR15V4marcaIMBRA-P10019_a.png?v=1742563118",
  12: "https://f7432d8eadcf865aa9d9-9c672a3a4ecaaacdf2fee3b3e6fd2716.ssl.cf3.rackcdn.com/C3391/components/116/IMG_7344-large.jpg",
};

/* =========================
   PRODUCT CATALOGUE
=========================

   IMPORTANT:
   - brand is the motorcycle brand.
   - bikeBrand is the motorcycle compatibility field.
   - manufacturerBrand is the spare-part manufacturer.
   - Stock, ratings, review counts and prices are demo values.
   - Verify exact fitment before selling any item.
*/

export const products = [
  {
    id: 1,
    slug: "honda-activa-6g-front-brake-shoe",
    name: "Honda Activa 6G Front Brake Shoe Set",
    shortName: "Activa 6G Brake Shoe",
    partNumber: "ACT-BRK-001",
    sku: "SSP-ACT-BRK-001",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Aftermarket",
    category: "Brake Parts",
    subCategory: "Brake Shoes",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Activa 6G"],
    universalFitment: false,
    price: 299,
    mrp: 399,
    oldPrice: 399,
    discount: 25,
    currency: "INR",
    image: productImages[1],
    images: [productImages[1]],
    stock: 25,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.5,
    reviewCount: 28,
    description: "Front brake shoe replacement set for compatible Honda Activa 6G variants. Designed as a replacement component for the front braking assembly.",
    specifications: {
      productType: "Brake Shoe Set",
      position: "Front",
      vehicleType: "Scooter",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["brake", "brake shoe", "front brake", "activa", "activa 6g", "honda brake shoe"],
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    id: 2,
    slug: "honda-activa-6g-air-filter",
    name: "Honda Activa 6G Engine Air Filter",
    shortName: "Activa 6G Air Filter",
    partNumber: "ACT-AIR-002",
    sku: "SSP-ACT-AIR-002",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Aftermarket",
    category: "Engine Parts",
    subCategory: "Air Filters",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Activa 6G"],
    universalFitment: false,
    price: 249,
    mrp: 349,
    oldPrice: 349,
    discount: 29,
    currency: "INR",
    image: productImages[2],
    images: [productImages[2]],
    stock: 32,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.4,
    reviewCount: 19,
    description: "Replacement engine air filter for compatible Honda Activa 6G variants. Helps filter incoming air before it enters the engine.",
    specifications: {
      productType: "Air Filter",
      position: "Engine Intake",
      vehicleType: "Scooter",
      condition: "New",
      material: "Filter media as supplied",
    },
    tags: ["air filter", "engine filter", "activa", "activa 6g", "honda filter"],
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 3,
    slug: "honda-activa-6g-rear-view-mirror",
    name: "Honda Activa 6G Rear View Mirror",
    shortName: "Activa 6G Mirror",
    partNumber: "ACT-MIR-003",
    sku: "SSP-ACT-MIR-003",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Varroc",
    category: "Body Parts",
    subCategory: "Mirrors",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Activa 6G"],
    universalFitment: false,
    price: 399,
    mrp: 499,
    oldPrice: 499,
    discount: 20,
    currency: "INR",
    image: productImages[3],
    images: [productImages[3]],
    stock: 18,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.3,
    reviewCount: 14,
    description: "Rear view mirror replacement listing for Honda Activa 6G. Confirm left or right side and mounting compatibility before ordering.",
    specifications: {
      productType: "Rear View Mirror",
      position: "Confirm Left / Right",
      vehicleType: "Scooter",
      condition: "New",
      finish: "As shown in product image",
    },
    tags: ["mirror", "rear view mirror", "activa", "activa 6g", "body parts"],
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 4,
    slug: "honda-activa-6g-drive-belt",
    name: "Honda Activa 6G CVT Drive Belt",
    shortName: "Activa 6G Drive Belt",
    partNumber: "ACT-BLT-004",
    sku: "SSP-ACT-BLT-004",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Aftermarket",
    category: "Engine Parts",
    subCategory: "Drive Belts",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Activa 6G"],
    universalFitment: false,
    price: 499,
    mrp: 649,
    oldPrice: 649,
    discount: 23,
    currency: "INR",
    image: productImages[4],
    images: [productImages[4]],
    stock: 12,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.6,
    reviewCount: 23,
    description: "CVT drive belt replacement listing for compatible Honda Activa 6G variants. Check the original belt specifications and vehicle variant before purchase.",
    specifications: {
      productType: "CVT Drive Belt",
      position: "Transmission",
      vehicleType: "Scooter",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["drive belt", "cvt belt", "transmission belt", "activa", "activa 6g"],
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 5,
    slug: "honda-activa-125-front-brake-shoe",
    name: "Honda Activa 125 Front Brake Shoe",
    shortName: "Activa 125 Brake Shoe",
    partNumber: "ACT125-BRK-005",
    sku: "SSP-ACT125-BRK-005",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Aftermarket",
    category: "Brake Parts",
    subCategory: "Brake Shoes",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Activa 125"],
    universalFitment: false,
    price: 329,
    mrp: 429,
    oldPrice: 429,
    discount: 23,
    currency: "INR",
    image: productImages[5],
    images: [productImages[5]],
    stock: 20,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.4,
    reviewCount: 17,
    description: "Brake shoe replacement listing for compatible Honda Activa 125 variants. Confirm the model year, brake position and part number before purchase.",
    specifications: {
      productType: "Brake Shoe",
      position: "Confirm Fitment",
      vehicleType: "Scooter",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["brake shoe", "brake", "activa 125", "honda brake", "front brake"],
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 6,
    slug: "honda-shine-125-chain-sprocket-kit",
    name: "Honda Shine 125 Chain Sprocket Kit",
    shortName: "Shine 125 Chain Kit",
    partNumber: "SHN-CHN-006",
    sku: "SSP-SHN-CHN-006",
    brand: "Honda",
    bikeBrand: "Honda",
    manufacturerBrand: "Rolon",
    category: "Chain & Sprockets",
    subCategory: "Chain Sprocket Kits",
    compatibleBrands: ["Honda"],
    compatibleModels: ["Shine 125"],
    universalFitment: false,
    price: 899,
    mrp: 1199,
    oldPrice: 1199,
    discount: 25,
    currency: "INR",
    image: productImages[6],
    images: [productImages[6]],
    stock: 15,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.7,
    reviewCount: 35,
    description: "Chain and sprocket kit listing for selected Honda Shine 125 applications. Check the listed year range, chain specifications and sprocket tooth count before ordering.",
    specifications: {
      productType: "Chain Sprocket Kit",
      position: "Rear Drive",
      vehicleType: "Motorcycle",
      condition: "New",
      kitContents: "As specified by supplier",
    },
    tags: ["chain", "chain kit", "sprocket", "chain sprocket kit", "shine", "shine 125", "rolon"],
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    id: 7,
    slug: "bajaj-pulsar-ns200-front-brake-pads",
    name: "Bajaj Pulsar NS200 Front Disc Brake Pads",
    shortName: "Pulsar NS200 Brake Pads",
    partNumber: "PNS-BRK-007",
    sku: "SSP-PNS-BRK-007",
    brand: "Bajaj",
    bikeBrand: "Bajaj",
    manufacturerBrand: "Aftermarket",
    category: "Brake Parts",
    subCategory: "Disc Brake Pads",
    compatibleBrands: ["Bajaj"],
    compatibleModels: ["Pulsar NS200"],
    universalFitment: false,
    price: 449,
    mrp: 599,
    oldPrice: 599,
    discount: 25,
    currency: "INR",
    image: productImages[7],
    images: [productImages[7]],
    stock: 22,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.6,
    reviewCount: 31,
    description: "Front disc brake pad replacement listing for selected Bajaj Pulsar NS200 applications. Confirm the brake caliper and model-year compatibility before purchase.",
    specifications: {
      productType: "Disc Brake Pads",
      position: "Front",
      vehicleType: "Motorcycle",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["brake pads", "front brake pads", "disc brake", "pulsar", "ns200", "bajaj"],
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 8,
    slug: "bajaj-pulsar-n160-air-filter",
    name: "Bajaj Pulsar N160 Engine Air Filter",
    shortName: "Pulsar N160 Air Filter",
    partNumber: "PN160-AIR-008",
    sku: "SSP-PN160-AIR-008",
    brand: "Bajaj",
    bikeBrand: "Bajaj",
    manufacturerBrand: "Aftermarket",
    category: "Engine Parts",
    subCategory: "Air Filters",
    compatibleBrands: ["Bajaj"],
    compatibleModels: ["Pulsar N160"],
    universalFitment: false,
    price: 299,
    mrp: 399,
    oldPrice: 399,
    discount: 25,
    currency: "INR",
    image: productImages[8],
    images: [productImages[8]],
    stock: 30,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.3,
    reviewCount: 16,
    description: "Engine air filter replacement listing for Bajaj Pulsar N160 applications. Verify the part number and exact model variant before purchase.",
    specifications: {
      productType: "Air Filter",
      position: "Engine Intake",
      vehicleType: "Motorcycle",
      condition: "New",
      material: "Filter media as supplied",
    },
    tags: ["air filter", "engine filter", "pulsar", "pulsar n160", "bajaj filter"],
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 9,
    slug: "hero-splendor-plus-chain-sprocket-kit",
    name: "Hero Splendor Plus Chain Sprocket Kit",
    shortName: "Splendor Plus Chain Kit",
    partNumber: "SPL-CHN-009",
    sku: "SSP-SPL-CHN-009",
    brand: "Hero",
    bikeBrand: "Hero",
    manufacturerBrand: "Rolon",
    category: "Chain & Sprockets",
    subCategory: "Chain Sprocket Kits",
    compatibleBrands: ["Hero"],
    compatibleModels: ["Splendor Plus"],
    universalFitment: false,
    price: 799,
    mrp: 999,
    oldPrice: 999,
    discount: 20,
    currency: "INR",
    image: productImages[9],
    images: [productImages[9]],
    stock: 27,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.7,
    reviewCount: 42,
    description: "Chain and sprocket kit listing for compatible Hero Splendor Plus applications. Verify chain size, sprocket tooth count and vehicle variant before purchase.",
    specifications: {
      productType: "Chain Sprocket Kit",
      position: "Rear Drive",
      vehicleType: "Motorcycle",
      condition: "New",
      kitContents: "As specified by supplier",
    },
    tags: ["chain", "chain kit", "sprocket", "splendor", "splendor plus", "hero", "rolon"],
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    id: 10,
    slug: "tvs-apache-rtr-160-front-brake-pads",
    name: "TVS Apache RTR 160 Front Brake Pads",
    shortName: "Apache RTR 160 Brake Pads",
    partNumber: "APR160-BRK-010",
    sku: "SSP-APR160-BRK-010",
    brand: "TVS",
    bikeBrand: "TVS",
    manufacturerBrand: "Aftermarket",
    category: "Brake Parts",
    subCategory: "Disc Brake Pads",
    compatibleBrands: ["TVS"],
    compatibleModels: ["Apache RTR 160"],
    universalFitment: false,
    price: 399,
    mrp: 499,
    oldPrice: 499,
    discount: 20,
    currency: "INR",
    image: productImages[10],
    images: [productImages[10]],
    stock: 19,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.5,
    reviewCount: 24,
    description: "Front brake pad replacement listing for selected TVS Apache RTR 160 applications. Check the brake assembly and model year before ordering.",
    specifications: {
      productType: "Disc Brake Pads",
      position: "Front",
      vehicleType: "Motorcycle",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["brake pads", "front brake", "apache", "apache rtr 160", "tvs brake pads"],
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 11,
    slug: "yamaha-r15-v4-front-brake-pads",
    name: "Yamaha R15 V4 Front Disc Brake Pads",
    shortName: "R15 V4 Brake Pads",
    partNumber: "R15-BRK-011",
    sku: "SSP-R15-BRK-011",
    brand: "Yamaha",
    bikeBrand: "Yamaha",
    manufacturerBrand: "IMBRA",
    category: "Brake Parts",
    subCategory: "Disc Brake Pads",
    compatibleBrands: ["Yamaha"],
    compatibleModels: ["R15 V4"],
    universalFitment: false,
    price: 549,
    mrp: 699,
    oldPrice: 699,
    discount: 21,
    currency: "INR",
    image: productImages[11],
    images: [productImages[11]],
    stock: 14,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.6,
    reviewCount: 29,
    description: "Front disc brake pad replacement listing for selected Yamaha R15 V4 applications. Confirm the exact brake pad shape and model-year fitment before purchase.",
    specifications: {
      productType: "Disc Brake Pads",
      position: "Front",
      vehicleType: "Motorcycle",
      condition: "New",
      material: "As specified by supplier",
    },
    tags: ["brake pads", "front brake pads", "disc brake", "yamaha", "r15", "r15 v4", "imbra"],
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    id: 12,
    slug: "royal-enfield-classic-350-air-filter",
    name: "Royal Enfield Classic 350 Air Filter",
    shortName: "Classic 350 Air Filter",
    partNumber: "RE350-AIR-012",
    sku: "SSP-RE350-AIR-012",
    brand: "Royal Enfield",
    bikeBrand: "Royal Enfield",
    manufacturerBrand: "Aftermarket",
    category: "Engine Parts",
    subCategory: "Air Filters",
    compatibleBrands: ["Royal Enfield"],
    compatibleModels: ["Classic 350"],
    universalFitment: false,
    price: 399,
    mrp: 499,
    oldPrice: 499,
    discount: 20,
    currency: "INR",
    image: productImages[12],
    images: [productImages[12]],
    stock: 16,
    inStock: true,
    stockStatus: "In Stock",
    rating: 4.5,
    reviewCount: 21,
    description: "Air filter replacement listing for selected Royal Enfield Classic 350 applications. Confirm the generation, model year and original part number before ordering.",
    specifications: {
      productType: "Air Filter",
      position: "Engine Intake",
      vehicleType: "Motorcycle",
      condition: "New",
      material: "Filter media as supplied",
    },
    tags: ["air filter", "engine filter", "royal enfield", "classic 350", "re air filter"],
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },
];

/* =========================
   STORE SETTINGS
========================= */

export const storeSettings = {
  storeName: "Sharat Spare Parts",
  currency: "INR",
  currencySymbol: "₹",
  locale: "en-IN",

  taxIncludedInPrice: false,

  freeShippingThreshold: 999,
  standardShippingCharge: 60,

  returnWindowDays: 7,

  paymentMethods: [
    "UPI",
    "Credit Card",
    "Debit Card",
    "Net Banking",
    "Cash on Delivery",
  ],

  orderStatuses: [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
    "Returned",
  ],
};

/* =========================
   HELPER FUNCTIONS
========================= */

// Calculate discount percentage from MRP and selling price.
export const calculateDiscount = (mrp, price) => {
  if (!mrp || mrp <= 0) return 0;

  return Math.round(((mrp - price) / mrp) * 100);
};

// Format Indian currency.
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

// Get products by category.
export const getProductsByCategory = (category) => {
  if (!category || category === "All Categories") {
    return products.filter((product) => product.isActive);
  }

  return products.filter(
    (product) =>
      product.category === category && product.isActive
  );
};

// Get products by bike brand.
export const getProductsByBrand = (brand) => {
  if (!brand || brand === "All Bikes") {
    return products.filter((product) => product.isActive);
  }

  return products.filter(
    (product) =>
      product.bikeBrand === brand && product.isActive
  );
};

// Get products by bike model.
export const getProductsByModel = (model) => {
  if (!model) {
    return products.filter((product) => product.isActive);
  }

  return products.filter(
    (product) =>
      product.compatibleModels.includes(model) &&
      product.isActive
  );
};

// Search products by name, SKU, part number, brand,
// model, category or keywords.
export const searchProducts = (searchTerm) => {
  const query = searchTerm?.trim().toLowerCase();

  if (!query) {
    return products.filter((product) => product.isActive);
  }

  return products.filter((product) => {
    const searchableContent = [
      product.name,
      product.shortName,
      product.slug,
      product.partNumber,
      product.sku,
      product.brand,
      product.bikeBrand,
      product.manufacturerBrand,
      product.category,
      product.subCategory,
      product.description,
      ...product.compatibleModels,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();

    return (
      product.isActive &&
      searchableContent.includes(query)
    );
  });
};

// Get featured products.
export const getFeaturedProducts = () => {
  return products.filter(
    (product) => product.isActive && product.isFeatured
  );
};

// Get best-selling products.
export const getBestSellingProducts = () => {
  return products.filter(
    (product) => product.isActive && product.isBestSeller
  );
};

// Get products currently in stock.
export const getAvailableProducts = () => {
  return products.filter(
    (product) => product.isActive && product.inStock
  );
};

// Find product by ID.
export const getProductById = (id) => {
  return products.find(
    (product) => product.id === Number(id)
  );
};

// Find product by slug.
export const getProductBySlug = (slug) => {
  return products.find(
    (product) => product.slug === slug && product.isActive
  );
};
