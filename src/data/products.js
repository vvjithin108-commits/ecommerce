import { storage } from '../services/storage';

export const initialProducts = [
  {
    id: '1',
    name: 'Phenox Nebula Run',
    description: 'Engineered for futuristic performance. Features an adaptive mesh upper, responsive high-rebound cushioning, and a neon-glow aesthetics. Perfect for high-intensity runs or premium streetwear.',
    price: 189.99,
    originalPrice: 220.00,
    imagePath: 'nebula-run.jpg',
    category: 'Running',
    rating: 4.8,
    reviewsCount: 124,
    sizes: [8, 9, 10, 11, 12],
    colors: [
      { name: 'Volt Glow', hex: '#bef264' },
      { name: 'Nebula Purple', hex: '#a855f7' },
      { name: 'Midnight Black', hex: '#111827' }
    ],
    stockQuantity: 15,
    featured: true,
    trending: true,
    bestSeller: false
  },
  {
    id: '2',
    name: 'Phenox Stealth Court',
    description: 'Rule the court in stealth style. High-top ankle support, full-grain action leather overlays, and multi-directional herringbone tread patterns. Ideal for explosive basketball plays and street aesthetics.',
    price: 199.99,
    originalPrice: 199.99,
    imagePath: 'stealth-court.jpg',
    category: 'Basketball',
    rating: 4.9,
    reviewsCount: 98,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Stealth Red/Black', hex: '#ef4444' },
      { name: 'Shadow Grey', hex: '#4b5563' }
    ],
    stockQuantity: 8,
    featured: true,
    trending: false,
    bestSeller: true
  },
  {
    id: '3',
    name: 'Phenox Retro Aura',
    description: 'Pastel perfection with throwback DNA. Combines premium suede, breathable micro-mesh, and a chunky midsole designed for everyday lifestyle comfort. Inspired by classic 90s court shoes.',
    price: 145.00,
    originalPrice: 175.00,
    imagePath: 'retro-aura.jpg',
    category: 'Lifestyle',
    rating: 4.7,
    reviewsCount: 156,
    sizes: [7, 8, 9, 10, 11],
    colors: [
      { name: 'Aura Purple', hex: '#c084fc' },
      { name: 'Cotton Pink', hex: '#f472b6' },
      { name: 'Classic White', hex: '#ffffff' }
    ],
    stockQuantity: 22,
    featured: false,
    trending: true,
    bestSeller: false
  },
  {
    id: '4',
    name: 'Phenox Oasis Knit',
    description: 'Slip into absolute comfort. Constructed with a single-piece recycled knit upper that fits like a sock, and a bio-based foam sole. Feels light as air while offering incredible support.',
    price: 129.99,
    originalPrice: 129.99,
    imagePath: 'oasis-knit.jpg',
    category: 'Lifestyle',
    rating: 4.6,
    reviewsCount: 82,
    sizes: [8, 9, 10, 11],
    colors: [
      { name: 'Oasis Sand', hex: '#f5e6d3' },
      { name: 'Forest Green', hex: '#15803d' }
    ],
    stockQuantity: 12,
    featured: false,
    trending: false,
    bestSeller: true
  },
  {
    id: '5',
    name: 'Phenox Ignite Pro',
    description: 'Unleash your training potential. Cross-training stability wrap, low-profile firm midsole, and sticky rubber grip for maximum traction during heavy lifts or agile training sessions.',
    price: 159.99,
    originalPrice: 180.00,
    imagePath: 'ignite-pro.jpg',
    category: 'Training',
    rating: 4.8,
    reviewsCount: 67,
    sizes: [8, 9, 10, 11, 12],
    colors: [
      { name: 'Ignite Crimson', hex: '#dc2626' },
      { name: 'Carbon Black', hex: '#1f2937' }
    ],
    stockQuantity: 5,
    featured: true,
    trending: false,
    bestSeller: false
  },
  {
    id: '6',
    name: 'Phenox Glide Max',
    description: 'Ultra-cushioned running champion. Engineered with our thickest responsive foam stack to date, absorbing impact and returning energy stride after stride. Ideal for long-distance marathon training.',
    price: 175.00,
    originalPrice: 175.00,
    imagePath: 'glide-max.jpg',
    category: 'Running',
    rating: 4.7,
    reviewsCount: 110,
    sizes: [8, 9, 10, 11, 12],
    colors: [
      { name: 'Midnight Blue', hex: '#1e3a8a' },
      { name: 'Stealth Grey', hex: '#374151' }
    ],
    stockQuantity: 18,
    featured: false,
    trending: true,
    bestSeller: true
  },
  {
    id: '7',
    name: 'Phenox Vertex Hiker',
    description: 'Hybrid outdoor design. Weather-resistant premium leather, metal speed-hook lacing system, and deep-lugged outsole built to conquer both mountain trails and wet city streets.',
    price: 210.00,
    originalPrice: 240.00,
    imagePath: 'vertex-hiker.jpg',
    category: 'Training',
    rating: 4.9,
    reviewsCount: 43,
    sizes: [8, 9, 10, 11, 12],
    colors: [
      { name: 'Trail Ochre', hex: '#ca8a04' },
      { name: 'Earth Brown', hex: '#78350f' }
    ],
    stockQuantity: 6,
    featured: false,
    trending: false,
    bestSeller: false
  },
  {
    id: '8',
    name: 'Phenox Street Flow',
    description: 'Casual sophistication for daily wear. Premium tumbled leather upper, contrasting heel tabs, and low-profile vulcanized rubber cupsole. The quintessential minimalist sneaker for modern aesthetics.',
    price: 139.99,
    originalPrice: 150.00,
    imagePath: 'street-flow.jpg',
    category: 'Lifestyle',
    rating: 4.5,
    reviewsCount: 204,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: 'Classic Tan', hex: '#d97706' },
      { name: 'Soft Chalk', hex: '#f3f4f6' }
    ],
    stockQuantity: 25,
    featured: false,
    trending: false,
    bestSeller: true
  }
];

export const getProducts = () => {
  return initialProducts.map(p => ({
    ...p,
    imageUrl: storage.from('products').getPublicUrl(p.imagePath).data.publicUrl
  }));
};
