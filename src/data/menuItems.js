const resolvePublicAsset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const MENU_ITEMS = [
  {
    id: "pizza-margherita",
    name: "Wood-Fired Margherita",
    category: "Pizza",
    price: 16.5,
    rating: "4.9",
    prepTime: "18-22 min",
    veg: true,
    tag: "Bestseller",
    image: resolvePublicAsset("images/pizza.jpg"),
    description:
      "San Marzano tomatoes, creamy fior di latte mozzarella, fresh sweet basil, and extra-virgin olive oil on blistered dough."
  },
  {
    id: "ember-smash-burger",
    name: "Double Ember Smash Burger",
    category: "Burgers",
    price: 14.95,
    rating: "4.8",
    prepTime: "15-20 min",
    veg: false,
    tag: "Chef's Pick",
    image: resolvePublicAsset("images/burger.jpg"),
    description:
      "Two crispy-edged seared patties, aged sharp cheddar, caramelized onions, crisp lettuce, and smoky house sauce on brioche."
  },
  {
    id: "tonkotsu-ramen",
    name: "Spicy Tonkotsu Ramen",
    category: "Bowls & Ramen",
    price: 17.25,
    rating: "4.9",
    prepTime: "20-25 min",
    veg: false,
    tag: "Rich Broth",
    image: resolvePublicAsset("images/ramen.jpg"),
    description:
      "18-hour creamy broth topped with charred chashu, soft-boiled jammy egg, roasted nori, scallions, and toasted sesame."
  },
  {
    id: "mediterranean-bowl",
    name: "Mediterranean Harvest Bowl",
    category: "Bowls & Ramen",
    price: 15.5,
    rating: "4.7",
    prepTime: "15-18 min",
    veg: false,
    tag: "Fresh & Light",
    image: resolvePublicAsset("images/bowl.jpg"),
    description:
      "Herb-grilled chicken, sliced avocado, tri-color quinoa, roasted sweet potato, cherry tomatoes, and lemon tahini drizzle."
  },
  {
    id: "crispy-birria-tacos",
    name: "Crispy Birria Tacos",
    category: "Tacos",
    price: 14.5,
    rating: "4.9",
    prepTime: "15-20 min",
    veg: false,
    tag: "Crowd Favorite",
    image: resolvePublicAsset("images/tacos.jpg"),
    description:
      "Three griddled corn tortillas stuffed with slow-braised beef, melted cheese, fresh cilantro, lime, and rich consomme dip."
  },
  {
    id: "chocolate-lava-cake",
    name: "Molten Dark Chocolate Cake",
    category: "Desserts",
    price: 9.75,
    rating: "5.0",
    prepTime: "12-15 min",
    veg: true,
    tag: "Sweet Finish",
    image: resolvePublicAsset("images/dessert.jpg"),
    description:
      "Warm 70% dark chocolate ganache center served alongside Madagascar vanilla bean gelato and fresh raspberries."
  }
];

export const CATEGORIES = [
  { id: "all", label: "All Dishes" },
  { id: "Pizza", label: "Pizza" },
  { id: "Burgers", label: "Burgers" },
  { id: "Bowls & Ramen", label: "Bowls & Ramen" },
  { id: "Tacos", label: "Tacos" },
  { id: "Desserts", label: "Desserts" },
  { id: "favorites", label: "Liked" }
];

export const STORAGE_KEY = "saffron_ember_cart_v1";
export const LIKES_STORAGE_KEY = "saffron_ember_likes_v1";

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

export function loadStorageObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStorageObject(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

const DISH_EMOJI = {
  "pizza-margherita": "🍕",
  "ember-smash-burger": "🍔",
  "tonkotsu-ramen": "🍜",
  "mediterranean-bowl": "🥗",
  "crispy-birria-tacos": "🌮",
  "chocolate-lava-cake": "🍫"
};

export function getDishFallbackImage(dishId, dishName) {
  const emoji = DISH_EMOJI[dishId] || "🍽️";
  const safeName = String(dishName || "Artisan Dish")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fff4ea"/>
        <stop offset="100%" stop-color="#f6dec9"/>
      </linearGradient>
    </defs>
    <rect width="800" height="560" fill="url(#bg)"/>
    <circle cx="400" cy="245" r="118" fill="#ffffff" opacity="0.72"/>
    <text x="400" y="275" font-size="110" text-anchor="middle">${emoji}</text>
    <text x="400" y="425" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#5c2d16" text-anchor="middle">${safeName}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
