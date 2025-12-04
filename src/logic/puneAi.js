// src/logic/puneAi.js

// ---------------------------
// PLACE DATA
// ---------------------------
export const PLACES = [
  // -----------------------
  // HISTORICAL PLACES
  // -----------------------
  {
    name: "Shaniwar Wada",
    tags: ["history", "couple", "friends", "family", "tourist", "sunset"],
    why: "Iconic Peshwa fort, light shows, photography.",
    timeNeeded: "1–1.5 hours",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/HLvC3E2p6k2G8FQF7",
    foodNearby: "FC Road, Shaniwar Peth",
    entry: "₹25",
    image: "shaniwarwada"
  },
  {
    name: "Aga Khan Palace",
    tags: ["history", "family", "tourist", "couple"],
    why: "Gandhi museum, historic architecture & peaceful gardens.",
    timeNeeded: "1–1.5 hours",
    bestTime: "Morning",
    maps: "https://maps.app.goo.gl/uYQvz6TzGiUsVTNQ8",
    foodNearby: "Kalyani Nagar",
    entry: "₹20",
    image: "aagakhanpalace"
  },

  // TEMPLES
  {
    name: "Swaminarayan Temple",
    tags: ["temples", "family", "parents", "kids"],
    why: "Beautiful garden temple, peaceful environment.",
    timeNeeded: "1 hour",
    bestTime: "Morning/Evening",
    maps: "https://maps.app.goo.gl/njY3T1yTs5mn7crv5",
    entry: "Free",
    image: "swaminarayan"
  },
  {
    name: "Balaji Temple",
    tags: ["temples", "family", "parents", "tourist"],
    why: "Tirupati-style temple on a hill.",
    timeNeeded: "1–1.5 hours",
    bestTime: "Morning",
    maps: "https://maps.app.goo.gl/dEG5r7TknQJ9VsKe6",
    entry: "Free",
    image: "balajitemple"
  },

  // NATURE / GARDENS
  {
    name: "Pu La Deshpande Garden",
    tags: ["couple", "family", "relax", "nature", "kids"],
    why: "Japanese-style garden, beautiful ponds & bridges.",
    timeNeeded: "1 hour",
    bestTime: "Evening golden hour",
    maps: "https://maps.app.goo.gl/67d8c5h8bH6x5yJp7",
    foodNearby: "Sinhagad Road",
    entry: "Nominal",
    image: "puldeshpandegarden"
  },
  {
    name: "Osho Garden",
    tags: ["couple", "relax", "nature", "solo"],
    why: "Quiet garden with streams & greenery.",
    timeNeeded: "45–60 mins",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/7GxpD2aWQdBfD1hP7",
    entry: "Free",
    image: "oshogarden"
  },
  {
    name: "Saras Baug",
    tags: ["family", "temples", "kids", "relax"],
    why: "Historic garden with lake and Ganesh temple.",
    timeNeeded: "45 mins",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/tUCFY2B8JNpKytf29",
    entry: "Free",
    image: "sarsbaag"
  },

  // SUNRISE / SUNSET
  {
    name: "Parvati Hill",
    tags: ["sunset", "sunrise", "couple", "friends", "tourist"],
    why: "Panoramic Pune views, great for photography.",
    timeNeeded: "1 hour",
    bestTime: "Sunrise/Sunset",
    maps: "https://maps.app.goo.gl/jwqgLwq7mW9K5L4a7",
    entry: "Free",
    image: "parvathill"
  },
  {
    name: "Vetal Tekdi",
    tags: ["sunset", "trek", "nature"],
    why: "Great hill trail, windy sunset spot.",
    timeNeeded: "1–1.5 hours",
    bestTime: "Sunset",
    maps: "https://maps.app.goo.gl/y9m1Xh1yJ9kC3p7E8",
    entry: "Free",
    image: "vataltekdi"
  },
  {
    name: "Khadakwasla Dam",
    tags: ["sunset", "couple", "friends", "relax"],
    why: "Scenic sunset with lake views & corn stalls.",
    timeNeeded: "1–2 hours",
    bestTime: "Sunset",
    maps: "https://maps.app.goo.gl/2VnKz7VQF6jJk2i99",
    entry: "Free",
    image: "khadakwasla"
  },

  // TREKKING
  {
    name: "Sinhagad Fort",
    tags: ["trek", "friends", "tourist", "sunrise"],
    why: "Amazing trek with cold air & kanda bhaji.",
    timeNeeded: "2–3 hours",
    bestTime: "Morning",
    maps: "https://maps.app.goo.gl/S9U5LuVZPzXWuNs48",
    entry: "₹20",
    image: "sinhgad"
  },

  // LAKES
  {
    name: "Pawna Lake",
    tags: ["getaway", "couple", "friends", "sunset"],
    why: "Romantic lakeside vibe.",
    timeNeeded: "Half day",
    bestTime: "Sunset",
    maps: "https://maps.app.goo.gl/8u7y6t5r4e3w",
    image: "pawnalake"
  },
  {
    name: "Mulshi Lake",
    tags: ["getaway", "couple", "family"],
    why: "Scenic mountain lake, peaceful.",
    timeNeeded: "Half day",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/U7TG3WZQax",
    image: "mulshilake"
  },

  // SHOPPING & FOOD
  {
    name: "FC Road",
    tags: ["shopping", "food", "friends", "couple"],
    why: "Street food + shopping paradise.",
    timeNeeded: "1–2 hours",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/wWZaCsZC8",
    image: "fcroad"
  },
  {
    name: "Koregaon Park",
    tags: ["food", "cafe", "couple", "friends"],
    why: "Most premium café & nightlife area.",
    timeNeeded: "2–3 hours",
    bestTime: "Evening",
    maps: "https://maps.app.goo.gl/qaZ7B2q7yF8V",
    image: "koregaonpark"
  },

  // MUSEUM
  {
    name: "Kelkar Museum",
    tags: ["history", "family", "tourist"],
    why: "Maharashtra heritage museum.",
    timeNeeded: "1–1.5 hours",
    bestTime: "Afternoon",
    maps: "https://maps.app.goo.gl/hTrzS2eyeD",
    image: "kelkarmuseum"
  }
];




// ---------------------------
// RESPONSE LOGIC
// ---------------------------
export function getPuneResponse(message) {
  const text = message.toLowerCase();

  // 1) *** GREETING ***
  if (["hi", "hii", "hello", "hey"].some(w => text.includes(w))) {
    return `
Hi! 👋 Main aapki **Pune Travel Guide** hoon!  
Aap kiske saath ghoomne ja rahe ho?

🔹 Couple ❤️  
🔹 Friends 😎  
🔹 Family 👨‍👩‍👧‍👦  
🔹 Parents 👵👴  
🔹 Husband–Wife 💑  
🔹 Kids 👶  
🔹 Solo 🧳  
🔹 Tourist 🌍  

Aapka mood bhi batao: romantic / nature / food / temples / shopping / trek / sunrise / sunset / movies / hill station.
    `;
  }

  // 2) *** CATEGORIES ***
  const categories = {
    couple: ["couple", "husband", "wife", "girlfriend", "boyfriend"],
    friends: ["friend"],
    family: ["family", "famiky"],
    kids: ["kid", "child", "children"],
    parents: ["parent", "mom", "dad"],
    solo: ["solo"],
    tourist: ["tourist"],
    trek: ["trek"],
    shopping: ["shopping", "shop"],
    temples: ["temple"],
    food: ["food", "cafe", "eat"],
    sunrise: ["sunrise"],
    sunset: ["sunset"],
    hill: ["hill", "mountain"]
  };

  // detect category
  let selectedCategory = null;

  for (const key in categories) {
    if (categories[key].some(w => text.includes(w))) {
      selectedCategory = key;
      break;
    }
  }

  // no category yet → ask again
  if (!selectedCategory) {
    return `
Pune Guide ready! Batao:  
🔹 Couple / Friends / Family / Parents / Kids / Solo / Tourist  
🔹 Mood? romantic / food / temples / trek / shopping / sunrise / sunset / movies / hill  

Example: “Couple romantic 1-day plan with sunset.”
    `;
  }

  // filter matching places
  const results = PLACES.filter(p => p.tags.includes(selectedCategory));

  if (results.length === 0) {
    return "No places found for this category.";
  }

  // final UI-friendly response with IMAGES
  let final = `🌟 Best Places for **${selectedCategory.toUpperCase()}**\n`;

  results.forEach(p => {
    final += `
### ${p.name}
🔹 Why: ${p.why}  
🔹 Time needed: ${p.timeNeeded}  
🔹 Best time: ${p.bestTime}  
🔹 Maps: ${p.maps}  
🔹 Entry: ${p.entry || "Free"}  

image:${p.image}
----------------------------------------  
`;
  });

  return final;
}
