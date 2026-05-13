// Ingredient Substitution Pairs - Local alternatives for non-local ingredients
export const substitutions = [
  {
    id: "1",
    original: "Chickpeas",
    originalCategory: "Legumes",
    localAlternative: "Green Gram (Moong)",
    locallyAvailable: true,
    nutritionalMatch: 87,
    costDifference: -12,
    alreadyInMenu: true,
    sourcingLocation: "Vellore Local Market",
    co2Saving: "0.4 kg per kg purchased",
    monthlyFrequency: 17,
    notes: "Green gram is widely grown in Tamil Nadu and Andhra Pradesh, available at Vellore wholesale market year-round. Slightly lower protein than chickpeas but higher fiber."
  },
  {
    id: "2",
    original: "Kidney Beans",
    originalCategory: "Legumes",
    localAlternative: "Cowpeas (Lobia)",
    locallyAvailable: true,
    nutritionalMatch: 82,
    costDifference: -18,
    alreadyInMenu: false,
    sourcingLocation: "Arcot Road Vegetable Hub",
    co2Saving: "0.6 kg per kg purchased",
    monthlyFrequency: 12,
    notes: "Cowpeas are locally grown in TN drylands. High protein, high fiber, and lower price than imported kidney beans."
  },
  {
    id: "3",
    original: "Soya Chunks",
    originalCategory: "Legumes",
    localAlternative: "Groundnut (Peanut Protein)",
    locallyAvailable: true,
    nutritionalMatch: 78,
    costDifference: -22,
    alreadyInMenu: false,
    sourcingLocation: "SRM Agri Supplies, Vellore",
    co2Saving: "0.5 kg per kg purchased",
    monthlyFrequency: 8,
    notes: "Groundnut is a major Vellore district crop. Lower complete protein than soya but rich in healthy fats and minerals."
  },
  {
    id: "4",
    original: "Wheat Flour",
    originalCategory: "Grains",
    localAlternative: "Ragi Flour (Finger Millet)",
    locallyAvailable: true,
    nutritionalMatch: 76,
    costDifference: 8,
    alreadyInMenu: false,
    sourcingLocation: "Krishnagiri, TN (80km)",
    co2Saving: "2.1 kg per kg purchased",
    monthlyFrequency: 71,
    notes: "Ragi is cultivated extensively in Krishnagiri and Dharmapuri districts. Higher calcium than wheat, excellent for bone health. Slight cost premium."
  },
  {
    id: "5",
    original: "Maida",
    originalCategory: "Grains",
    localAlternative: "Jowar Flour (Sorghum)",
    locallyAvailable: true,
    nutritionalMatch: 72,
    costDifference: -5,
    alreadyInMenu: false,
    sourcingLocation: "Vellore District Drought Zone Farms",
    co2Saving: "1.8 kg per kg purchased",
    monthlyFrequency: 14,
    notes: "Jowar/Sorghum grows in TN dry regions and is drought-resistant. Higher fiber than maida, suitable for rotis and flatbreads."
  },
  {
    id: "6",
    original: "Sugar",
    originalCategory: "Sweeteners",
    localAlternative: "Palm Jaggery",
    locallyAvailable: true,
    nutritionalMatch: 85,
    costDifference: -8,
    alreadyInMenu: false,
    sourcingLocation: "Villupuram/Cuddalore, TN (120km)",
    co2Saving: "0.8 kg per kg purchased",
    monthlyFrequency: 55,
    notes: "Palm jaggery from Villupuram district is unrefined and retains minerals. Lower glycemic index than refined sugar. Slight earthy flavor enhances traditional South Indian sweets."
  },
  {
    id: "7",
    original: "Besan",
    originalCategory: "Legumes",
    localAlternative: "Local AP Border Chickpea Flour",
    locallyAvailable: true,
    nutritionalMatch: 95,
    costDifference: -10,
    alreadyInMenu: false,
    sourcingLocation: "Sri Murugan Wholesale, Katpadi",
    co2Saving: "0.3 kg per kg purchased",
    monthlyFrequency: 18,
    notes: "Chickpea flour from AP/TN border markets is chemically identical to Rajasthan besan but with 60% lower transport distance."
  }
];

export const getSubstitutionsForIngredient = (ingredient) => {
  return substitutions.filter(s => 
    s.original.toLowerCase() === ingredient.toLowerCase()
  );
};
