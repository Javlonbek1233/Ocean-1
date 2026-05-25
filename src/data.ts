import { MenuItem, GalleryItem, Testimonial, Statistic } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "menu-1",
    name: "Ocean Salt Pearl Macchiato",
    description: "Our signature double-shot single-origin espresso crowned with artisanal sea-salted cream foam and 24k edible gold dust flakes.",
    price: 14.00,
    category: "brews",
    tags: ["Signature", "Cold / Hot", "Award Winning"],
    image: "/src/assets/images/signature_coffee_1779691439194.png",
    rating: 4.9,
    isFeatured: true
  },
  {
    id: "menu-2",
    name: "Abyssal Blue Curaçao Mint Tonic",
    description: "Premium cold-brewed butterfly pea flower tonic, carbonated spring water, organic mint extract, and a float of non-alcoholic blue curaçao syrup.",
    price: 12.50,
    category: "elixirs",
    tags: ["Botanical", "Fizzy", "Refresher"],
    image: "https://picsum.photos/seed/blue-elixir/600/450",
    rating: 4.8,
    isFeatured: true
  },
  {
    id: "menu-3",
    name: "Deep Sea Cold Drip",
    description: "Slow-siphoned iced coffee extracted drops-at-a-time over 24 hours through pure volcanic minerals for zero-acidity dark fruit notes.",
    price: 11.00,
    category: "brews",
    tags: ["Craft", "Siphon", "Limited Batch"],
    image: "https://picsum.photos/seed/cold-drip/600/450",
    rating: 4.7
  },
  {
    id: "menu-4",
    name: "Poseidon's Imperial Caviar Blinis",
    description: "Crisp charcoal-flecked blinis topped with premium Ossetra caviar, whipped seaweed kelp butter, and organic micro-dill.",
    price: 36.00,
    category: "caviar-confections",
    tags: ["Luxury", "Seafood", "Exclusive"],
    image: "https://picsum.photos/seed/caviar/600/450",
    rating: 5.0,
    isFeatured: true
  },
  {
    id: "menu-5",
    name: "Bering Sea Saffron Lobster Roll",
    description: "Warm butter-poached spiny lobster tucked in a toasted house-baked charcoal brioche roll, drizzled with saffron-infused yuzu emulsion.",
    price: 29.00,
    category: "oceanic",
    tags: ["Premium Seafood", "Savory", "Chef Special"],
    image: "https://picsum.photos/seed/lobster/600/450",
    rating: 4.9,
    isFeatured: true
  },
  {
    id: "menu-6",
    name: "Coral Reef Raspberry Choux",
    description: "Delicate craquelin pastry shell stuffed with sea-buckthorn fruit gelée, white chocolate chantilly cream, and shimmering edible ocean waves.",
    price: 13.50,
    category: "caviar-confections",
    tags: ["Sweet", "Delicate", "Gold Leaf"],
    image: "https://picsum.photos/seed/coral-dessert/600/450",
    rating: 4.8
  },
  {
    id: "menu-7",
    name: "Mermaid's Spirulina Breeze",
    description: "Creamy iced shake with hand-whisked matcha, active blue spirulina, rich coconut blossom nectar, and light almond milk fluff.",
    price: 12.00,
    category: "elixirs",
    tags: ["Healthy", "Coconut", "Visual Marvel"],
    image: "https://picsum.photos/seed/spirulina/600/450",
    rating: 4.6
  },
  {
    id: "menu-8",
    name: "Kelp-Infused Sea Salt Caramels",
    description: "House-made artisanal dark caramels slow-cooked with roasted oceanic kelp extracts and direct Atlantic sea salt crystals.",
    price: 9.00,
    category: "caviar-confections",
    tags: ["Sweet & Savory", "Handcrafted", "Take Home"],
    image: "https://picsum.photos/seed/caramels/600/450",
    rating: 4.9
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Celestial Ocean Vista",
    category: "ambiance",
    description: "Our main dining chamber bounded by massive high-transparency glass overlooking crashing deep-blue ocean waves at twilight.",
    image: "/src/assets/images/cafe_interior_1779691467162.png"
  },
  {
    id: "gal-2",
    title: "Signature Brewing Laboratory",
    category: "brews",
    description: "Our laboratory-grade espresso siphons extracting complex volatiles under specific vacuum temperature controls.",
    image: "https://picsum.photos/seed/brew-lab/800/1000"
  },
  {
    id: "gal-3",
    title: "The Golden Oyster Oyster Platters",
    category: "delicacies",
    description: "Direct-catch ocean fresh oysters served over shaved marine ice with champagne mignonette foam and finger lime caviar.",
    image: "https://picsum.photos/seed/oyster-bar/800/600"
  },
  {
    id: "gal-4",
    title: "Candlelight Sea Solitude",
    category: "ambiance",
    description: "Cosy alcoves with flickering fire tables designed for sunset contemplation, specialty coffee tasting, and couples.",
    image: "https://picsum.photos/seed/alcove/1000/800"
  },
  {
    id: "gal-5",
    title: "Foaming Marine Mocktails",
    category: "delicacies",
    description: "A close-up of our signature Abyssal Elixir showing its sparkling blue carbonation and edible violet petals.",
    image: "https://picsum.photos/seed/mocktail-pour/800/1200"
  },
  {
    id: "gal-6",
    title: "Bioluminescent Bar Counter",
    category: "ambiance",
    description: "Our hand-cast marine resin bar counter embedded with raw quartz crystal and organic bioluminescent enzymes that glow soft marine cyan.",
    image: "https://picsum.photos/seed/bar-glow/1200/800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Countess Isabella de Luna",
    role: "Gastronomis Columnist",
    review: "Cafe Ocean is not merely a gastronomic destination; it is a full sensory symphony. Sipping the Ocean Salt Pearl Macchiato while watching the heavy blue waves rise and crest is an otherworldly indulgence.",
    rating: 5,
    image: "https://picsum.photos/id/1025/300/300",
    date: "May 10, 2026"
  },
  {
    id: "test-2",
    name: "Adrian Vane",
    role: "Luxury Architect",
    review: "The architectural cohesion of this venue has blown me away. Embedding the structure directly into the coastal cliff while matching raw granite with gold-brushed ocean brass elements creates absolute spatial magic.",
    rating: 5,
    image: "https://picsum.photos/id/1005/300/300",
    date: "April 22, 2026"
  },
  {
    id: "test-3",
    name: "Seraphina Vance",
    role: "Sensory Sommelier",
    review: "Their volcanic mineral-dripped coffee has flavor profiles I've never tasted before—hints of ozone, wet stone, and caramelized pine needles. It pairs exquisitely with the lobster roll and the sound of waves.",
    rating: 5,
    image: "https://picsum.photos/id/1018/300/300",
    date: "April 05, 2026"
  }
];

export const STATISTICS: Statistic[] = [
  {
    label: "Oceanfront Glass Vista",
    value: 270,
    suffix: "°",
    description: "Unobstructed panorama over deep Atlantic and Pacific tide channels."
  },
  {
    label: "Coffee Extraction Craft",
    value: 24,
    suffix: " Hours",
    description: "The duration our volcanic drip captures premium essential coffee volatiles."
  },
  {
    label: "International Michelin stars",
    value: 3,
    suffix: " Stars",
    description: "Of culinary and architectural review from premium culinary circles."
  },
  {
    label: "Artisanal Single Origins",
    value: 12,
    suffix: "+",
    description: "Carefully sourced beans from small-holder rainforest micro-lots."
  }
];
