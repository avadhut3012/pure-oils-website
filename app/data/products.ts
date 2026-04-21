export interface Product {
  id: string;
  name: string;
  type: "cold-press" | "refined";
  description: string;
  sizes: string[];
  image: string;
  benefits: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Extra Virgin Olive Oil",
    type: "cold-press",
    description: "Premium quality, rich in antioxidants and healthy fats. Perfect for salads and low-heat cooking.",
    sizes: ["250ml", "500ml", "1L", "3L"],
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
    benefits: ["Heart healthy", "Rich in antioxidants", "Anti-inflammatory"]
  },
  {
    id: "2",
    name: "Coconut Oil",
    type: "cold-press",
    description: "Versatile virgin coconut oil ideal for cooking, baking, and natural skincare routines.",
    sizes: ["100ml", "250ml", "500ml", "1L"],
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?w=400&h=400&fit=crop",
    benefits: ["Boosts metabolism", "Hair & skin care", "Natural energy source"]
  },
  {
    id: "3",
    name: "Sunflower Oil",
    type: "refined",
    description: "Light, neutral-flavored oil perfect for everyday cooking, frying, and baking.",
    sizes: ["1L", "2L", "5L", "10L"],
    image: "https://images.unsplash.com/photo-1597773153158-57c2d320e6d6?w=400&h=400&fit=crop",
    benefits: ["High smoke point", "Vitamin E rich", "Light flavor"]
  },
  {
    id: "4",
    name: "Mustard Oil",
    type: "cold-press",
    description: "Traditional oil with a strong, distinctive aroma. Popular in Asian cuisine for pickling and frying.",
    sizes: ["200ml", "500ml", "1L", "5L"],
    image: "https://images.unsplash.com/photo-1596097635121-14b63b7a6c4a?w=400&h=400&fit=crop",
    benefits: ["Antibacterial properties", "Promotes digestion", "Good for hair"]
  },
  {
    id: "5",
    name: "Sesame Oil",
    type: "cold-press",
    description: "Nutty, aromatic oil essential for Asian cuisine. Perfect for stir-fries and seasonings.",
    sizes: ["100ml", "250ml", "500ml", "1L"],
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&h=400&fit=crop",
    benefits: ["Bone health", "Antioxidant rich", "Skin nourishment"]
  },
  {
    id: "6",
    name: "Groundnut Oil",
    type: "cold-press",
    description: "Rich, roasted peanut flavor oil excellent for deep frying and traditional recipes.",
    sizes: ["250ml", "500ml", "1L", "5L"],
    image: "https://images.unsplash.com/photo-1597714026720-8f74c62310ba?w=400&h=400&fit=crop",
    benefits: ["Heart healthy fats", "High smoke point", "Rich in Vitamin E"]
  },
  {
    id: "7",
    name: "Flaxseed Oil",
    type: "cold-press",
    description: "Premium source of Omega-3 fatty acids. Best used raw for maximum nutritional benefits.",
    sizes: ["100ml", "250ml", "500ml"],
    image: "https://images.unsplash.com/photo-1599430315181-f5d7d53f4772?w=400&h=400&fit=crop",
    benefits: ["Omega-3 rich", "Brain health", "Anti-inflammatory"]
  },
  {
    id: "8",
    name: "Avocado Oil",
    type: "cold-press",
    description: "Smooth, buttery oil with a high smoke point. Excellent for cooking, grilling, and dressings.",
    sizes: ["250ml", "500ml", "1L", "3L"],
    image: "https://images.unsplash.com/photo-1600177897995-a6fde3c1e9c9?w=400&h=400&fit=crop",
    benefits: ["Heart healthy", "High smoke point", "Skin moisturizing"]
  }
];

export const featuredProducts = products.slice(0, 4);
