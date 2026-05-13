// Ingredient Geographic Origins
export const origins = {
  "rice": { lat: 10.8, lng: 78.6, region: "Cauvery Delta, TN", country: "India", locallySourced: true, monthlyFrequency: 217 },
  "milk": { lat: 12.9, lng: 79.1, region: "Vellore District", country: "India", locallySourced: true, monthlyFrequency: 298 },
  "wheat flour": { lat: 30.9, lng: 75.8, region: "Punjab", country: "India", locallySourced: false, monthlyFrequency: 71 },
  "coffee powder": { lat: 12.3, lng: 75.8, region: "Coorg, Karnataka", country: "India", locallySourced: false, monthlyFrequency: 62 },
  "chickpeas": { lat: 23.2, lng: 77.4, region: "Madhya Pradesh", country: "India", locallySourced: false, monthlyFrequency: 17 },
  "tamarind": { lat: 11.1, lng: 77.3, region: "Vellore/Krishnagiri", country: "India", locallySourced: true, monthlyFrequency: 269 },
  "tomato": { lat: 12.5, lng: 78.2, region: "Krishnagiri, TN", country: "India", locallySourced: true, monthlyFrequency: 128 },
  "toor dal": { lat: 17.4, lng: 78.5, region: "Andhra Pradesh", country: "India", locallySourced: false, monthlyFrequency: 141 },
  "coconut": { lat: 10.5, lng: 76.2, region: "Kerala", country: "India", locallySourced: false, monthlyFrequency: 80 },
  "tea leaves": { lat: 11.4, lng: 76.6, region: "Nilgiris, TN", country: "India", locallySourced: true, monthlyFrequency: 60 },
  "urad dal": { lat: 22.7, lng: 75.8, region: "Madhya Pradesh", country: "India", locallySourced: false, monthlyFrequency: 46 },
  "sugar": { lat: 26.8, lng: 80.9, region: "Uttar Pradesh", country: "India", locallySourced: false, monthlyFrequency: 55 },
  "paneer": { lat: 12.9, lng: 79.1, region: "Vellore District", country: "India", locallySourced: true, monthlyFrequency: 15 },
  "potato": { lat: 27.1, lng: 88.5, region: "West Bengal/UP", country: "India", locallySourced: false, monthlyFrequency: 34 },
  "cauliflower": { lat: 12.9, lng: 79.1, region: "Vellore District", country: "India", locallySourced: true, monthlyFrequency: 20 },
  "kidney beans": { lat: 32.1, lng: 77.2, region: "Himachal Pradesh", country: "India", locallySourced: false, monthlyFrequency: 12 },
  "black lentils": { lat: 25.4, lng: 81.8, region: "Uttar Pradesh", country: "India", locallySourced: false, monthlyFrequency: 8 },
  "onion": { lat: 20.0, lng: 73.8, region: "Nashik, Maharashtra", country: "India", locallySourced: false, monthlyFrequency: 200 },
  "besan": { lat: 26.9, lng: 75.8, region: "Rajasthan", country: "India", locallySourced: false, monthlyFrequency: 18 },
  "semolina": { lat: 17.4, lng: 78.5, region: "Andhra Pradesh", country: "India", locallySourced: false, monthlyFrequency: 22 }
};

export const VIT_LOCATION = { lat: 12.9692, lng: 79.1559 };

export const getLocalIngredients = () => {
  return Object.entries(origins).filter(([_, v]) => v.locallySourced).map(([k]) => k);
};

export const getNonLocalIngredients = () => {
  return Object.entries(origins).filter(([_, v]) => !v.locallySourced).map(([k]) => k);
};

export const getLocalSourcedPercentage = () => {
  const all = Object.values(origins);
  const local = all.filter(v => v.locallySourced);
  const localFreq = local.reduce((sum, v) => sum + v.monthlyFrequency, 0);
  const totalFreq = all.reduce((sum, v) => sum + v.monthlyFrequency, 0);
  return Math.round((localFreq / totalFreq) * 100);
};
