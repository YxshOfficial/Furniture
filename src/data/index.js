export const PRODUCTS = [
  {
    id: 1,
    name: "Luxe Velvet Sofa",
    slug: "luxe-velvet-sofa",
    category: "sofas",
    categoryLabel: "Sofas",
    price: 1299,
    originalPrice: 1599,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Forest Green", hex: "#2d5a3d" },
      { name: "Navy Blue", hex: "#1a2744" },
      { name: "Charcoal Gray", hex: "#3d3d3d" },
      { name: "Dusty Rose", hex: "#c4a0a0" }
    ],
    dimensions: { length: 220, width: 90, height: 85, unit: "cm" },
    material: "Velvet upholstery, Solid Teak Wood Frame",
    weight: "65 kg",
    weightCapacity: "300 kg",
    features: ["Removable cushions", "High-density foam", "Anti-sag springs", "Solid wood legs"],
    rating: 4.8,
    reviewCount: 124,
    description: "Sink into luxury with our Luxe Velvet Sofa. Crafted with premium velvet upholstery over a solid teak wood frame, this sofa combines timeless elegance with exceptional comfort. The high-density foam cushions and anti-sag spring system ensure lasting support for years to come.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: true,
    isNew: false,
    discount: 19,
    tags: ["velvet", "luxury", "3-seater"]
  },
  {
    id: 2,
    name: "Nordic Oak Bed Frame",
    slug: "nordic-oak-bed-frame",
    category: "beds",
    categoryLabel: "Beds",
    price: 899,
    originalPrice: 1099,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Natural Oak", hex: "#c4a97d" },
      { name: "Dark Walnut", hex: "#4a3728" },
      { name: "White Wash", hex: "#e8e0d6" }
    ],
    dimensions: { length: 210, width: 160, height: 100, unit: "cm" },
    material: "Solid Oak Wood, Natural Lacquer Finish",
    weight: "55 kg",
    weightCapacity: "400 kg",
    features: ["Slatted base included", "Under-bed storage space", "No-squeak joints", "Headboard with shelf"],
    rating: 4.6,
    reviewCount: 89,
    description: "The Nordic Oak Bed Frame brings Scandinavian simplicity to your bedroom. Made from sustainably sourced solid oak, this bed features clean lines, a built-in headboard shelf, and a slatted base for optimal mattress ventilation. Queen size fits standard mattresses.",
    deliveryDays: 10,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: true,
    isNew: false,
    discount: 18,
    tags: ["oak", "scandinavian", "queen"]
  },
  {
    id: 3,
    name: "Milano Marble Dining Table",
    slug: "milano-marble-dining-table",
    category: "dining",
    categoryLabel: "Dining",
    price: 1599,
    originalPrice: 1999,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "White Carrara", hex: "#f0ede8" },
      { name: "Black Marquina", hex: "#1a1a1a" }
    ],
    dimensions: { length: 180, width: 90, height: 75, unit: "cm" },
    material: "Italian Marble Top, Powder-Coated Steel Base",
    weight: "85 kg",
    weightCapacity: "150 kg",
    features: ["Seats 6 comfortably", "Anti-scratch surface", "Adjustable feet", "Easy-clean marble"],
    rating: 4.9,
    reviewCount: 67,
    description: "Make a statement with the Milano Marble Dining Table. Featuring a genuine Italian Carrara marble top atop a sleek powder-coated steel base, this table is the epitome of modern luxury dining. Seats up to 6 guests comfortably.",
    deliveryDays: 14,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: true,
    discount: 20,
    tags: ["marble", "italian", "6-seater"]
  },
  {
    id: 4,
    name: "ErgoMax Pro Office Chair",
    slug: "ergomax-pro-office-chair",
    category: "office",
    categoryLabel: "Office",
    price: 649,
    originalPrice: 799,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1589884629038-b631346a23c0?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596162954151-cdcb4c0f6523?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Midnight Black", hex: "#1a1a1a" },
      { name: "Storm Gray", hex: "#5a5a5a" },
      { name: "Cloud White", hex: "#f0f0f0" }
    ],
    dimensions: { length: 68, width: 68, height: 120, unit: "cm" },
    material: "Breathable Mesh Back, Memory Foam Seat",
    weight: "18 kg",
    weightCapacity: "150 kg",
    features: ["Adjustable lumbar support", "4D armrests", "135° recline", "Height adjustable", "Silent casters"],
    rating: 4.7,
    reviewCount: 203,
    description: "Work in supreme comfort with the ErgoMax Pro. Designed with ergonomics experts, this office chair features breathable mesh back, memory foam seat, adjustable lumbar support, and 4D armrests. Perfect for long work sessions.",
    deliveryDays: 5,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: true,
    isNew: false,
    discount: 19,
    tags: ["ergonomic", "mesh", "adjustable"]
  },
  {
    id: 5,
    name: "Aria Modular Bookshelf",
    slug: "aria-modular-bookshelf",
    category: "storage",
    categoryLabel: "Storage",
    price: 499,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588515724527-074a7a56616c?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Natural Maple", hex: "#d4b896" },
      { name: "Espresso", hex: "#3c2415" },
      { name: "White", hex: "#ffffff" }
    ],
    dimensions: { length: 160, width: 35, height: 200, unit: "cm" },
    material: "Engineered Wood with Real Wood Veneer",
    weight: "42 kg",
    weightCapacity: "80 kg",
    features: ["5 adjustable shelves", "Wall-mount option", "Modular design", "Anti-tip hardware included"],
    rating: 4.5,
    reviewCount: 78,
    description: "The Aria Modular Bookshelf combines form and function with its clean-lined design. Featuring 5 adjustable shelves and modular stacking capability, it adapts to your space and growing collection.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: true,
    discount: null,
    tags: ["modular", "bookshelf", "storage"]
  },
  {
    id: 6,
    name: "Teak Garden Lounge Set",
    slug: "teak-garden-lounge-set",
    category: "outdoor",
    categoryLabel: "Outdoor",
    price: 1899,
    originalPrice: 2399,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Natural Teak", hex: "#b8956a" },
      { name: "Weathered Gray", hex: "#8a8a7d" }
    ],
    dimensions: { length: 250, width: 180, height: 70, unit: "cm" },
    material: "Grade-A Teak Wood, Sunbrella Cushion Fabric",
    weight: "75 kg",
    weightCapacity: "500 kg",
    features: ["Weather-resistant", "UV-protected cushions", "4-piece set", "Includes coffee table"],
    rating: 4.8,
    reviewCount: 45,
    description: "Transform your outdoor space with our Teak Garden Lounge Set. Crafted from Grade-A teak wood with Sunbrella cushions, this 4-piece set withstands the elements while providing luxurious comfort. Includes 2 sofas, 1 armchair, and 1 coffee table.",
    deliveryDays: 14,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 21,
    tags: ["teak", "outdoor", "set"]
  },
  {
    id: 7,
    name: "Cloud Comfort Sectional",
    slug: "cloud-comfort-sectional",
    category: "sofas",
    categoryLabel: "Sofas",
    price: 2199,
    originalPrice: 2699,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Cream", hex: "#f5f0eb" },
      { name: "Slate Blue", hex: "#6b7d8e" },
      { name: "Warm Taupe", hex: "#b8a394" }
    ],
    dimensions: { length: 300, width: 200, height: 80, unit: "cm" },
    material: "Premium Linen Blend, Kiln-Dried Hardwood Frame",
    weight: "95 kg",
    weightCapacity: "500 kg",
    features: ["L-shaped design", "Feather-filled cushions", "Removable covers", "Built-in USB ports"],
    rating: 4.9,
    reviewCount: 156,
    description: "The Cloud Comfort Sectional redefines relaxation. This L-shaped sectional features feather-filled cushions wrapped in premium linen, offering cloud-like comfort. Built-in USB ports keep your devices charged while you lounge.",
    deliveryDays: 10,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: true,
    isNew: false,
    discount: 19,
    tags: ["sectional", "linen", "l-shaped"]
  },
  {
    id: 8,
    name: "Zen Platform Bed",
    slug: "zen-platform-bed",
    category: "beds",
    categoryLabel: "Beds",
    price: 1199,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Natural Walnut", hex: "#6b4226" }
    ],
    dimensions: { length: 215, width: 165, height: 35, unit: "cm" },
    material: "Solid Black Walnut, Japanese Joinery",
    weight: "60 kg",
    weightCapacity: "400 kg",
    features: ["Low-profile design", "No box spring needed", "Japanese-inspired joinery", "Floating nightstands"],
    rating: 4.7,
    reviewCount: 92,
    description: "Inspired by Japanese minimalism, the Zen Platform Bed features an ultra-low profile with floating nightstands. Crafted from solid black walnut using traditional joinery techniques — no screws or nails needed.",
    deliveryDays: 12,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: true,
    discount: null,
    tags: ["platform", "japanese", "minimalist"]
  },
  {
    id: 9,
    name: "Bistro Round Dining Set",
    slug: "bistro-round-dining-set",
    category: "dining",
    categoryLabel: "Dining",
    price: 799,
    originalPrice: 999,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Natural", hex: "#c4a97d" },
      { name: "White + Natural", hex: "#f0ede8" }
    ],
    dimensions: { length: 100, width: 100, height: 75, unit: "cm" },
    material: "Solid Beech Wood, Water-Based Lacquer",
    weight: "35 kg",
    weightCapacity: "120 kg",
    features: ["4 chairs included", "Space-saving round design", "Stackable chairs", "Child-safe finish"],
    rating: 4.4,
    reviewCount: 56,
    description: "Perfect for small spaces, the Bistro Round Dining Set includes a round table and 4 stackable chairs. Made from solid beech wood with a child-safe, water-based lacquer finish.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 20,
    tags: ["round", "set", "4-seater"]
  },
  {
    id: 10,
    name: "Executive Standing Desk",
    slug: "executive-standing-desk",
    category: "office",
    categoryLabel: "Office",
    price: 849,
    originalPrice: 999,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1589884629038-b631346a23c0?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Walnut Top", hex: "#6b4226" },
      { name: "White Top", hex: "#ffffff" },
      { name: "Bamboo Top", hex: "#d4b078" }
    ],
    dimensions: { length: 160, width: 80, height: "72-120", unit: "cm" },
    material: "Solid Wood Top, Dual-Motor Steel Frame",
    weight: "38 kg",
    weightCapacity: "120 kg",
    features: ["Electric height adjustment", "4 memory presets", "Cable management tray", "Anti-collision sensor"],
    rating: 4.8,
    reviewCount: 178,
    description: "The Executive Standing Desk features a powerful dual-motor system for smooth, quiet height adjustment from 72cm to 120cm. With 4 memory presets and built-in cable management, it's the ultimate productive workspace.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: true,
    isNew: false,
    discount: 15,
    tags: ["standing", "electric", "height-adjustable"]
  },
  {
    id: 11,
    name: "Vintage Leather Armchair",
    slug: "vintage-leather-armchair",
    category: "sofas",
    categoryLabel: "Sofas",
    price: 899,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Cognac", hex: "#9a5a2a" },
      { name: "Dark Brown", hex: "#3c2415" },
      { name: "Black", hex: "#1a1a1a" }
    ],
    dimensions: { length: 82, width: 85, height: 90, unit: "cm" },
    material: "Top-Grain Leather, Solid Oak Frame",
    weight: "32 kg",
    weightCapacity: "150 kg",
    features: ["Hand-stitched details", "Brass nail-head trim", "Pocket spring cushion", "Leather ages beautifully"],
    rating: 4.6,
    reviewCount: 67,
    description: "The Vintage Leather Armchair is a timeless statement piece. Upholstered in top-grain leather that develops a beautiful patina over time, featuring hand-stitched details and brass nail-head trim.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: null,
    tags: ["leather", "vintage", "armchair"]
  },
  {
    id: 12,
    name: "Hampton Wardrobe",
    slug: "hampton-wardrobe",
    category: "storage",
    categoryLabel: "Storage",
    price: 1299,
    originalPrice: 1499,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588515724527-074a7a56616c?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Matte White", hex: "#f5f5f5" },
      { name: "Oak Effect", hex: "#c4a97d" }
    ],
    dimensions: { length: 200, width: 60, height: 220, unit: "cm" },
    material: "Engineered Wood, Soft-Close Hinges",
    weight: "95 kg",
    weightCapacity: "100 kg",
    features: ["3-door design", "Built-in mirror", "Internal drawers", "Soft-close doors", "Adjustable shelves"],
    rating: 4.5,
    reviewCount: 34,
    description: "The Hampton Wardrobe offers generous storage with a 3-door design, built-in mirror, internal drawers, and adjustable shelves. Soft-close hinges ensure quiet operation.",
    deliveryDays: 14,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 13,
    tags: ["wardrobe", "3-door", "mirror"]
  },
  {
    id: 13,
    name: "Rattan Patio Chair",
    slug: "rattan-patio-chair",
    category: "outdoor",
    categoryLabel: "Outdoor",
    price: 349,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Natural Rattan", hex: "#c4a97d" },
      { name: "Black", hex: "#2d2d2d" }
    ],
    dimensions: { length: 75, width: 70, height: 85, unit: "cm" },
    material: "Synthetic Rattan, Aluminum Frame",
    weight: "8 kg",
    weightCapacity: "150 kg",
    features: ["All-weather resistant", "Stackable", "UV-protected", "Cushion included"],
    rating: 4.3,
    reviewCount: 89,
    description: "Stylish and durable, the Rattan Patio Chair features a synthetic rattan weave over a lightweight aluminum frame. All-weather resistant and stackable for easy storage.",
    deliveryDays: 5,
    freeDelivery: false,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: null,
    tags: ["rattan", "patio", "stackable"]
  },
  {
    id: 14,
    name: "Scandi Nightstand",
    slug: "scandi-nightstand",
    category: "beds",
    categoryLabel: "Beds",
    price: 199,
    originalPrice: 249,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "White + Oak", hex: "#e8e0d6" },
      { name: "Gray + Oak", hex: "#a0a0a0" }
    ],
    dimensions: { length: 45, width: 35, height: 55, unit: "cm" },
    material: "Solid Pine, Oak Veneer Top",
    weight: "8 kg",
    weightCapacity: "25 kg",
    features: ["1 drawer", "Open shelf", "Tapered legs", "Easy assembly"],
    rating: 4.4,
    reviewCount: 143,
    description: "A perfect bedside companion, the Scandi Nightstand features a clean design with one drawer and an open shelf. Tapered oak legs add a touch of mid-century charm.",
    deliveryDays: 5,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 20,
    tags: ["nightstand", "scandinavian", "small"]
  },
  {
    id: 15,
    name: "Industrial Coffee Table",
    slug: "industrial-coffee-table",
    category: "dining",
    categoryLabel: "Dining",
    price: 449,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Reclaimed Wood", hex: "#8b6f47" },
      { name: "Dark Iron", hex: "#2d2d2d" }
    ],
    dimensions: { length: 120, width: 60, height: 45, unit: "cm" },
    material: "Reclaimed Mango Wood, Cast Iron Legs",
    weight: "28 kg",
    weightCapacity: "50 kg",
    features: ["Live edge design", "Each piece unique", "Lower storage shelf", "Non-scratch feet"],
    rating: 4.7,
    reviewCount: 91,
    description: "Each Industrial Coffee Table is one-of-a-kind, crafted from reclaimed mango wood with natural live edges. The cast iron legs add an industrial touch while a lower shelf provides extra storage.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: null,
    tags: ["industrial", "reclaimed", "coffee-table"]
  },
  {
    id: 16,
    name: "Kids Bunk Bed",
    slug: "kids-bunk-bed",
    category: "beds",
    categoryLabel: "Beds",
    price: 699,
    originalPrice: 849,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Natural Pine", hex: "#d4b896" }
    ],
    dimensions: { length: 200, width: 100, height: 165, unit: "cm" },
    material: "Solid Pine Wood, Non-Toxic Paint",
    weight: "55 kg",
    weightCapacity: "100 kg per bunk",
    features: ["Safety guardrails", "Integrated ladder", "Under-bed storage", "Converts to 2 single beds"],
    rating: 4.5,
    reviewCount: 72,
    description: "Safe and fun, our Kids Bunk Bed features sturdy safety guardrails, an integrated ladder, and the ability to convert into two separate single beds as your children grow.",
    deliveryDays: 10,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 18,
    tags: ["bunk", "kids", "convertible"]
  },
  {
    id: 17,
    name: "Minimalist TV Console",
    slug: "minimalist-tv-console",
    category: "storage",
    categoryLabel: "Storage",
    price: 599,
    originalPrice: 749,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588515724527-074a7a56616c?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Matt Black", hex: "#1a1a1a" },
      { name: "Walnut", hex: "#6b4226" },
      { name: "White Oak", hex: "#e8ddd0" }
    ],
    dimensions: { length: 180, width: 40, height: 50, unit: "cm" },
    material: "Engineered Wood, Powder-Coated Steel Legs",
    weight: "30 kg",
    weightCapacity: "60 kg",
    features: ["Cable management holes", "Push-to-open drawers", "Fits TVs up to 75\"", "Wall-mountable"],
    rating: 4.6,
    reviewCount: 109,
    description: "The Minimalist TV Console blends seamlessly into any modern living room. Featuring push-to-open drawers, integrated cable management, and a floating visual effect with steel legs.",
    deliveryDays: 7,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: true,
    discount: 20,
    tags: ["tv-unit", "minimalist", "entertainment"]
  },
  {
    id: 18,
    name: "Upholstered Dining Chair",
    slug: "upholstered-dining-chair",
    category: "dining",
    categoryLabel: "Dining",
    price: 249,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "Sage Green", hex: "#8a9a7b" },
      { name: "Blush Pink", hex: "#d4a0a0" },
      { name: "Oatmeal", hex: "#d4c8b0" },
      { name: "Midnight Blue", hex: "#1a2744" }
    ],
    dimensions: { length: 50, width: 55, height: 85, unit: "cm" },
    material: "Boucle Fabric, Solid Beech Legs",
    weight: "6 kg",
    weightCapacity: "120 kg",
    features: ["Stain-resistant fabric", "Padded seat & back", "Non-scratch floor protectors", "Sold individually"],
    rating: 4.3,
    reviewCount: 201,
    description: "Add a pop of color and comfort to your dining room with our Upholstered Dining Chair. The boucle fabric is soft to the touch yet stain-resistant, making it perfect for everyday use.",
    deliveryDays: 5,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: null,
    tags: ["dining-chair", "boucle", "colorful"]
  },
  {
    id: 19,
    name: "Smart Bedside Lamp Table",
    slug: "smart-bedside-lamp-table",
    category: "beds",
    categoryLabel: "Beds",
    price: 299,
    originalPrice: null,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Black", hex: "#1a1a1a" }
    ],
    dimensions: { length: 50, width: 40, height: 60, unit: "cm" },
    material: "MDF with Glass Top, Built-in LED",
    weight: "12 kg",
    weightCapacity: "20 kg",
    features: ["Built-in wireless charger", "Touch-activated LED lamp", "2 USB ports", "Soft-close drawer"],
    rating: 4.7,
    reviewCount: 88,
    description: "The Smart Bedside Lamp Table combines a nightstand, lamp, and charging station in one sleek unit. Touch-activated LED lighting, wireless charging pad, and USB ports keep everything powered and organized.",
    deliveryDays: 5,
    freeDelivery: true,
    assemblyRequired: true,
    inStock: true,
    isBestSeller: false,
    isNew: true,
    discount: null,
    tags: ["smart", "nightstand", "wireless-charging"]
  },
  {
    id: 20,
    name: "Chesterfield Sofa",
    slug: "chesterfield-sofa",
    category: "sofas",
    categoryLabel: "Sofas",
    price: 1799,
    originalPrice: 2199,
    currency: "$",
    images: [
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=3840&q=90&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=3840&q=90&auto=format&fit=crop"
    ],
    colors: [
      { name: "British Tan", hex: "#9a5a2a" },
      { name: "Oxblood Red", hex: "#6b1a1a" },
      { name: "Forest Green", hex: "#2d5a3d" }
    ],
    dimensions: { length: 230, width: 95, height: 78, unit: "cm" },
    material: "Full-Grain Leather, Seasoned Hardwood Frame",
    weight: "78 kg",
    weightCapacity: "350 kg",
    features: ["Hand-tufted buttons", "Rolled arms", "Brass casters", "8-way hand-tied springs"],
    rating: 4.9,
    reviewCount: 45,
    description: "A true classic, the Chesterfield Sofa features hand-tufted button detailing, rolled arms, and brass casters. Upholstered in full-grain leather over an 8-way hand-tied spring system for unmatched comfort and durability.",
    deliveryDays: 14,
    freeDelivery: true,
    assemblyRequired: false,
    inStock: true,
    isBestSeller: false,
    isNew: false,
    discount: 18,
    tags: ["chesterfield", "leather", "classic"]
  }
];

export const CATEGORIES = [
  { id: "sofas", name: "Sofas & Couches", count: 4, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=3840&q=90&auto=format&fit=crop" },
  { id: "beds", name: "Beds & Mattresses", count: 5, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=3840&q=90&auto=format&fit=crop" },
  { id: "dining", name: "Dining & Kitchen", count: 4, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=3840&q=90&auto=format&fit=crop" },
  { id: "office", name: "Office Furniture", count: 2, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=3840&q=90&auto=format&fit=crop" },
  { id: "storage", name: "Storage & Shelving", count: 3, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=3840&q=90&auto=format&fit=crop" },
  { id: "outdoor", name: "Outdoor & Garden", count: 2, image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=3840&q=90&auto=format&fit=crop" }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Interior Designer",
    text: "Artisan Home's furniture is exceptional. The quality of the Luxe Velvet Sofa exceeded my expectations — my clients love it. The delivery was seamless and the customer service was top-notch.",
    rating: 5,
    avatar: "SM"
  },
  {
    name: "James Rodriguez",
    role: "Homeowner",
    text: "We furnished our entire living room from Artisan Home. The Nordic Oak Bed Frame is beautiful and the build quality is outstanding. Highly recommend for anyone looking for premium furniture.",
    rating: 5,
    avatar: "JR"
  },
  {
    name: "Emily Chen",
    role: "Architect",
    text: "I've been recommending Artisan Home to all my clients. The Milano Marble Dining Table is a showstopper. Great attention to detail and the assembly service was professional.",
    rating: 5,
    avatar: "EC"
  }
];

export const PRODUCT_REVIEWS = [
  { name: "Alex Thompson", date: "2 weeks ago", rating: 5, text: "Absolutely stunning piece of furniture. The quality is incredible and it looks even better in person. Delivery was fast and the team was very professional.", verified: true, avatar: "AT" },
  { name: "Maria Garcia", date: "1 month ago", rating: 4, text: "Beautiful design and comfortable. Assembly was straightforward with clear instructions. Took about 45 minutes. Only wish it came in more color options.", verified: true, avatar: "MG" },
  { name: "David Kim", date: "1 month ago", rating: 5, text: "Best furniture purchase I've made. The attention to detail is remarkable — from the stitching to the wood finish. Worth every penny.", verified: true, avatar: "DK" },
  { name: "Sophie Laurent", date: "2 months ago", rating: 5, text: "Received so many compliments from guests. The materials feel premium and the design is timeless. Very happy with this purchase.", verified: true, avatar: "SL" },
  { name: "Robert Wilson", date: "3 months ago", rating: 4, text: "Great quality and looks amazing in our living room. The customer service team was helpful when I had questions about delivery scheduling.", verified: false, avatar: "RW" }
];

export const FAQ_DATA = [
  {
    category: "Ordering",
    questions: [
      { q: "How do I place an order?", a: "Simply browse our collection, select the items you love, choose your preferred color and size options, add them to your cart, and proceed to checkout. You can pay using credit card, debit card, UPI, or cash on delivery." },
      { q: "Can I modify or cancel my order?", a: "You can modify or cancel your order within 24 hours of placing it. After that, the order enters production and cannot be changed. Please contact our support team immediately if you need to make changes." },
      { q: "Do you offer bulk or trade discounts?", a: "Yes! We offer special pricing for interior designers, architects, and bulk orders. Please contact our trade team at trade@artisanhome.com for a custom quote." },
      { q: "Is my payment information secure?", a: "Absolutely. We use industry-standard SSL encryption and never store your full payment details on our servers. All transactions are processed through certified payment gateways." }
    ]
  },
  {
    category: "Delivery",
    questions: [
      { q: "What are the delivery charges?", a: "We offer free delivery on all orders above $499. For orders below $499, a flat delivery fee of $49 applies. White-glove delivery service (room placement + packaging removal) is available for an additional $79." },
      { q: "How long does delivery take?", a: "Standard delivery takes 5-14 business days depending on the product and your location. In-stock items typically ship within 3-5 days. Custom or made-to-order items may take 4-6 weeks." },
      { q: "Do you deliver to my area?", a: "We deliver nationwide across the continental US. For Alaska, Hawaii, and international shipping, please contact our support team for availability and pricing." },
      { q: "Can I track my order?", a: "Yes! Once your order ships, you'll receive a tracking number via email and SMS. You can also track your order on our Order Tracking page using your order ID." }
    ]
  },
  {
    category: "Returns & Refunds",
    questions: [
      { q: "What is your return policy?", a: "We offer a 30-day return policy for most items. Products must be in original condition with all packaging. Custom-made items and items marked as final sale are not eligible for return." },
      { q: "How do I initiate a return?", a: "Contact our support team via email, phone, or WhatsApp with your order number. We'll arrange a pickup at your convenience. Once we receive and inspect the item, your refund will be processed within 5-7 business days." },
      { q: "Do I have to pay for return shipping?", a: "If the return is due to a defect or our error, return shipping is completely free. For change-of-mind returns, a return shipping fee of $49 applies for standard items." },
      { q: "Can I exchange an item?", a: "Yes, exchanges are available for different colors or sizes of the same product. Contact us within 30 days of delivery and we'll arrange the exchange at no extra cost." }
    ]
  },
  {
    category: "Assembly",
    questions: [
      { q: "Do your products require assembly?", a: "Some products come fully assembled, while others require minimal assembly. Each product page clearly states whether assembly is required. We include all necessary tools and detailed instructions." },
      { q: "Do you offer assembly services?", a: "Yes! We offer professional assembly service for $49-$99 depending on the product. You can add this service during checkout. Our team will assemble the furniture in your home." },
      { q: "How long does assembly take?", a: "Most items can be assembled in 30-60 minutes. Larger pieces like wardrobes and bed frames may take 1-2 hours. Professional assembly is typically completed within the hour." },
      { q: "What if parts are missing or damaged?", a: "We're sorry if that happens! Contact us immediately with photos and your order number. We'll ship replacement parts via express delivery at no cost to you." }
    ]
  },
  {
    category: "Payment",
    questions: [
      { q: "What payment methods do you accept?", a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, UPI, and Cash on Delivery (available in select cities)." },
      { q: "Do you offer installment plans?", a: "Yes! We offer 0% EMI options on select credit cards for orders above $499. You can also use services like Affirm or Klarna for buy-now-pay-later options at checkout." },
      { q: "When will I be charged?", a: "Your payment is processed immediately upon placing the order. For Cash on Delivery orders, payment is collected at the time of delivery." },
      { q: "Is there a price match guarantee?", a: "We're confident in our pricing. If you find the exact same product for less at an authorized retailer within 14 days of purchase, we'll match the price. Contact us with proof of the lower price." }
    ]
  }
];

export const MATERIALS = ["Wood","Metal","Fabric","Leather","Marble","Rattan","Velvet","Mesh"];
