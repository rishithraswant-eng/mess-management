// Local Wholesale Traders Data - Vellore Region
export const traders = [
  {
    id: "1",
    name: "Aavin Milk Cooperative Vellore",
    type: "cooperative",
    address: "Aavin Dairy Complex, Gandhi Nagar, Vellore - 632006",
    lat: 12.916,
    lng: 79.132,
    supplies: ["milk", "curd", "butter", "paneer", "ghee"],
    contact: "+91-416-2221234",
    certifications: ["FSSAI", "Government-tied", "ISO 22000"],
    priceIndex: "low",
    reliabilityScore: 5,
    deliveryRadius: 50
  },
  {
    id: "2",
    name: "Vellore District Farmers Market Sathuvachari",
    type: "farmer-collective",
    address: "Sathuvachari Main Road, Vellore - 632009",
    lat: 12.924,
    lng: 79.145,
    supplies: ["tomato", "onion", "vegetables", "tamarind", "banana", "coconut"],
    contact: "+91-416-2289456",
    certifications: ["FSSAI", "Tamil Nadu Agri Dept"],
    priceIndex: "low",
    reliabilityScore: 4,
    deliveryRadius: 30
  },
  {
    id: "3",
    name: "Sri Murugan Wholesale Grains Katpadi",
    type: "wholesale",
    address: "Old Katpadi Road, Katpadi, Vellore - 632007",
    lat: 12.974,
    lng: 79.121,
    supplies: ["rice", "wheat flour", "toor dal", "urad dal", "semolina", "besan"],
    contact: "+91-416-2245678",
    certifications: ["FSSAI", "APEDA"],
    priceIndex: "medium",
    reliabilityScore: 4,
    deliveryRadius: 60
  },
  {
    id: "4",
    name: "Arcot Road Vegetable Hub",
    type: "wholesale",
    address: "Arcot Road, Near Bagayam, Vellore - 632002",
    lat: 12.906,
    lng: 79.118,
    supplies: ["cauliflower", "potato", "carrot", "beans", "okra", "spinach"],
    contact: "+91-416-2267890",
    certifications: ["FSSAI"],
    priceIndex: "low",
    reliabilityScore: 3,
    deliveryRadius: 25
  },
  {
    id: "5",
    name: "Nilgiris Tea Wholesale Depot",
    type: "wholesale",
    address: "Vellore Main Market, Gandhi Road, Vellore - 632001",
    lat: 12.912,
    lng: 79.139,
    supplies: ["tea leaves", "coffee powder", "sugar", "spices"],
    contact: "+91-416-2233456",
    certifications: ["FSSAI", "Tea Board India"],
    priceIndex: "medium",
    reliabilityScore: 5,
    deliveryRadius: 40
  },
  {
    id: "6",
    name: "SRM Agri Supplies Ranipet Road",
    type: "farmer-collective",
    address: "Ranipet Road, Gudiyatham, Vellore - 632604",
    lat: 12.898,
    lng: 79.109,
    supplies: ["tamarind", "coconut", "groundnut", "sesame", "rice"],
    contact: "+91-416-2298765",
    certifications: ["FSSAI", "Organic Certified"],
    priceIndex: "low",
    reliabilityScore: 4,
    deliveryRadius: 45
  }
];

export const VIT_COORDS = { lat: 12.9692, lng: 79.1559 };

// Haversine distance formula
export const haversineDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return (R * c).toFixed(1);
};
