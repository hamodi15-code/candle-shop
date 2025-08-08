// Mock catalog data (can be replaced later by real API)
export const CATEGORIES = [
  { id: "scented", name: "Scented" },
  { id: "decor", name: "Decor" },
  { id: "personalized", name: "Personalized" },
];

export const PRODUCTS = [
  {
    id: "c1",
    slug: "vanilla-classic",
    title: "Vanilla Classic",
    categoryId: "scented",
    price: 45,
    images: [
      "https://m.media-amazon.com/images/I/61i6WEVK0nL._UF894,1000_QL80_.jpg",
    ],
    description: "Handmade vanilla-scented candle.",
    variants: [
      { id: "c1-s", label: "Small", price: 45 },
      { id: "c1-m", label: "Medium", price: 60 },
      { id: "c1-l", label: "Large", price: 75 },
    ],
  },
  {
    id: "c2",
    slug: "lavender-glass",
    title: "Lavender in Glass",
    categoryId: "scented",
    price: 55,
    images: [
      "https://img.freepik.com/free-photo/candle-casting-soft-light-with-natureinspired-shadow_24972-3039.jpg?semt=ais_hybrid&w=740&q=80",
    ],
    description: "Relaxing lavender candle in glass jar.",
    variants: [{ id: "c2-m", label: "Medium", price: 55 }],
  },
  {
    id: "c3",
    slug: "hamsa-decor",
    title: "Hamsa Decor",
    categoryId: "decor",
    price: 80,
    images: [
      "https://thumbs.dreamstime.com/b/elegant-candle-mockup-featuring-vanilla-orchids-minimalist-surface-simple-elegant-candle-placed-smooth-surface-365523315.jpg",
    ],
    description: "Decorative hamsa-shaped candle.",
    variants: [{ id: "c3-l", label: "Large", price: 80 }],
  },
];
