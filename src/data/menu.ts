import { MenuItem, MenuSpread, TimelineEvent, GalleryImage } from "@/types/menu";

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: "truffle-burrata",
    name: "Truffle Burrata",
    description: "Creamy burrata with black truffle, heirloom tomatoes, aged balsamic",
    price: 24,
    category: "appetizers",
    image: "/images/truffle-burrata.webp",
    badges: ["signature"],
    isSignature: true,
  },
  {
    id: "wagyu-tartare",
    name: "Wagyu Beef Tartare",
    description: "Hand-cut wagyu, quail egg yolk, capers, house-made chips",
    price: 28,
    category: "appetizers",
    image: "/images/wagyu-beef-tartare.webp",
    badges: ["premium"],
    isPremium: true,
  },
  {
    id: "crispy-calamari",
    name: "Crispy Calamari",
    description: "Lightly battered, lemon aioli, pickled peppers",
    price: 18,
    category: "appetizers",
    image: "/images/crispy-calamari.webp",
  },
  {
    id: "soup-of-day",
    name: "Soup of the Day",
    description: "Chef's daily creation with artisan bread",
    price: 14,
    category: "appetizers",
    image: "/images/soup-of-the-day.webp",
  },

  // Sushi & Sashimi
  {
    id: "chefs-omakase",
    name: "Chef's Omakase",
    description: "12-piece chef's selection of the finest seasonal fish",
    price: 95,
    category: "sushi",
    image: "/images/chefs-omakase.webp",
    badges: ["signature", "premium"],
    isSignature: true,
    isPremium: true,
  },
  {
    id: "dragon-roll",
    name: "Dragon Roll",
    description: "Eel, avocado, cucumber, unagi sauce, sesame",
    price: 22,
    category: "sushi",
    image: "/images/dragon-roll.webp",
  },
  {
    id: "salmon-sashimi",
    name: "Salmon Sashimi",
    description: "Premium Atlantic salmon, 8 pieces, wasabi, pickled ginger",
    price: 26,
    category: "sushi",
    image: "/images/salmon-sashimi.webp",
  },
  {
    id: "spicy-tuna-roll",
    name: "Spicy Tuna Roll",
    description: "Fresh tuna, spicy mayo, cucumber, scallions",
    price: 18,
    category: "sushi",
    image: "/images/spicy-tuna-roll.webp",
    badges: ["spicy"],
  },
  {
    id: "rainbow-roll",
    name: "Rainbow Roll",
    description: "California roll topped with assorted sashimi",
    price: 24,
    category: "sushi",
    image: "/images/rainbow-roll.webp",
    badges: ["signature"],
    isSignature: true,
  },

  // Prime Steaks
  {
    id: "prime-ribeye",
    name: "Prime Ribeye",
    description: "16oz USDA Prime, herb butter, roasted garlic",
    price: 68,
    category: "steaks",
    image: "/images/prime-ribeye.webp",
    badges: ["signature", "premium"],
    isSignature: true,
    isPremium: true,
  },
  {
    id: "filet-mignon",
    name: "Filet Mignon",
    description: "8oz center-cut, peppercorn crust, red wine reduction",
    price: 58,
    category: "steaks",
    image: "/images/filet-mignon.webp",
    badges: ["premium"],
    isPremium: true,
  },
  {
    id: "ny-strip",
    name: "NY Strip",
    description: "14oz bone-in, chimichurri, truffle fries",
    price: 52,
    category: "steaks",
    image: "/images/ny-strip.webp",
  },
  {
    id: "tomahawk-ribeye",
    name: "Tomahawk Ribeye",
    description: "32oz bone-in, aged 45 days, for sharing",
    price: 145,
    category: "steaks",
    image: "/images/tomahawk-ribeye.webp",
    badges: ["premium"],
    isPremium: true,
  },

  // Burgers & Grills
  {
    id: "classic-oak",
    name: "The Classic Oak",
    description: "Angus beef, aged cheddar, lettuce, tomato, house sauce",
    price: 22,
    category: "burgers",
    image: "/images/classic-oak-burger.webp",
    badges: ["signature"],
    isSignature: true,
  },
  {
    id: "wagyu-smash",
    name: "Wagyu Smash Burger",
    description: "Double wagyu patties, American cheese, caramelized onions",
    price: 32,
    category: "burgers",
    image: "/images/wagyu-smash-burger.webp",
    badges: ["premium"],
    isPremium: true,
  },
  {
    id: "truffle-mushroom-burger",
    name: "Truffle Mushroom Burger",
    description: "Angus beef, sautéed mushrooms, truffle aioli, gruyère",
    price: 26,
    category: "burgers",
    image: "/images/truffle-mushroom-burger.webp",
  },
  {
    id: "bbq-bacon-burger",
    name: "BBQ Bacon Burger",
    description: "Angus beef, smoked bacon, crispy onions, BBQ sauce",
    price: 24,
    category: "burgers",
    image: "/images/bbq-bacon-burger.webp",
  },

  // Craft Beverages
  {
    id: "local-ipa",
    name: "Local IPA",
    description: "Adelaide Hills Brewery, citrus notes, 6.2% ABV",
    price: 12,
    category: "beverages",
    image: "/images/local-ipa.webp",
  },
  {
    id: "belgian-wheat",
    name: "Belgian Wheat",
    description: "Hoegaarden style, orange peel, coriander, 4.9% ABV",
    price: 11,
    category: "beverages",
    image: "/images/belgian-wheat.webp",
  },
  {
    id: "stout",
    name: "Barrel-Aged Stout",
    description: "Rich chocolate, coffee notes, oak barrel finish, 8.5% ABV",
    price: 14,
    category: "beverages",
    image: "/images/barrel-aged-stout.webp",
    badges: ["signature"],
    isSignature: true,
  },
  {
    id: "pilsner",
    name: "Czech Pilsner",
    description: "Crisp, refreshing, Saaz hops, 4.5% ABV",
    price: 10,
    category: "beverages",
    image: "/images/czech-pilsner.webp",
  },
  {
    id: "house-cabernet",
    name: "House Cabernet",
    description: "Barossa Valley, blackcurrant, oak, velvety finish",
    price: 16,
    category: "beverages",
    image: "/images/house-cabernet.webp",
    badges: ["signature"],
    isSignature: true,
  },
];

export const menuSpreads: MenuSpread[] = [
  {
    category: "appetizers",
    title: "Appetizers",
    subtitle: "Begin your journey",
    coverImage: "/images/appetizers-category.webp",
    items: menuItems.filter((item) => item.category === "appetizers"),
  },
  {
    category: "sushi",
    title: "Sushi & Sashimi",
    subtitle: "Fresh from the ocean",
    coverImage: "/images/chefs-omakase.webp",
    items: menuItems.filter((item) => item.category === "sushi"),
  },
  {
    category: "steaks",
    title: "Prime Steaks",
    subtitle: "Perfectly aged, expertly prepared",
    coverImage: "/images/prime-ribeye.webp",
    items: menuItems.filter((item) => item.category === "steaks"),
  },
  {
    category: "burgers",
    title: "Burgers & Grills",
    subtitle: "Handcrafted favorites",
    coverImage: "/images/classic-oak-burger.webp",
    items: menuItems.filter((item) => item.category === "burgers"),
  },
  {
    category: "beverages",
    title: "Craft Beverages",
    subtitle: "Curated selections",
    coverImage: "/images/craft-beverages-category.webp",
    items: menuItems.filter((item) => item.category === "beverages"),
  },
];

export const featuredItems = menuItems.filter(
  (item) => item.isSignature || item.isPremium
).slice(0, 6);

export const timelineEvents: TimelineEvent[] = [
  {
    year: 2018,
    title: "Opens Doors",
    description: "Pepito Morales opens The Oak & Barrel in Adelaide's historic district.",
  },
  {
    year: 2019,
    title: "Best New Restaurant",
    description: "Awarded 'Best New Restaurant' by Adelaide Food & Wine Magazine.",
  },
  {
    year: 2020,
    title: "Garden Expansion",
    description: "Launched our beautiful outdoor dining garden with 40 additional seats.",
  },
  {
    year: 2022,
    title: "Omakase Experience",
    description: "Introduced our exclusive Chef's Omakase tasting menu.",
  },
  {
    year: 2024,
    title: "100,000 Guests",
    description: "Celebrated serving our 100,000th guest with the community.",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "interior-1",
    src: "/images/dining-room.webp",
    alt: "Restaurant main dining room with ambient lighting",
    category: "interior",
  },
  {
    id: "bar-1",
    src: "/images/oak-barrel-bar.webp",
    alt: "Oak barrel bar with craft spirits",
    category: "bar",
  },
  {
    id: "interior-2",
    src: "/images/corner-seating.webp",
    alt: "Intimate corner seating area",
    category: "interior",
  },
  {
    id: "kitchen-1",
    src: "/images/open-kitchen.webp",
    alt: "Chef preparing dishes in open kitchen",
    category: "kitchen",
  },
  {
    id: "food-1",
    src: "/images/prime-ribeye.webp",
    alt: "Prime ribeye steak presentation",
    category: "food",
  },
  {
    id: "interior-3",
    src: "/images/private-dining.webp",
    alt: "Private dining room setup",
    category: "interior",
  },
];

export const upcomingEvents = [
  {
    id: "live-music-fridays",
    title: "Live Music Fridays",
    description: "Join us every Friday for live jazz and acoustic performances by local artists.",
    time: "7:00 PM - 10:00 PM",
    recurring: "Every Friday",
    image: "/images/live-music.webp",
  },
  {
    id: "sunday-sessions",
    title: "Sunday Afternoon Sessions",
    description: "Relaxed acoustic music paired with our special brunch menu.",
    time: "2:00 PM - 5:00 PM",
    recurring: "Every Sunday",
    image: "/images/sunday-sessions.webp",
  },
];
