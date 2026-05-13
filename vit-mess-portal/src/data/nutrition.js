// Nutrition category per ingredient
export const nutrition = {
  "rice": { category: "Grains", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 },
  "wheat flour": { category: "Grains", calories: 340, protein: 13, carbs: 72, fat: 1.9, fiber: 2.7 },
  "semolina": { category: "Grains", calories: 360, protein: 13, carbs: 73, fat: 1, fiber: 3.9 },
  "urad dal": { category: "Legumes", calories: 341, protein: 25, carbs: 60, fat: 1.6, fiber: 18 },
  "toor dal": { category: "Legumes", calories: 343, protein: 22, carbs: 63, fat: 1.7, fiber: 15 },
  "moong dal": { category: "Legumes", calories: 347, protein: 24, carbs: 63, fat: 1.2, fiber: 16 },
  "chickpeas": { category: "Legumes", calories: 364, protein: 19, carbs: 61, fat: 6, fiber: 17 },
  "kidney beans": { category: "Legumes", calories: 337, protein: 24, carbs: 61, fat: 0.5, fiber: 25 },
  "black lentils": { category: "Legumes", calories: 341, protein: 25, carbs: 59, fat: 1.5, fiber: 11 },
  "milk": { category: "Dairy", calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0 },
  "curd": { category: "Dairy", calories: 59, protein: 3.5, carbs: 5, fat: 3, fiber: 0 },
  "paneer": { category: "Dairy", calories: 265, protein: 18, carbs: 3.4, fat: 21, fiber: 0 },
  "butter": { category: "Dairy", calories: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0 },
  "coffee powder": { category: "Beverages", calories: 2, protein: 0.3, carbs: 0, fat: 0, fiber: 0 },
  "tea leaves": { category: "Beverages", calories: 1, protein: 0.1, carbs: 0.1, fat: 0, fiber: 0 },
  "tomato": { category: "Vegetables", calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2 },
  "onion": { category: "Vegetables", calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7 },
  "potato": { category: "Vegetables", calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2 },
  "cauliflower": { category: "Vegetables", calories: 25, protein: 2, carbs: 5, fat: 0.3, fiber: 2 },
  "spinach": { category: "Vegetables", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 },
  "tamarind": { category: "Spices", calories: 239, protein: 2.8, carbs: 63, fat: 0.6, fiber: 5.1 },
  "sugar": { category: "Spices", calories: 400, protein: 0, carbs: 100, fat: 0, fiber: 0 },
  "coconut": { category: "Spices", calories: 354, protein: 3.3, carbs: 15, fat: 33, fiber: 9 },
  "besan": { category: "Legumes", calories: 387, protein: 22, carbs: 58, fat: 6, fiber: 6 },
  "semolina": { category: "Grains", calories: 360, protein: 13, carbs: 73, fat: 1, fiber: 3.9 },
};

export const getNutritionCategory = (ingredient) => {
  return nutrition[ingredient]?.category || "Others";
};

export const CATEGORIES = ["Grains", "Dairy", "Legumes", "Vegetables", "Beverages", "Spices", "Others"];

export const CATEGORY_COLORS = {
  "Grains": "#00E5A0",
  "Dairy": "#7C3AED",
  "Legumes": "#F5A623",
  "Vegetables": "#22D3EE",
  "Beverages": "#EC4899",
  "Spices": "#F97316",
  "Others": "#94A3B8"
};
