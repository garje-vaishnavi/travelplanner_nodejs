// ============================================================
// COMPREHENSIVE INDIAN DESTINATIONS DATABASE
// Real verified data — cities, attractions, hotels, food, costs
// All prices in INR (₹)
// ============================================================

const indianDestinations = [
  // ─────────────── HILL STATIONS ───────────────
  {
    id: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "North India",
    category: "hill-station",
    tagline: "Snow-kissed paradise in the Himalayas",
    description: "Nestled in the Kullu Valley along the Beas River, Manali is a high-altitude Himalayan resort town known for adventure sports, ancient temples, and stunning mountain vistas.",
    image: "/destinations/manali.jpg",
    bestTime: "October to June",
    idealDuration: "4-5 days",
    altitude: "2,050 m",
    nearestAirport: "Bhuntar Airport (50 km)",
    nearestRailway: "Joginder Nagar (135 km)",
    attractions: [
      { name: "Solang Valley", type: "Adventure", entryFee: 0, timeNeeded: "3-4 hours", description: "Famous for paragliding, skiing, zorbing and cable car rides with stunning snow views." },
      { name: "Rohtang Pass", type: "Scenic", entryFee: 550, timeNeeded: "Full day", description: "High mountain pass at 3,978m offering breathtaking views of glaciated peaks and snow." },
      { name: "Hadimba Temple", type: "Temple", entryFee: 0, timeNeeded: "1 hour", description: "Ancient cave temple built in 1553, dedicated to Hidimbi Devi, surrounded by cedar forest." },
      { name: "Old Manali", type: "Culture", entryFee: 0, timeNeeded: "2-3 hours", description: "Bohemian village with cafes, bakeries, handicraft shops and a laid-back vibe." },
      { name: "Jogini Waterfall", type: "Nature", entryFee: 0, timeNeeded: "3 hours", description: "A scenic trek from Vashisht village leads to this beautiful 160-foot waterfall." },
      { name: "Vashisht Hot Springs", type: "Nature", entryFee: 0, timeNeeded: "1-2 hours", description: "Natural hot water springs with an ancient temple, perfect for relaxation." },
      { name: "Manu Temple", type: "Temple", entryFee: 0, timeNeeded: "1 hour", description: "Dedicated to sage Manu, believed to be the only temple of its kind in India." },
      { name: "Mall Road Manali", type: "Shopping", entryFee: 0, timeNeeded: "2 hours", description: "Main shopping street with Tibetan handicrafts, woolens, and local souvenirs." }
    ],
    hotels: {
      budget: { range: "₹800 - ₹2,000/night", examples: ["Hotel Manali Inn", "Snow Crest Inn", "Hotel Woodland"] },
      midRange: { range: "₹2,500 - ₹5,000/night", examples: ["Johnson Hotel", "Manali Heights", "The Orchard Greens"] },
      luxury: { range: "₹7,000 - ₹20,000/night", examples: ["Span Resort & Spa", "The Himalayan", "Solang Valley Resort"] }
    },
    food: [
      { name: "Siddu", type: "Local", cost: "₹50-100", description: "Steamed wheat bread stuffed with poppy seeds or walnuts" },
      { name: "Trout Fish", type: "Local", cost: "₹300-500", description: "Fresh river trout cooked in local spices" },
      { name: "Thukpa", type: "Tibetan", cost: "₹100-200", description: "Hot noodle soup, perfect for cold weather" },
      { name: "Momos", type: "Tibetan", cost: "₹80-150", description: "Steamed dumplings with various fillings" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Bus from Delhi ₹800-1200", stay: "₹800-2000", food: "₹400-600", activities: "₹200-500" },
      midRange: { perDay: 4000, transport: "Volvo from Delhi ₹1200-1800", stay: "₹2500-5000", food: "₹600-1200", activities: "₹500-1500" },
      luxury: { perDay: 12000, transport: "Flight to Bhuntar ₹4000-8000", stay: "₹7000-20000", food: "₹1500-3000", activities: "₹1500-4000" }
    },
    travelTips: [
      "Carry warm clothes even in summer — temperatures drop at night",
      "Book Rohtang Pass permit online in advance (limited daily quota)",
      "Best to avoid during monsoon (July-August) due to landslides",
      "Carry cash — many places don't accept cards",
      "Altitude sickness is possible — stay hydrated"
    ],
    coordinates: { lat: 32.2396, lng: 77.1887 }
  },

  {
    id: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    region: "North India",
    category: "hill-station",
    tagline: "The Queen of Hill Stations",
    description: "Former summer capital of British India, Shimla is a picturesque hill station known for its colonial architecture, Mall Road, and the iconic toy train ride.",
    image: "/destinations/shimla.jpg",
    bestTime: "March to June, December to February",
    idealDuration: "3-4 days",
    altitude: "2,276 m",
    nearestAirport: "Jubbarhatti Airport (23 km)",
    nearestRailway: "Shimla (Kalka-Shimla Toy Train)",
    attractions: [
      { name: "The Ridge", type: "Scenic", entryFee: 0, timeNeeded: "1-2 hours", description: "Large open space in the heart of Shimla with panoramic mountain views." },
      { name: "Mall Road", type: "Shopping", entryFee: 0, timeNeeded: "2-3 hours", description: "The main street with shops, cafes, restaurants and colonial buildings." },
      { name: "Jakhoo Temple", type: "Temple", entryFee: 0, timeNeeded: "2 hours", description: "Ancient temple with 108-foot Hanuman statue atop Shimla's highest peak." },
      { name: "Christ Church", type: "Heritage", entryFee: 0, timeNeeded: "30 min", description: "Second oldest church in North India, built in neo-Gothic style in 1857." },
      { name: "Kufri", type: "Adventure", entryFee: 200, timeNeeded: "3-4 hours", description: "Small hill station near Shimla with skiing, horse riding and nature walks." },
      { name: "Kalka-Shimla Toy Train", type: "Experience", entryFee: 30, timeNeeded: "5-6 hours", description: "UNESCO World Heritage railway covering 96 km through 102 tunnels." },
      { name: "Indian Institute of Advanced Study", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "Former Viceregal Lodge with stunning architecture and gardens." },
      { name: "Annandale", type: "Nature", entryFee: 0, timeNeeded: "1 hour", description: "Flat ground surrounded by tall Deodar trees, used for army events." }
    ],
    hotels: {
      budget: { range: "₹700 - ₹1,800/night", examples: ["Hotel Dreamland", "Hotel Combermere", "YMCA Shimla"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["Hotel Willow Banks", "Clarkes Hotel", "Snow Valley Resorts"] },
      luxury: { range: "₹8,000 - ₹25,000/night", examples: ["Wildflower Hall", "The Oberoi Cecil", "Radisson Hotel Shimla"] }
    },
    food: [
      { name: "Tudkiya Bhath", type: "Local", cost: "₹80-150", description: "Himachali rice dish with lentils and spices" },
      { name: "Siddu", type: "Local", cost: "₹50-100", description: "Steamed wheat bread with poppy seed filling" },
      { name: "Chana Madra", type: "Local", cost: "₹100-200", description: "Chickpeas cooked in yogurt gravy with local spices" },
      { name: "Coffee at Indian Coffee House", type: "Cafe", cost: "₹30-80", description: "Iconic cafe on Mall Road, operating since 1957" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Toy Train from Kalka ₹30-800", stay: "₹700-1800", food: "₹300-500", activities: "₹100-300" },
      midRange: { perDay: 3500, transport: "Volvo from Delhi ₹800-1500", stay: "₹2000-5000", food: "₹500-1000", activities: "₹500-1000" },
      luxury: { perDay: 15000, transport: "Flight ₹3500-7000", stay: "₹8000-25000", food: "₹1500-3000", activities: "₹1000-3000" }
    },
    travelTips: [
      "Mall Road is vehicle-free — enjoy walking",
      "Book toy train tickets well in advance",
      "Carry layers — weather changes quickly",
      "Weekends are very crowded — visit on weekdays",
      "Try the local apple products — juice, jam, cider"
    ],
    coordinates: { lat: 31.1048, lng: 77.1734 }
  },

  {
    id: "darjeeling",
    name: "Darjeeling",
    state: "West Bengal",
    region: "East India",
    category: "hill-station",
    tagline: "Land of the Thunderbolt",
    description: "Perched at 6,700 feet, Darjeeling offers breathtaking views of Kanchenjunga, world-famous tea gardens, and the iconic Darjeeling Himalayan Railway.",
    image: "/destinations/darjeeling.jpg",
    bestTime: "March to May, October to November",
    idealDuration: "3-4 days",
    altitude: "2,042 m",
    nearestAirport: "Bagdogra Airport (67 km)",
    nearestRailway: "New Jalpaiguri (74 km)",
    attractions: [
      { name: "Tiger Hill Sunrise", type: "Scenic", entryFee: 30, timeNeeded: "3 hours", description: "Witness spectacular sunrise over Kanchenjunga — leave at 4 AM." },
      { name: "Darjeeling Himalayan Railway", type: "Heritage", entryFee: 100, timeNeeded: "2 hours", description: "UNESCO World Heritage toy train, running since 1881." },
      { name: "Happy Valley Tea Estate", type: "Culture", entryFee: 100, timeNeeded: "1-2 hours", description: "One of the oldest tea gardens offering tours and tastings." },
      { name: "Batasia Loop", type: "Scenic", entryFee: 15, timeNeeded: "30 min", description: "Railway loop with war memorial and Kanchenjunga views." },
      { name: "Peace Pagoda", type: "Spiritual", entryFee: 0, timeNeeded: "1 hour", description: "Japanese Buddhist temple with panoramic views of the valley." },
      { name: "Padmaja Naidu Himalayan Zoological Park", type: "Nature", entryFee: 60, timeNeeded: "2 hours", description: "High-altitude zoo with snow leopards and red pandas." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,500/night", examples: ["Hotel Pineridge", "Dekeling Hotel", "Andy's Guesthouse"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["Summit Hermon Hotel", "Cedar Inn", "Central Heritage Resort"] },
      luxury: { range: "₹8,000 - ₹30,000/night", examples: ["Mayfair Darjeeling", "Glenburn Tea Estate", "The Elgin Darjeeling"] }
    },
    food: [
      { name: "Darjeeling Tea", type: "Beverage", cost: "₹30-100", description: "World-famous first flush and second flush teas" },
      { name: "Thukpa", type: "Tibetan", cost: "₹80-150", description: "Hot noodle soup — a Darjeeling staple" },
      { name: "Momos", type: "Tibetan", cost: "₹60-120", description: "Steamed or fried dumplings with spicy sauce" },
      { name: "Churpi", type: "Local", cost: "₹20-50", description: "Hard cheese made from yak milk" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Train to NJP ₹400-1500", stay: "₹600-1500", food: "₹300-500", activities: "₹100-300" },
      midRange: { perDay: 3500, transport: "Flight to Bagdogra ₹3000-6000", stay: "₹2000-5000", food: "₹500-1000", activities: "₹500-1000" },
      luxury: { perDay: 15000, transport: "Flight ₹3000-6000", stay: "₹8000-30000", food: "₹1500-3000", activities: "₹1000-3000" }
    },
    travelTips: [
      "Wake up at 4 AM for Tiger Hill sunrise — it's worth it",
      "Buy authentic Darjeeling tea directly from estates",
      "Carry rain gear — weather is unpredictable",
      "Shared jeeps are the most common local transport",
      "Try the Darjeeling-Rangeet Valley cable car ride"
    ],
    coordinates: { lat: 27.0360, lng: 88.2627 }
  },

  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    region: "South India",
    category: "hill-station",
    tagline: "Queen of the Nilgiris",
    description: "Officially Udhagamandalam, Ooty is a charming hill station with tea plantations, colonial architecture, and the Nilgiri Mountain Railway.",
    image: "/destinations/ooty.jpg",
    bestTime: "October to June",
    idealDuration: "3-4 days",
    altitude: "2,240 m",
    nearestAirport: "Coimbatore Airport (88 km)",
    nearestRailway: "Ooty (Nilgiri Mountain Railway from Mettupalayam)",
    attractions: [
      { name: "Ooty Botanical Gardens", type: "Nature", entryFee: 50, timeNeeded: "2 hours", description: "Sprawling 55-acre garden with 650+ plant species established in 1848." },
      { name: "Ooty Lake", type: "Nature", entryFee: 30, timeNeeded: "1-2 hours", description: "Artificial lake with boating facilities surrounded by eucalyptus trees." },
      { name: "Nilgiri Mountain Railway", type: "Heritage", entryFee: 30, timeNeeded: "5 hours", description: "UNESCO Heritage steam train from Mettupalayam through 16 tunnels." },
      { name: "Doddabetta Peak", type: "Scenic", entryFee: 30, timeNeeded: "1-2 hours", description: "Highest peak in Nilgiris at 2,637m with telescope house." },
      { name: "Tea Factory Visit", type: "Culture", entryFee: 20, timeNeeded: "1 hour", description: "Watch tea processing and buy fresh Nilgiri tea." },
      { name: "Pykara Lake & Falls", type: "Nature", entryFee: 15, timeNeeded: "2 hours", description: "Scenic waterfall and lake 20 km from Ooty town." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,500/night", examples: ["Hotel Lakeview", "Hotel Welbeck Residency", "YWCA Anandagiri"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["Sterling Ooty Elk Hill", "Club Mahindra", "Gem Park Ooty"] },
      luxury: { range: "₹8,000 - ₹22,000/night", examples: ["Savoy Hotel (ITC)", "Taj Savoy", "Sterling Ooty Fern Hill"] }
    },
    food: [
      { name: "Nilgiri Tea", type: "Beverage", cost: "₹20-60", description: "Fresh Nilgiri tea from local estates" },
      { name: "Homemade Chocolates", type: "Local", cost: "₹100-300", description: "Ooty is famous for handmade chocolates" },
      { name: "Varkey", type: "Local", cost: "₹30-80", description: "Flaky butter biscuit, a popular Ooty snack" },
      { name: "Mushroom Soup", type: "Local", cost: "₹80-150", description: "Made with locally grown mushrooms" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Bus from Bangalore ₹500-900", stay: "₹600-1500", food: "₹300-500", activities: "₹100-300" },
      midRange: { perDay: 3500, transport: "Train + bus ₹800-1500", stay: "₹2000-5000", food: "₹500-1000", activities: "₹500-1000" },
      luxury: { perDay: 12000, transport: "Flight to Coimbatore ₹3000-6000", stay: "₹8000-22000", food: "₹1200-2500", activities: "₹800-2000" }
    },
    travelTips: [
      "Nilgiri toy train tickets sell out fast — book early",
      "Buy Ooty chocolates from local shops, not branded stores",
      "Avoid peak summer weekends — extremely crowded",
      "Carry woolens — mornings and evenings are chilly",
      "Visit Rose Garden during blooming season (May-June)"
    ],
    coordinates: { lat: 11.4102, lng: 76.6950 }
  },

  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    region: "South India",
    category: "hill-station",
    tagline: "God's Own Hill Station",
    description: "Munnar sits at the confluence of three mountain streams in Kerala's Western Ghats, surrounded by endless tea gardens, misty peaks and exotic wildlife.",
    image: "/destinations/munnar.jpg",
    bestTime: "September to May",
    idealDuration: "3-4 days",
    altitude: "1,532 m",
    nearestAirport: "Cochin International Airport (110 km)",
    nearestRailway: "Aluva Railway Station (110 km)",
    attractions: [
      { name: "Eravikulam National Park", type: "Wildlife", entryFee: 125, timeNeeded: "3-4 hours", description: "Home to the endangered Nilgiri Tahr, with stunning rolling grasslands." },
      { name: "Tea Museum (KDHP)", type: "Culture", entryFee: 75, timeNeeded: "1-2 hours", description: "Learn the history of Munnar tea with processing demos and tasting." },
      { name: "Top Station", type: "Scenic", entryFee: 0, timeNeeded: "2-3 hours", description: "Highest point on the Munnar-Kodaikanal road with panoramic valley views." },
      { name: "Mattupetty Dam", type: "Nature", entryFee: 25, timeNeeded: "1-2 hours", description: "Scenic dam with boating and views of rolling tea estates." },
      { name: "Attukal Waterfalls", type: "Nature", entryFee: 0, timeNeeded: "1 hour", description: "Cascading waterfall surrounded by lush forest between Munnar and Pallivasal." },
      { name: "Echo Point", type: "Scenic", entryFee: 0, timeNeeded: "1 hour", description: "Natural echo phenomenon at this scenic viewpoint over a tranquil lake." }
    ],
    hotels: {
      budget: { range: "₹700 - ₹1,800/night", examples: ["Green View Hotel", "SN Annexe", "JJ Cottage"] },
      midRange: { range: "₹2,500 - ₹6,000/night", examples: ["Tea County Hotel", "Westwood Riverside Garden", "Misty Mountain Resort"] },
      luxury: { range: "₹8,000 - ₹25,000/night", examples: ["Windermere Estate", "Spice Tree Munnar", "Chandy's Windy Woods"] }
    },
    food: [
      { name: "Kerala Sadya", type: "Local", cost: "₹150-300", description: "Traditional vegetarian feast served on banana leaf" },
      { name: "Appam with Stew", type: "Local", cost: "₹80-150", description: "Lacy rice pancakes with coconut milk vegetable stew" },
      { name: "Fresh Tea & Pakoras", type: "Local", cost: "₹40-80", description: "Fresh Munnar tea with crispy fritters at tea stalls" },
      { name: "Puttu & Kadala Curry", type: "Local", cost: "₹60-120", description: "Steamed rice cake with black chickpea curry" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Bus from Kochi ₹200-400", stay: "₹700-1800", food: "₹300-500", activities: "₹200-500" },
      midRange: { perDay: 4000, transport: "Taxi from Kochi ₹2500-3500", stay: "₹2500-6000", food: "₹600-1200", activities: "₹500-1500" },
      luxury: { perDay: 15000, transport: "Flight to Kochi + Taxi ₹5000-8000", stay: "₹8000-25000", food: "₹1500-3000", activities: "₹1000-3000" }
    },
    travelTips: [
      "Hire a jeep for sightseeing — public transport is limited",
      "Visit Eravikulam early morning for Nilgiri Tahr sightings",
      "Carry warm clothes — temperature drops below 10°C at night",
      "Buy Munnar tea directly from estates for best prices",
      "Neelakurinji flowers bloom once in 12 years (next: 2030)"
    ],
    coordinates: { lat: 10.0889, lng: 77.0595 }
  },

  // ─────────────── BEACHES ───────────────
  {
    id: "goa",
    name: "Goa",
    state: "Goa",
    region: "West India",
    category: "beach",
    tagline: "Sun, Sand & Susegad",
    description: "India's smallest state packs the biggest punch with golden beaches, Portuguese heritage, vibrant nightlife, and a uniquely relaxed culture.",
    image: "/destinations/goa.jpg",
    bestTime: "November to February",
    idealDuration: "4-6 days",
    altitude: "Sea level",
    nearestAirport: "Dabolim Airport / Manohar International Airport",
    nearestRailway: "Madgaon / Thivim",
    attractions: [
      { name: "Baga Beach", type: "Beach", entryFee: 0, timeNeeded: "3-4 hours", description: "Buzzing beach with water sports, shacks, and vibrant nightlife." },
      { name: "Calangute Beach", type: "Beach", entryFee: 0, timeNeeded: "2-3 hours", description: "Queen of Beaches — the largest and most popular beach in North Goa." },
      { name: "Dudhsagar Waterfalls", type: "Nature", entryFee: 400, timeNeeded: "Full day", description: "Majestic 310-meter four-tiered waterfall on the Goa-Karnataka border." },
      { name: "Basilica of Bom Jesus", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "UNESCO World Heritage Site housing remains of St. Francis Xavier." },
      { name: "Fort Aguada", type: "Heritage", entryFee: 0, timeNeeded: "1-2 hours", description: "17th-century Portuguese fort with lighthouse overlooking the Arabian Sea." },
      { name: "Palolem Beach", type: "Beach", entryFee: 0, timeNeeded: "3-4 hours", description: "Crescent-shaped beach in South Goa known for calm waters and dolphin trips." },
      { name: "Anjuna Flea Market", type: "Shopping", entryFee: 0, timeNeeded: "2-3 hours", description: "Wednesday market with hippie culture, handicrafts, and live music." },
      { name: "Old Goa Churches", type: "Heritage", entryFee: 0, timeNeeded: "2-3 hours", description: "Se Cathedral, Church of St. Francis of Assisi — Portuguese colonial architecture." }
    ],
    hotels: {
      budget: { range: "₹500 - ₹2,000/night", examples: ["Zostel Goa", "GoStops Goa", "Baga Beach Resort"] },
      midRange: { range: "₹2,500 - ₹6,000/night", examples: ["Acron Waterfront Resort", "Country Inn & Suites", "Resort Rio"] },
      luxury: { range: "₹8,000 - ₹35,000/night", examples: ["Taj Holiday Village", "W Goa", "Grand Hyatt Goa"] }
    },
    food: [
      { name: "Fish Curry Rice", type: "Local", cost: "₹150-300", description: "Goan staple — fresh fish in coconut curry with rice" },
      { name: "Pork Vindaloo", type: "Local", cost: "₹200-400", description: "Spicy Portuguese-influenced pork dish" },
      { name: "Bebinca", type: "Dessert", cost: "₹80-150", description: "Traditional Goan layered coconut pudding" },
      { name: "Feni", type: "Beverage", cost: "₹100-300", description: "Local cashew or coconut spirit — Goa's signature drink" },
      { name: "Prawn Balchão", type: "Local", cost: "₹200-400", description: "Tangy spicy prawn pickle preparation" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Train ₹400-1500", stay: "₹500-2000", food: "₹400-700", activities: "₹200-500" },
      midRange: { perDay: 4500, transport: "Flight ₹2500-5000", stay: "₹2500-6000", food: "₹700-1500", activities: "₹500-1500" },
      luxury: { perDay: 18000, transport: "Flight ₹2500-5000", stay: "₹8000-35000", food: "₹2000-4000", activities: "₹1500-5000" }
    },
    travelTips: [
      "Rent a scooter (₹300-500/day) — best way to explore",
      "North Goa for parties, South Goa for peace",
      "Avoid monsoon (June-Sept) unless you want empty beaches",
      "Negotiate prices at flea markets",
      "Always try beach shack food — fresher and cheaper than restaurants"
    ],
    coordinates: { lat: 15.2993, lng: 74.1240 }
  },

  {
    id: "gokarna",
    name: "Gokarna",
    state: "Karnataka",
    region: "South India",
    category: "beach",
    tagline: "Where temples meet untouched beaches",
    description: "A sacred town on Karnataka's coast, Gokarna offers pristine beaches, ancient temples, and a more laid-back alternative to Goa.",
    image: "/destinations/gokarna.jpg",
    bestTime: "October to March",
    idealDuration: "2-3 days",
    altitude: "Sea level",
    nearestAirport: "Dabolim Airport, Goa (140 km)",
    nearestRailway: "Gokarna Road (12 km)",
    attractions: [
      { name: "Om Beach", type: "Beach", entryFee: 0, timeNeeded: "3-4 hours", description: "Shaped like the Om symbol, popular for surfing and kayaking." },
      { name: "Kudle Beach", type: "Beach", entryFee: 0, timeNeeded: "2-3 hours", description: "Secluded crescent beach perfect for camping and sunsets." },
      { name: "Half Moon Beach", type: "Beach", entryFee: 0, timeNeeded: "2 hours", description: "Accessible only by trek or boat — pristine and uncrowded." },
      { name: "Mahabaleshwar Temple", type: "Temple", entryFee: 0, timeNeeded: "1 hour", description: "Ancient Shiva temple — one of the seven Mukti Sthalas." },
      { name: "Beach Trek", type: "Adventure", entryFee: 0, timeNeeded: "4-5 hours", description: "Scenic cliff trek connecting all five beaches of Gokarna." },
      { name: "Paradise Beach", type: "Beach", entryFee: 0, timeNeeded: "2 hours", description: "Most secluded beach accessible by boat from Om Beach." }
    ],
    hotels: {
      budget: { range: "₹400 - ₹1,200/night", examples: ["Zostel Gokarna", "Namaste Cafe Cottages", "Shanti Guest House"] },
      midRange: { range: "₹1,500 - ₹4,000/night", examples: ["SwaSwara Resort", "Hotel Gokarna International", "Arthigamya Resort"] },
      luxury: { range: "₹6,000 - ₹15,000/night", examples: ["SwaSwara CGH Earth", "Kahani Paradise", "Zostel Homes Gokarna"] }
    },
    food: [
      { name: "Fresh Seafood Thali", type: "Local", cost: "₹150-300", description: "Freshly caught fish with rice and local preparations" },
      { name: "Namaste Cafe Breakfast", type: "Cafe", cost: "₹150-300", description: "Famous cafe on Om Beach with pancakes and shakes" },
      { name: "Coconut Water", type: "Local", cost: "₹30-50", description: "Fresh coconuts on every beach" }
    ],
    budgetEstimate: {
      budget: { perDay: 1000, transport: "Bus from Bangalore ₹500-800", stay: "₹400-1200", food: "₹300-500", activities: "₹100-200" },
      midRange: { perDay: 3000, transport: "Train ₹600-1500", stay: "₹1500-4000", food: "₹500-800", activities: "₹300-800" },
      luxury: { perDay: 10000, transport: "Flight to Goa + Taxi ₹4000-7000", stay: "₹6000-15000", food: "₹1000-2000", activities: "₹500-1500" }
    },
    travelTips: [
      "Do the beach trek early morning to avoid heat",
      "Carry cash — limited ATMs in the area",
      "Book beach huts in advance during peak season",
      "Watch for tides when trekking between beaches",
      "Gokarna is much quieter and cheaper than Goa"
    ],
    coordinates: { lat: 14.5479, lng: 74.3188 }
  },

  {
    id: "pondicherry",
    name: "Pondicherry",
    state: "Puducherry",
    region: "South India",
    category: "beach",
    tagline: "A little bit of France in India",
    description: "This former French colony blends colonial charm with Tamil culture — pastel-colored streets, seaside promenades, and spiritual retreats.",
    image: "/destinations/pondicherry.jpg",
    bestTime: "October to March",
    idealDuration: "3-4 days",
    altitude: "Sea level",
    nearestAirport: "Chennai Airport (135 km)",
    nearestRailway: "Pondicherry Railway Station",
    attractions: [
      { name: "Promenade Beach", type: "Beach", entryFee: 0, timeNeeded: "1-2 hours", description: "1.5 km rock beach along the Bay of Bengal with French War Memorial." },
      { name: "Auroville", type: "Spiritual", entryFee: 0, timeNeeded: "3-4 hours", description: "Universal township with the iconic golden Matrimandir sphere." },
      { name: "French Quarter (White Town)", type: "Heritage", entryFee: 0, timeNeeded: "2-3 hours", description: "Pastel-colored colonial buildings, cafes, and boutiques." },
      { name: "Sri Aurobindo Ashram", type: "Spiritual", entryFee: 0, timeNeeded: "1-2 hours", description: "Famous spiritual community founded in 1926." },
      { name: "Paradise Beach", type: "Beach", entryFee: 0, timeNeeded: "3 hours", description: "Accessible by boat from Chunnambar Boat House." },
      { name: "Serenity Beach", type: "Beach", entryFee: 0, timeNeeded: "2 hours", description: "Popular surfing beach north of the town." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,500/night", examples: ["Zostel Pondicherry", "New Guest House", "Soorya Guest House"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["Hotel De L'Orient", "La Villa", "Palais de Mahé"] },
      luxury: { range: "₹7,000 - ₹20,000/night", examples: ["The Promenade", "Le Pondy", "Windflower Prakruthi"] }
    },
    food: [
      { name: "French Croissants & Coffee", type: "Cafe", cost: "₹100-250", description: "Authentic French bakes at Baker Street and Cafe des Arts" },
      { name: "Chettinad Chicken", type: "Local", cost: "₹200-350", description: "Spicy South Indian chicken preparation" },
      { name: "Crepes", type: "French", cost: "₹150-300", description: "Sweet and savory crepes at French cafes" },
      { name: "Filter Coffee", type: "Local", cost: "₹20-50", description: "Strong South Indian filter coffee" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Bus from Chennai ₹200-500", stay: "₹600-1500", food: "₹300-600", activities: "₹100-300" },
      midRange: { perDay: 3500, transport: "Taxi from Chennai ₹2500-3500", stay: "₹2000-5000", food: "₹600-1200", activities: "₹500-1000" },
      luxury: { perDay: 12000, transport: "Flight to Chennai + Taxi ₹4000-7000", stay: "₹7000-20000", food: "₹1500-3000", activities: "₹800-2000" }
    },
    travelTips: [
      "Rent a bicycle to explore the French Quarter",
      "Visit Auroville on weekdays for fewer crowds",
      "Sunrise at Promenade Beach is magical",
      "Try both French and Tamil cuisine",
      "Carry sunscreen — it gets very humid"
    ],
    coordinates: { lat: 11.9416, lng: 79.8083 }
  },

  {
    id: "andaman",
    name: "Andaman & Nicobar",
    state: "Andaman & Nicobar Islands",
    region: "Islands",
    category: "beach",
    tagline: "Emerald islands in a sapphire sea",
    description: "A tropical paradise with crystal-clear waters, pristine beaches, coral reefs, and lush rainforests — India's best-kept island secret.",
    image: "/destinations/andaman.jpg",
    bestTime: "November to May",
    idealDuration: "5-7 days",
    altitude: "Sea level",
    nearestAirport: "Veer Savarkar International Airport, Port Blair",
    nearestRailway: "None (accessible by flight/ship only)",
    attractions: [
      { name: "Radhanagar Beach", type: "Beach", entryFee: 0, timeNeeded: "3-4 hours", description: "Rated Asia's best beach — white sand, turquoise water at Havelock." },
      { name: "Cellular Jail", type: "Heritage", entryFee: 30, timeNeeded: "2-3 hours", description: "Historic colonial prison with sound and light show." },
      { name: "Scuba Diving at Havelock", type: "Adventure", entryFee: 3500, timeNeeded: "3-4 hours", description: "World-class diving with coral reefs and tropical fish." },
      { name: "Elephant Beach", type: "Beach", entryFee: 0, timeNeeded: "3 hours", description: "Snorkeling paradise with vibrant coral reef." },
      { name: "Neil Island", type: "Nature", entryFee: 0, timeNeeded: "Full day", description: "Tiny island with Natural Bridge rock formation and secluded beaches." },
      { name: "Baratang Limestone Caves", type: "Nature", entryFee: 50, timeNeeded: "Full day", description: "Boat ride through mangroves to ancient limestone formations." }
    ],
    hotels: {
      budget: { range: "₹800 - ₹2,000/night", examples: ["TSG Blue Resort", "Sinclairs Bayview", "J Hotel"] },
      midRange: { range: "₹3,000 - ₹7,000/night", examples: ["SeaShell Havelock", "Munjoh Ocean Resort", "Symphony Palms"] },
      luxury: { range: "₹10,000 - ₹40,000/night", examples: ["Taj Exotica Resort", "Barefoot at Havelock", "Munjoh Ocean Resort"] }
    },
    food: [
      { name: "Grilled Lobster", type: "Seafood", cost: "₹500-1000", description: "Freshly caught lobster grilled to perfection" },
      { name: "Fish Curry", type: "Local", cost: "₹150-300", description: "Local-style fish curry with coconut" },
      { name: "Coconut Prawn Curry", type: "Local", cost: "₹200-400", description: "Prawns in rich coconut gravy" }
    ],
    budgetEstimate: {
      budget: { perDay: 2500, transport: "Flight ₹5000-12000", stay: "₹800-2000", food: "₹500-800", activities: "₹500-1500" },
      midRange: { perDay: 6000, transport: "Flight ₹5000-12000", stay: "₹3000-7000", food: "₹800-1500", activities: "₹1500-3500" },
      luxury: { perDay: 25000, transport: "Flight ₹5000-12000", stay: "₹10000-40000", food: "₹2000-4000", activities: "₹3000-8000" }
    },
    travelTips: [
      "Book inter-island ferries in advance (Makruzz/Green Ocean)",
      "Carry cash — ATMs are limited outside Port Blair",
      "Permits needed for some islands — check before traveling",
      "Best diving visibility: February to April",
      "Pack reef-safe sunscreen to protect coral"
    ],
    coordinates: { lat: 11.7401, lng: 92.6586 }
  },

  // ─────────────── HERITAGE & CULTURE ───────────────
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "North India",
    category: "heritage",
    tagline: "The Pink City of Royal Grandeur",
    description: "A vibrant city blending majestic forts, ornate palaces, colorful bazaars, and rich Rajput heritage — the jewel of Rajasthan.",
    image: "/destinations/jaipur.jpg",
    bestTime: "October to March",
    idealDuration: "3-4 days",
    altitude: "431 m",
    nearestAirport: "Jaipur International Airport",
    nearestRailway: "Jaipur Junction",
    attractions: [
      { name: "Amber Fort", type: "Heritage", entryFee: 500, timeNeeded: "2-3 hours", description: "Majestic hilltop fort with Sheesh Mahal (Mirror Palace) and elephant rides." },
      { name: "Hawa Mahal", type: "Heritage", entryFee: 200, timeNeeded: "1 hour", description: "Palace of Winds — iconic 953-window facade built in 1799." },
      { name: "City Palace", type: "Heritage", entryFee: 500, timeNeeded: "2 hours", description: "Sprawling palace complex still partially occupied by the royal family." },
      { name: "Jantar Mantar", type: "Heritage", entryFee: 200, timeNeeded: "1 hour", description: "UNESCO-listed astronomical observation site with giant instruments." },
      { name: "Nahargarh Fort", type: "Heritage", entryFee: 200, timeNeeded: "2 hours", description: "Fort on Aravalli hills with panoramic sunset views of the city." },
      { name: "Albert Hall Museum", type: "Museum", entryFee: 150, timeNeeded: "1-2 hours", description: "Indo-Saracenic architecture housing art, jewelry, and an Egyptian mummy." },
      { name: "Jal Mahal", type: "Scenic", entryFee: 0, timeNeeded: "30 min", description: "Stunning water palace in the middle of Man Sagar Lake." },
      { name: "Bapu Bazaar", type: "Shopping", entryFee: 0, timeNeeded: "2-3 hours", description: "Vibrant market for textiles, jewelry, Rajasthani crafts." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,800/night", examples: ["Zostel Jaipur", "Moustache Hostel", "Hotel Arya Niwas"] },
      midRange: { range: "₹2,500 - ₹6,000/night", examples: ["Umaid Bhawan Heritage", "Hotel Narain Niwas", "Shahpura House"] },
      luxury: { range: "₹10,000 - ₹50,000/night", examples: ["Rambagh Palace", "Jai Mahal Palace", "The Oberoi Rajvilas"] }
    },
    food: [
      { name: "Dal Baati Churma", type: "Local", cost: "₹150-300", description: "Rajasthan's signature dish — baked wheat balls with lentils and sweet crumble" },
      { name: "Laal Maas", type: "Local", cost: "₹250-400", description: "Fiery red mutton curry with Mathania chillies" },
      { name: "Pyaaz Kachori", type: "Street", cost: "₹20-50", description: "Crispy onion-filled pastry — try at Rawat Mishthan Bhandar" },
      { name: "Lassi at Lassiwala", type: "Beverage", cost: "₹30-60", description: "Famous thick lassi shop on MI Road, running since 1944" },
      { name: "Ghewar", type: "Dessert", cost: "₹50-150", description: "Disc-shaped sweet soaked in sugar syrup — Rajasthani festive treat" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Train from Delhi ₹300-800", stay: "₹600-1800", food: "₹300-600", activities: "₹300-600" },
      midRange: { perDay: 4500, transport: "Flight ₹2000-4000", stay: "₹2500-6000", food: "₹600-1200", activities: "₹800-1500" },
      luxury: { perDay: 25000, transport: "Flight ₹2000-4000", stay: "₹10000-50000", food: "₹2000-4000", activities: "₹1500-5000" }
    },
    travelTips: [
      "Visit Amber Fort early morning to avoid crowds",
      "Nahargarh Fort at sunset is a must",
      "Auto-rickshaws — always negotiate or use meter",
      "Buy composite tickets for multiple monuments",
      "Jaipur by Night tour is worth it"
    ],
    coordinates: { lat: 26.9124, lng: 75.7873 }
  },

  {
    id: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "North India",
    category: "heritage",
    tagline: "Venice of the East",
    description: "Built around shimmering lakes and crowned with ornate palaces, Udaipur is India's most romantic city with breathtaking beauty at every turn.",
    image: "/destinations/udaipur.jpg",
    bestTime: "September to March",
    idealDuration: "3-4 days",
    altitude: "598 m",
    nearestAirport: "Maharana Pratap Airport",
    nearestRailway: "Udaipur City Railway Station",
    attractions: [
      { name: "City Palace", type: "Heritage", entryFee: 300, timeNeeded: "2-3 hours", description: "Massive palace complex overlooking Lake Pichola with stunning architecture." },
      { name: "Lake Pichola", type: "Scenic", entryFee: 400, timeNeeded: "1-2 hours", description: "Iconic lake with boat rides and views of Jag Mandir and Lake Palace." },
      { name: "Jag Mandir", type: "Heritage", entryFee: 500, timeNeeded: "1-2 hours", description: "Island palace on Lake Pichola accessible by boat." },
      { name: "Saheliyon Ki Bari", type: "Heritage", entryFee: 10, timeNeeded: "1 hour", description: "Garden of Maidens — ornamental garden with fountains and lotus pools." },
      { name: "Jagdish Temple", type: "Temple", entryFee: 0, timeNeeded: "30 min", description: "Large Indo-Aryan temple dedicated to Lord Vishnu, built in 1651." },
      { name: "Monsoon Palace (Sajjangarh)", type: "Heritage", entryFee: 80, timeNeeded: "1-2 hours", description: "Hilltop palace with panoramic views — spectacular at sunset." }
    ],
    hotels: {
      budget: { range: "₹500 - ₹1,500/night", examples: ["Zostel Udaipur", "Bunkyard Hostel", "Nukkad Guest House"] },
      midRange: { range: "₹2,500 - ₹7,000/night", examples: ["Amet Haveli", "Hotel Udaigarh", "Chunda Palace"] },
      luxury: { range: "₹15,000 - ₹80,000/night", examples: ["Taj Lake Palace", "The Oberoi Udaivilas", "The Leela Palace"] }
    },
    food: [
      { name: "Dal Baati Churma", type: "Local", cost: "₹150-300", description: "Rajasthani staple — perfect at Ambrai or Upré" },
      { name: "Gatte Ki Sabzi", type: "Local", cost: "₹100-200", description: "Gram flour dumplings in spiced yogurt curry" },
      { name: "Mawa Kachori", type: "Sweet", cost: "₹30-60", description: "Sweet fried pastry filled with mawa (khoya)" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Train from Delhi ₹400-1200", stay: "₹500-1500", food: "₹300-600", activities: "₹300-500" },
      midRange: { perDay: 5000, transport: "Flight ₹2500-5000", stay: "₹2500-7000", food: "₹600-1200", activities: "₹800-1500" },
      luxury: { perDay: 40000, transport: "Flight ₹2500-5000", stay: "₹15000-80000", food: "₹2000-5000", activities: "₹2000-5000" }
    },
    travelTips: [
      "Lake Pichola boat ride at sunset is a must",
      "Ambrai restaurant — best view dining in Udaipur",
      "Visit Monsoon Palace for panoramic sunset views",
      "Auto-rickshaws are the best way to get around",
      "City Palace is huge — plan at least 2-3 hours"
    ],
    coordinates: { lat: 24.5854, lng: 73.7125 }
  },

  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "North India",
    category: "heritage",
    tagline: "The Eternal City of Light",
    description: "One of the oldest continuously inhabited cities in the world, Varanasi is the spiritual heart of India with its sacred ghats along the Ganges.",
    image: "/destinations/varanasi.jpg",
    bestTime: "October to March",
    idealDuration: "3-4 days",
    altitude: "80 m",
    nearestAirport: "Lal Bahadur Shastri Airport",
    nearestRailway: "Varanasi Junction",
    attractions: [
      { name: "Dashashwamedh Ghat", type: "Spiritual", entryFee: 0, timeNeeded: "2 hours", description: "Most famous ghat — evening Ganga Aarti ceremony is mesmerizing." },
      { name: "Kashi Vishwanath Temple", type: "Temple", entryFee: 0, timeNeeded: "1-2 hours", description: "One of 12 Jyotirlingas, newly renovated as Kashi Vishwanath Corridor." },
      { name: "Boat Ride on Ganges", type: "Experience", entryFee: 200, timeNeeded: "1-2 hours", description: "Sunrise boat ride past 84+ ghats — a deeply spiritual experience." },
      { name: "Sarnath", type: "Heritage", entryFee: 25, timeNeeded: "2-3 hours", description: "Where Buddha gave his first sermon — ancient stupas and museum." },
      { name: "Assi Ghat", type: "Spiritual", entryFee: 0, timeNeeded: "1-2 hours", description: "Southernmost ghat popular with travelers, musicians, and artists." },
      { name: "Ramnagar Fort", type: "Heritage", entryFee: 15, timeNeeded: "1-2 hours", description: "18th-century fort-palace with museum of royal artifacts." }
    ],
    hotels: {
      budget: { range: "₹400 - ₹1,200/night", examples: ["Zostel Varanasi", "Moustache Hostel", "Ganpati Guest House"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["BrijRama Palace", "Hotel Surya", "Stops Hostel Varanasi"] },
      luxury: { range: "₹8,000 - ₹25,000/night", examples: ["Taj Ganges", "Ramada Plaza", "BrijRama Palace"] }
    },
    food: [
      { name: "Banarasi Paan", type: "Local", cost: "₹20-100", description: "Famous betel leaf preparation — a Varanasi ritual" },
      { name: "Kachori Sabzi", type: "Street", cost: "₹30-60", description: "Crispy kachori with spicy potato curry" },
      { name: "Malaiyo", type: "Seasonal", cost: "₹30-50", description: "Frothy winter dessert made from chilled milk foam" },
      { name: "Thandai", type: "Beverage", cost: "₹40-80", description: "Spiced cold milk drink — a Varanasi specialty" },
      { name: "Tamatar Chaat", type: "Street", cost: "₹30-50", description: "Tangy tomato-based chaat unique to Varanasi" }
    ],
    budgetEstimate: {
      budget: { perDay: 1000, transport: "Train from Delhi ₹300-800", stay: "₹400-1200", food: "₹200-400", activities: "₹100-300" },
      midRange: { perDay: 3500, transport: "Flight ₹2000-4000", stay: "₹2000-5000", food: "₹500-1000", activities: "₹500-1000" },
      luxury: { perDay: 12000, transport: "Flight ₹2000-4000", stay: "₹8000-25000", food: "₹1500-3000", activities: "₹1000-3000" }
    },
    travelTips: [
      "Sunrise boat ride is a MUST — book through hotel",
      "Evening Ganga Aarti at Dashashwamedh is unmissable",
      "Wear modest clothing for temple visits",
      "Walking is the best way to explore the ghats",
      "Hire a local guide for deeper cultural insights",
      "Avoid touts near temples — they overcharge"
    ],
    coordinates: { lat: 25.3176, lng: 83.0064 }
  },

  {
    id: "hampi",
    name: "Hampi",
    state: "Karnataka",
    region: "South India",
    category: "heritage",
    tagline: "Ruins of a glorious empire",
    description: "A UNESCO World Heritage Site, Hampi is the ruined capital of the Vijayanagara Empire — surreal boulder-strewn landscape dotted with ancient temples.",
    image: "/destinations/hampi.jpg",
    bestTime: "October to February",
    idealDuration: "2-3 days",
    altitude: "467 m",
    nearestAirport: "Hubli Airport (143 km)",
    nearestRailway: "Hospet Junction (13 km)",
    attractions: [
      { name: "Virupaksha Temple", type: "Temple", entryFee: 0, timeNeeded: "1-2 hours", description: "Still-functioning 7th-century temple — the heart of Hampi." },
      { name: "Vittala Temple Complex", type: "Heritage", entryFee: 500, timeNeeded: "2-3 hours", description: "Famous for Stone Chariot and musical pillars." },
      { name: "Matanga Hill Sunrise", type: "Scenic", entryFee: 0, timeNeeded: "2 hours", description: "Short trek for the most spectacular sunrise view of Hampi." },
      { name: "Elephant Stables", type: "Heritage", entryFee: 0, timeNeeded: "30 min", description: "Symmetrical domed chambers that once housed royal elephants." },
      { name: "Hippie Island (Virupapur Gaddi)", type: "Culture", entryFee: 0, timeNeeded: "Half day", description: "Laid-back area across the river with cafes and paddy fields." },
      { name: "Queen's Bath", type: "Heritage", entryFee: 0, timeNeeded: "30 min", description: "Royal bathing complex with ornate Indo-Islamic architecture." }
    ],
    hotels: {
      budget: { range: "₹300 - ₹1,000/night", examples: ["Goan Corner", "Archana Guest House", "Mowgli Guest House"] },
      midRange: { range: "₹1,500 - ₹4,000/night", examples: ["Heritage Resort Hampi", "Hotel Malligi", "Evolve Back Hampi"] },
      luxury: { range: "₹8,000 - ₹20,000/night", examples: ["Evolve Back Kamalapura", "Hyatt Place Hampi"] }
    },
    food: [
      { name: "Mango Lassi at Mango Tree", type: "Cafe", cost: "₹50-100", description: "Iconic restaurant under a giant mango tree by the river" },
      { name: "South Indian Thali", type: "Local", cost: "₹80-150", description: "Rice, sambar, rasam, and vegetables on banana leaf" },
      { name: "Banana Pancakes", type: "Cafe", cost: "₹60-120", description: "Popular breakfast at Hippie Island cafes" }
    ],
    budgetEstimate: {
      budget: { perDay: 800, transport: "Train to Hospet ₹300-800", stay: "₹300-1000", food: "₹200-400", activities: "₹100-300" },
      midRange: { perDay: 3000, transport: "Flight to Hubli ₹2500-5000", stay: "₹1500-4000", food: "₹400-800", activities: "₹500-1000" },
      luxury: { perDay: 12000, transport: "Flight + Taxi ₹3500-6000", stay: "₹8000-20000", food: "₹1000-2000", activities: "₹500-1500" }
    },
    travelTips: [
      "Rent a bicycle or moped to explore the ruins",
      "Matanga Hill sunrise is the highlight — start climbing at 5:30 AM",
      "Carry water and sunscreen — it gets very hot",
      "Photography is restricted in some temple areas",
      "Stay on Hippie Island for the most authentic experience"
    ],
    coordinates: { lat: 15.3350, lng: 76.4600 }
  },

  {
    id: "khajuraho",
    name: "Khajuraho",
    state: "Madhya Pradesh",
    region: "Central India",
    category: "heritage",
    tagline: "Poetry carved in stone",
    description: "A UNESCO World Heritage Site famous for its stunning group of Hindu and Jain temples known for their intricate erotic sculptures and architectural grandeur.",
    image: "/destinations/khajuraho.jpg",
    bestTime: "October to March",
    idealDuration: "2-3 days",
    altitude: "283 m",
    nearestAirport: "Khajuraho Airport",
    nearestRailway: "Khajuraho Railway Station",
    attractions: [
      { name: "Western Group of Temples", type: "Heritage", entryFee: 600, timeNeeded: "2-3 hours", description: "Best-preserved group featuring Kandariya Mahadeva Temple." },
      { name: "Eastern Group of Temples", type: "Heritage", entryFee: 0, timeNeeded: "1-2 hours", description: "Jain temples with exquisite carvings and peaceful ambiance." },
      { name: "Sound & Light Show", type: "Experience", entryFee: 250, timeNeeded: "1 hour", description: "Evening show narrating the history of Chandela dynasty." },
      { name: "Panna National Park", type: "Wildlife", entryFee: 500, timeNeeded: "Half day", description: "Tiger reserve 25 km away with safari and Ken River." },
      { name: "Raneh Falls", type: "Nature", entryFee: 25, timeNeeded: "2 hours", description: "Stunning canyon with crystalline granite formations." }
    ],
    hotels: {
      budget: { range: "₹500 - ₹1,500/night", examples: ["Hotel Zen", "Hotel Harmony", "Zostel Khajuraho"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["Radisson Jass", "Hotel Chandela", "Ramada Khajuraho"] },
      luxury: { range: "₹7,000 - ₹18,000/night", examples: ["The Lalit Temple View", "Taj Chandela"] }
    },
    food: [
      { name: "Poha Jalebi", type: "Local", cost: "₹30-60", description: "Typical MP breakfast — flattened rice with sweet jalebi" },
      { name: "Bhutte Ka Kees", type: "Local", cost: "₹60-100", description: "Grated corn cooked with spices and cream" },
      { name: "Dal Bafla", type: "Local", cost: "₹80-150", description: "Madhya Pradesh's version of Dal Baati" }
    ],
    budgetEstimate: {
      budget: { perDay: 1000, transport: "Train ₹300-800", stay: "₹500-1500", food: "₹200-400", activities: "₹200-500" },
      midRange: { perDay: 3500, transport: "Flight ₹3000-6000", stay: "₹2000-5000", food: "₹500-1000", activities: "₹500-1500" },
      luxury: { perDay: 10000, transport: "Flight ₹3000-6000", stay: "₹7000-18000", food: "₹1000-2000", activities: "₹1000-3000" }
    },
    travelTips: [
      "Visit temples at sunrise for best photography light",
      "Hire a local guide — the sculpture symbolism needs explanation",
      "Combine with Orchha (175 km) for a heritage circuit",
      "February hosts the Khajuraho Dance Festival"
    ],
    coordinates: { lat: 24.8318, lng: 79.9199 }
  },

  // ─────────────── METRO CITIES ───────────────
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    region: "West India",
    category: "metro",
    tagline: "The City of Dreams",
    description: "India's financial capital and entertainment hub — a city of contrasts where colonial grandeur meets Bollywood glamour, street food meets fine dining.",
    image: "/destinations/mumbai.jpg",
    bestTime: "November to February",
    idealDuration: "3-5 days",
    altitude: "14 m",
    nearestAirport: "Chhatrapati Shivaji Maharaj International Airport",
    nearestRailway: "Mumbai Central / CST",
    attractions: [
      { name: "Gateway of India", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "Iconic arch monument overlooking the Arabian Sea, built in 1924." },
      { name: "Marine Drive", type: "Scenic", entryFee: 0, timeNeeded: "1-2 hours", description: "3.6 km arc-shaped seafront promenade — the Queen's Necklace at night." },
      { name: "Elephanta Caves", type: "Heritage", entryFee: 40, timeNeeded: "3-4 hours", description: "UNESCO World Heritage rock-cut cave temples on Elephanta Island." },
      { name: "Chhatrapati Shivaji Terminus", type: "Heritage", entryFee: 0, timeNeeded: "30 min", description: "UNESCO-listed Victorian Gothic railway station — architectural marvel." },
      { name: "Juhu Beach", type: "Beach", entryFee: 0, timeNeeded: "1-2 hours", description: "Famous beach for street food, sunsets, and Bollywood celebrity spotting." },
      { name: "Dharavi", type: "Culture", entryFee: 800, timeNeeded: "2 hours", description: "Guided walking tour of Asia's largest slum — a hub of enterprise." },
      { name: "Colaba Causeway", type: "Shopping", entryFee: 0, timeNeeded: "2-3 hours", description: "Buzzing market for antiques, fashion, books, and street food." },
      { name: "Siddhivinayak Temple", type: "Temple", entryFee: 0, timeNeeded: "1 hour", description: "One of Mumbai's most visited temples, dedicated to Lord Ganesh." }
    ],
    hotels: {
      budget: { range: "₹1,000 - ₹2,500/night", examples: ["Zostel Mumbai", "Hotel Residency", "Hotel City Palace"] },
      midRange: { range: "₹3,000 - ₹8,000/night", examples: ["Trident Nariman Point", "ITC Maratha", "Fariyas Hotel"] },
      luxury: { range: "₹15,000 - ₹60,000/night", examples: ["Taj Mahal Palace", "The Oberoi Mumbai", "Four Seasons"] }
    },
    food: [
      { name: "Vada Pav", type: "Street", cost: "₹15-40", description: "Mumbai's iconic potato fritter in a bun — the 'Indian burger'" },
      { name: "Pav Bhaji", type: "Street", cost: "₹60-120", description: "Spiced vegetable mash with buttered bread — try at Juhu Beach" },
      { name: "Bombay Sandwich", type: "Street", cost: "₹30-60", description: "Layered veggie sandwich with green chutney" },
      { name: "Seafood at Trishna", type: "Restaurant", cost: "₹500-1500", description: "Famous for butter garlic crab" },
      { name: "Misal Pav", type: "Local", cost: "₹50-100", description: "Spicy sprouted moth bean curry with bread" }
    ],
    budgetEstimate: {
      budget: { perDay: 2000, transport: "Train ₹400-1500", stay: "₹1000-2500", food: "₹400-700", activities: "₹200-500" },
      midRange: { perDay: 6000, transport: "Flight ₹2000-5000", stay: "₹3000-8000", food: "₹800-1500", activities: "₹500-1500" },
      luxury: { perDay: 30000, transport: "Flight ₹2000-5000", stay: "₹15000-60000", food: "₹3000-6000", activities: "₹2000-5000" }
    },
    travelTips: [
      "Use local trains for fastest travel — avoid peak hours (8-10 AM, 6-8 PM)",
      "Marine Drive sunset is free and magical",
      "Street food is best near Juhu, Chowpatty, and Mohammed Ali Road",
      "Uber/Ola are reliable — kaali-peeli taxis are iconic",
      "Carry an umbrella from June to September"
    ],
    coordinates: { lat: 19.0760, lng: 72.8777 }
  },

  {
    id: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    region: "North India",
    category: "metro",
    tagline: "Where history meets modernity",
    description: "India's capital city is a fascinating blend of ancient monuments, Mughal architecture, bustling markets, and modern infrastructure spanning centuries of history.",
    image: "/destinations/delhi.jpg",
    bestTime: "October to March",
    idealDuration: "3-5 days",
    altitude: "216 m",
    nearestAirport: "Indira Gandhi International Airport",
    nearestRailway: "New Delhi / Old Delhi Railway Station",
    attractions: [
      { name: "Red Fort", type: "Heritage", entryFee: 500, timeNeeded: "2-3 hours", description: "UNESCO World Heritage Mughal fort — India's symbol of independence." },
      { name: "Qutub Minar", type: "Heritage", entryFee: 500, timeNeeded: "1-2 hours", description: "73-meter tall UNESCO-listed victory tower, built in 1193." },
      { name: "India Gate", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "42-meter war memorial on Rajpath — beautiful when illuminated at night." },
      { name: "Humayun's Tomb", type: "Heritage", entryFee: 500, timeNeeded: "1-2 hours", description: "Mughal garden tomb that inspired the Taj Mahal — UNESCO site." },
      { name: "Chandni Chowk", type: "Shopping", entryFee: 0, timeNeeded: "3-4 hours", description: "Old Delhi's bustling market — street food paradise since 1650." },
      { name: "Lotus Temple", type: "Spiritual", entryFee: 0, timeNeeded: "1 hour", description: "Stunning Bahá'í House of Worship shaped like a lotus flower." },
      { name: "Akshardham Temple", type: "Temple", entryFee: 0, timeNeeded: "3-4 hours", description: "Grand modern Hindu temple with exhibitions and musical fountain show." },
      { name: "Hauz Khas Village", type: "Culture", entryFee: 0, timeNeeded: "2-3 hours", description: "Trendy urban village with cafes, boutiques, and medieval ruins." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹2,000/night", examples: ["Zostel Delhi", "Moustache Hostel", "Hotel Palace Heights"] },
      midRange: { range: "₹3,000 - ₹8,000/night", examples: ["The Claridges", "ITC Maurya", "The Park New Delhi"] },
      luxury: { range: "₹12,000 - ₹50,000/night", examples: ["The Imperial", "Taj Palace", "The Leela Palace"] }
    },
    food: [
      { name: "Paranthe Wali Gali", type: "Street", cost: "₹50-150", description: "Famous lane in Chandni Chowk serving 30+ varieties of paranthas" },
      { name: "Butter Chicken at Moti Mahal", type: "Restaurant", cost: "₹300-500", description: "Birthplace of butter chicken — operating since 1947" },
      { name: "Chole Bhature", type: "Street", cost: "₹60-120", description: "Try at Sita Ram Diwan Chand — Delhi's iconic breakfast" },
      { name: "Jalebi at Old Famous", type: "Street", cost: "₹30-80", description: "Hot crispy jalebis from the iconic Chandni Chowk shop" },
      { name: "Chaat at Bengali Market", type: "Street", cost: "₹40-80", description: "Gol gappe, aloo tikki, and papdi chaat" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Metro ₹30-60 per ride", stay: "₹600-2000", food: "₹300-600", activities: "₹200-600" },
      midRange: { perDay: 5000, transport: "Uber/Ola ₹200-500/day", stay: "₹3000-8000", food: "₹800-1500", activities: "₹500-1500" },
      luxury: { perDay: 25000, transport: "Private car ₹2000-4000/day", stay: "₹12000-50000", food: "₹2000-5000", activities: "₹1500-5000" }
    },
    travelTips: [
      "Delhi Metro is the best way to travel — fast and cheap",
      "Old Delhi food walk is a must-do experience",
      "Avoid visiting outdoor monuments in summer (April-June)",
      "Always use metered transport or ride-sharing apps",
      "Chandni Chowk is closed on Sundays"
    ],
    coordinates: { lat: 28.6139, lng: 77.2090 }
  },

  {
    id: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    region: "South India",
    category: "metro",
    tagline: "The Silicon Valley of India",
    description: "India's tech capital with a perfect blend of modern IT parks, lush gardens, vibrant nightlife, craft beer culture, and pleasant year-round weather.",
    image: "/destinations/bangalore.jpg",
    bestTime: "October to February",
    idealDuration: "3-4 days",
    altitude: "920 m",
    nearestAirport: "Kempegowda International Airport",
    nearestRailway: "Bangalore City / Cantonment",
    attractions: [
      { name: "Lalbagh Botanical Garden", type: "Nature", entryFee: 20, timeNeeded: "2 hours", description: "240-acre garden with 1,000+ plant species and iconic glasshouse." },
      { name: "Bangalore Palace", type: "Heritage", entryFee: 230, timeNeeded: "1-2 hours", description: "Tudor-style palace inspired by Windsor Castle, built in 1878." },
      { name: "Cubbon Park", type: "Nature", entryFee: 0, timeNeeded: "1-2 hours", description: "300-acre green lung of the city with heritage buildings." },
      { name: "ISKCON Temple", type: "Temple", entryFee: 0, timeNeeded: "1-2 hours", description: "Grand modern temple with cultural complex and vegetarian restaurant." },
      { name: "Commercial Street", type: "Shopping", entryFee: 0, timeNeeded: "2-3 hours", description: "Bangalore's busiest shopping street for clothing and accessories." },
      { name: "Nandi Hills", type: "Scenic", entryFee: 20, timeNeeded: "3-4 hours", description: "Hill station 60 km from Bangalore — famous for sunrise views." }
    ],
    hotels: {
      budget: { range: "₹700 - ₹2,000/night", examples: ["Zostel Bangalore", "Social Hostel", "Hotel Pai Vaibhav"] },
      midRange: { range: "₹3,000 - ₹7,000/night", examples: ["Lemon Tree Premier", "Vivanta Bangalore", "ITC Gardenia"] },
      luxury: { range: "₹10,000 - ₹40,000/night", examples: ["The Oberoi Bangalore", "Taj West End", "JW Marriott"] }
    },
    food: [
      { name: "Masala Dosa at MTR", type: "Local", cost: "₹80-150", description: "Iconic 1924 restaurant — crispy dosa with potato filling and chutneys" },
      { name: "Bisi Bele Bath", type: "Local", cost: "₹60-100", description: "Spiced rice-lentil dish — a Karnataka specialty" },
      { name: "Filter Coffee", type: "Beverage", cost: "₹20-50", description: "Strong South Indian filter coffee in steel tumbler" },
      { name: "Craft Beer at Toit", type: "Beverage", cost: "₹300-500", description: "Bangalore's most famous brewery — try Basmati Blonde" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Metro + bus ₹50-100/day", stay: "₹700-2000", food: "₹400-700", activities: "₹200-500" },
      midRange: { perDay: 5000, transport: "Uber/Ola ₹300-600/day", stay: "₹3000-7000", food: "₹800-1500", activities: "₹500-1500" },
      luxury: { perDay: 20000, transport: "Private car ₹2000-3000", stay: "₹10000-40000", food: "₹2000-4000", activities: "₹1500-4000" }
    },
    travelTips: [
      "Traffic is notorious — plan travel time accordingly",
      "Nandi Hills sunrise requires early start (leave by 4 AM)",
      "MG Road and Brigade Road for nightlife",
      "MTR and CTR are must-visit for authentic Bangalore breakfast",
      "Bangalore's craft beer scene is India's best"
    ],
    coordinates: { lat: 12.9716, lng: 77.5946 }
  },

  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    region: "South India",
    category: "metro",
    tagline: "City of Pearls & Biryani",
    description: "A city where Nizam heritage meets tech innovation — Hyderabad offers iconic biryani, pearl markets, grand monuments, and HITEC city's modern marvels.",
    image: "/destinations/hyderabad.jpg",
    bestTime: "October to March",
    idealDuration: "3-4 days",
    altitude: "542 m",
    nearestAirport: "Rajiv Gandhi International Airport",
    nearestRailway: "Secunderabad / Hyderabad Deccan",
    attractions: [
      { name: "Charminar", type: "Heritage", entryFee: 25, timeNeeded: "1 hour", description: "Iconic 16th-century monument and mosque — symbol of Hyderabad." },
      { name: "Golconda Fort", type: "Heritage", entryFee: 200, timeNeeded: "2-3 hours", description: "Grand medieval fortress with amazing acoustics and city views." },
      { name: "Ramoji Film City", type: "Entertainment", entryFee: 1150, timeNeeded: "Full day", description: "World's largest film studio complex with tours and attractions." },
      { name: "Hussain Sagar Lake", type: "Scenic", entryFee: 0, timeNeeded: "1-2 hours", description: "Heart-shaped lake with 18m tall Buddha statue on an island." },
      { name: "Salar Jung Museum", type: "Museum", entryFee: 50, timeNeeded: "2-3 hours", description: "One of world's largest one-man collections — 40,000+ artifacts." },
      { name: "Laad Bazaar", type: "Shopping", entryFee: 0, timeNeeded: "2 hours", description: "Bangles, pearls, and Hyderabadi jewelry near Charminar." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,800/night", examples: ["Zostel Hyderabad", "Hotel Suhail", "Treebo Royal"] },
      midRange: { range: "₹2,500 - ₹6,000/night", examples: ["Novotel Hyderabad", "Lemon Tree Premier", "ITC Kohenur"] },
      luxury: { range: "₹10,000 - ₹40,000/night", examples: ["Taj Falaknuma Palace", "Park Hyatt", "ITC Kohenur"] }
    },
    food: [
      { name: "Hyderabadi Biryani", type: "Local", cost: "₹200-400", description: "World-famous dum biryani — try at Paradise or Bawarchi" },
      { name: "Haleem", type: "Local", cost: "₹150-250", description: "Slow-cooked meat-wheat dish — GI tagged Hyderabad specialty" },
      { name: "Irani Chai & Osmania Biscuit", type: "Cafe", cost: "₹30-60", description: "Tea with crispy biscuits at historic Irani cafes" },
      { name: "Double Ka Meetha", type: "Dessert", cost: "₹60-100", description: "Bread pudding with saffron, nuts, and cream" },
      { name: "Lukhmi", type: "Street", cost: "₹20-40", description: "Savory puff pastry with minced meat filling" }
    ],
    budgetEstimate: {
      budget: { perDay: 1500, transport: "Train ₹300-800", stay: "₹600-1800", food: "₹300-600", activities: "₹200-500" },
      midRange: { perDay: 4500, transport: "Flight ₹2000-5000", stay: "₹2500-6000", food: "₹600-1200", activities: "₹500-1500" },
      luxury: { perDay: 20000, transport: "Flight ₹2000-5000", stay: "₹10000-40000", food: "₹2000-4000", activities: "₹1500-5000" }
    },
    travelTips: [
      "Biryani at Paradise, Shah Ghouse, or Cafe Bahar — can't go wrong",
      "Golconda Fort sound and light show is excellent",
      "MMTS trains connect key city points cheaply",
      "Laad Bazaar for authentic Hyderabadi bangles and pearls",
      "Taj Falaknuma Palace high tea is worth the splurge"
    ],
    coordinates: { lat: 17.3850, lng: 78.4867 }
  },

  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    region: "West India",
    category: "metro",
    tagline: "Oxford of the East",
    description: "A vibrant cultural hub blending historical landmarks, educational institutions, IT industry, and a thriving food and nightlife scene.",
    image: "/destinations/pune.jpg",
    bestTime: "October to February",
    idealDuration: "2-3 days",
    altitude: "560 m",
    nearestAirport: "Pune International Airport",
    nearestRailway: "Pune Junction",
    attractions: [
      { name: "Shaniwar Wada", type: "Heritage", entryFee: 25, timeNeeded: "1-2 hours", description: "18th-century fortification and seat of the Peshwa rulers." },
      { name: "Aga Khan Palace", type: "Heritage", entryFee: 15, timeNeeded: "1 hour", description: "Historic palace where Mahatma Gandhi was imprisoned." },
      { name: "Sinhgad Fort", type: "Trek", entryFee: 0, timeNeeded: "4-5 hours", description: "Historic hill fort with panoramic views — popular weekend trek." },
      { name: "Dagdusheth Halwai Ganpati Temple", type: "Temple", entryFee: 0, timeNeeded: "30 min", description: "Pune's most famous Ganesh temple, beautifully decorated." },
      { name: "Koregaon Park", type: "Culture", entryFee: 0, timeNeeded: "2-3 hours", description: "Upscale neighborhood with cafes, boutiques, and Osho Ashram." },
      { name: "Vetal Tekdi", type: "Nature", entryFee: 0, timeNeeded: "1-2 hours", description: "Hilltop trail in the city — perfect for sunrise and sunset walks." }
    ],
    hotels: {
      budget: { range: "₹600 - ₹1,800/night", examples: ["Zostel Pune", "FabHotel", "Hotel Shreyas"] },
      midRange: { range: "₹2,500 - ₹6,000/night", examples: ["JW Marriott", "Novotel Pune", "Hyatt Pune"] },
      luxury: { range: "₹8,000 - ₹25,000/night", examples: ["Conrad Pune", "The Ritz-Carlton", "JW Marriott"] }
    },
    food: [
      { name: "Misal Pav", type: "Local", cost: "₹50-100", description: "Spicy sprouted curry with bread — Pune's signature dish" },
      { name: "Vada Pav", type: "Street", cost: "₹15-30", description: "Mumbai-style but Pune has its own twist" },
      { name: "Mastani", type: "Dessert", cost: "₹80-150", description: "Rich milkshake with ice cream and dry fruits — Sujata Mastani is famous" },
      { name: "Bhakarwadi", type: "Snack", cost: "₹50-100", description: "Crispy spiced spiral snack — Pune's famous farsan" },
      { name: "Shrewsbury Biscuits", type: "Bakery", cost: "₹150-300", description: "Iconic Kayani Bakery biscuits since 1955" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Train from Mumbai ₹100-500", stay: "₹600-1800", food: "₹300-500", activities: "₹100-300" },
      midRange: { perDay: 4000, transport: "Flight ₹2000-4000", stay: "₹2500-6000", food: "₹600-1000", activities: "₹500-1000" },
      luxury: { perDay: 15000, transport: "Flight ₹2000-4000", stay: "₹8000-25000", food: "₹1500-3000", activities: "₹1000-3000" }
    },
    travelTips: [
      "FC Road and JM Road for shopping and street food",
      "Sinhgad Fort is best visited early morning on weekends",
      "Pune's craft beer scene is growing — try Independence Brewing Co.",
      "Ola/Uber work well within the city",
      "Visit during Ganesh Chaturthi for the grandest celebrations"
    ],
    coordinates: { lat: 18.5204, lng: 73.8567 }
  },

  // ─────────────── NATURE & WILDLIFE ───────────────
  {
    id: "jim-corbett",
    name: "Jim Corbett National Park",
    state: "Uttarakhand",
    region: "North India",
    category: "wildlife",
    tagline: "India's first national park",
    description: "Established in 1936, Jim Corbett is India's oldest national park and a premier tiger reserve set in the foothills of the Himalayas.",
    image: "/destinations/jimcorbett.jpg",
    bestTime: "November to June",
    idealDuration: "2-3 days",
    altitude: "385-1,100 m",
    nearestAirport: "Pantnagar Airport (80 km)",
    nearestRailway: "Ramnagar (12 km)",
    attractions: [
      { name: "Dhikala Zone Safari", type: "Wildlife", entryFee: 5000, timeNeeded: "Full day", description: "Premium zone with highest tiger sighting probability." },
      { name: "Bijrani Zone", type: "Wildlife", entryFee: 3500, timeNeeded: "3-4 hours", description: "Open grasslands ideal for wildlife spotting." },
      { name: "Jhirna Zone", type: "Wildlife", entryFee: 3500, timeNeeded: "3-4 hours", description: "Open year-round — good for elephants and deer." },
      { name: "Corbett Waterfall", type: "Nature", entryFee: 30, timeNeeded: "1-2 hours", description: "25-meter waterfall surrounded by dense forest." },
      { name: "Garjia Temple", type: "Temple", entryFee: 0, timeNeeded: "1 hour", description: "Temple on a large rock in the middle of Kosi River." }
    ],
    hotels: {
      budget: { range: "₹1,000 - ₹2,500/night", examples: ["Corbett Fun Resort", "Forest Rest Houses", "Camp Riverwild"] },
      midRange: { range: "₹3,000 - ₹7,000/night", examples: ["Corbett Treetop Riviera", "Namah Resort", "Corbett Riverside Resort"] },
      luxury: { range: "₹10,000 - ₹30,000/night", examples: ["Jim's Jungle Retreat", "The Solluna Resort", "Taj Corbett Resort"] }
    },
    food: [
      { name: "Kumaoni Thali", type: "Local", cost: "₹150-300", description: "Traditional Uttarakhand thali with local lentils and rice" },
      { name: "Bhatt Ki Churkani", type: "Local", cost: "₹80-150", description: "Black soybean preparation — a Kumaoni specialty" },
      { name: "Bal Mithai", type: "Dessert", cost: "₹50-100", description: "Brown chocolate-like fudge coated with sugar balls" }
    ],
    budgetEstimate: {
      budget: { perDay: 3000, transport: "Train to Ramnagar ₹300-800", stay: "₹1000-2500", food: "₹400-700", activities: "₹1500-3500" },
      midRange: { perDay: 6000, transport: "Train/Bus ₹500-1500", stay: "₹3000-7000", food: "₹600-1000", activities: "₹2000-5000" },
      luxury: { perDay: 18000, transport: "Car from Delhi ₹3000-5000", stay: "₹10000-30000", food: "₹1500-3000", activities: "₹3000-8000" }
    },
    travelTips: [
      "Book safari permits online well in advance — limited slots",
      "Dhikala zone offers overnight stays inside the park",
      "Wear neutral/earth-colored clothing for safaris",
      "Early morning safaris have best tiger sighting chances",
      "Park is closed during monsoon (July-October) except Jhirna zone"
    ],
    coordinates: { lat: 29.5300, lng: 78.7747 }
  },

  {
    id: "ranthambore",
    name: "Ranthambore",
    state: "Rajasthan",
    region: "North India",
    category: "wildlife",
    tagline: "Where tigers rule ancient ruins",
    description: "One of India's best tiger reserves, where majestic Bengal tigers roam among the ruins of a 10th-century fort in a dramatic landscape.",
    image: "/destinations/ranthambore.jpg",
    bestTime: "October to June",
    idealDuration: "2-3 days",
    altitude: "215 m",
    nearestAirport: "Jaipur Airport (160 km)",
    nearestRailway: "Sawai Madhopur (11 km)",
    attractions: [
      { name: "Tiger Safari", type: "Wildlife", entryFee: 1500, timeNeeded: "3-4 hours", description: "Morning and evening safaris in shared canter or private gypsy." },
      { name: "Ranthambore Fort", type: "Heritage", entryFee: 0, timeNeeded: "2 hours", description: "10th-century UNESCO World Heritage fort inside the national park." },
      { name: "Padam Talao", type: "Nature", entryFee: 0, timeNeeded: "During safari", description: "Largest lake in the park — tigers often spotted here." },
      { name: "Jogi Mahal", type: "Heritage", entryFee: 0, timeNeeded: "During safari", description: "Forest rest house near Padam Talao with India's second-largest banyan tree." },
      { name: "Trinetra Ganesh Temple", type: "Temple", entryFee: 0, timeNeeded: "30 min", description: "Unique temple inside the fort where wedding cards are sent to Lord Ganesh." }
    ],
    hotels: {
      budget: { range: "₹800 - ₹2,000/night", examples: ["Hotel Tiger Den", "Ranthambore Regency", "Hotel Ankur Resort"] },
      midRange: { range: "₹3,000 - ₹8,000/night", examples: ["Ranthambore Kothi", "Tiger Safari Resort", "Nahargarh Ranthambore"] },
      luxury: { range: "₹12,000 - ₹40,000/night", examples: ["The Oberoi Vanyavilas", "Aman-i-Khás", "Suján Sher Bagh"] }
    },
    food: [
      { name: "Dal Baati", type: "Local", cost: "₹100-200", description: "Rajasthani lentils with baked wheat balls" },
      { name: "Ker Sangri", type: "Local", cost: "₹80-150", description: "Desert beans and berries — unique Rajasthani dish" },
      { name: "Laal Maas", type: "Local", cost: "₹200-350", description: "Fiery Rajasthani mutton curry" }
    ],
    budgetEstimate: {
      budget: { perDay: 3000, transport: "Train to Sawai Madhopur ₹200-600", stay: "₹800-2000", food: "₹400-600", activities: "₹1500-2500" },
      midRange: { perDay: 6000, transport: "Train ₹200-600", stay: "₹3000-8000", food: "₹600-1000", activities: "₹2000-4000" },
      luxury: { perDay: 25000, transport: "Flight to Jaipur + Taxi ₹4000-7000", stay: "₹12000-40000", food: "₹2000-4000", activities: "₹3000-6000" }
    },
    travelTips: [
      "Book safari permits well in advance — zones 1-5 are best for tigers",
      "Zone 3 and 4 have highest tiger density",
      "Carry binoculars and a zoom lens",
      "Safaris start very early — be ready by 5:30 AM",
      "Combine with Jaipur for a heritage + wildlife trip"
    ],
    coordinates: { lat: 26.0173, lng: 76.5026 }
  },

  {
    id: "kaziranga",
    name: "Kaziranga National Park",
    state: "Assam",
    region: "Northeast India",
    category: "wildlife",
    tagline: "Kingdom of the One-Horned Rhino",
    description: "A UNESCO World Heritage Site and home to two-thirds of the world's one-horned rhinoceros population, set against the Brahmaputra floodplains.",
    image: "/destinations/kaziranga.jpg",
    bestTime: "November to April",
    idealDuration: "2-3 days",
    altitude: "40-80 m",
    nearestAirport: "Jorhat Airport (97 km) / Guwahati (217 km)",
    nearestRailway: "Furkating (75 km)",
    attractions: [
      { name: "Elephant Safari", type: "Wildlife", entryFee: 1100, timeNeeded: "1-2 hours", description: "Early morning elephant-back safari through tall grasslands." },
      { name: "Jeep Safari - Central Range", type: "Wildlife", entryFee: 800, timeNeeded: "2-3 hours", description: "Most popular range with highest rhino density." },
      { name: "Western Range (Bagori)", type: "Wildlife", entryFee: 800, timeNeeded: "2-3 hours", description: "Best for close rhino encounters — smaller and intimate." },
      { name: "Eastern Range (Agoratoli)", type: "Wildlife", entryFee: 800, timeNeeded: "2-3 hours", description: "Less crowded with diverse birdlife and water buffalo." },
      { name: "Orchid Park", type: "Nature", entryFee: 30, timeNeeded: "1 hour", description: "Collection of rare Assamese orchids and local flora." }
    ],
    hotels: {
      budget: { range: "₹800 - ₹2,000/night", examples: ["Wild Grass Lodge", "Bonhabi Resort", "Aranya Lodge"] },
      midRange: { range: "₹3,000 - ₹7,000/night", examples: ["IORA The Retreat", "Infinity Resort", "Dhanshree Resort"] },
      luxury: { range: "₹10,000 - ₹25,000/night", examples: ["Taj Kaziranga", "Diphlu River Lodge"] }
    },
    food: [
      { name: "Assamese Thali", type: "Local", cost: "₹150-300", description: "Rice with fish curry, dal, and local greens" },
      { name: "Masor Tenga", type: "Local", cost: "₹100-200", description: "Tangy fish curry — a signature Assamese dish" },
      { name: "Pitha", type: "Dessert", cost: "₹30-60", description: "Traditional Assamese rice cake with jaggery" },
      { name: "Assam Tea", type: "Beverage", cost: "₹10-30", description: "World-famous strong Assam tea" }
    ],
    budgetEstimate: {
      budget: { perDay: 2500, transport: "Train to Furkating ₹400-1200", stay: "₹800-2000", food: "₹400-700", activities: "₹800-1100" },
      midRange: { perDay: 5000, transport: "Flight to Jorhat ₹4000-8000", stay: "₹3000-7000", food: "₹600-1000", activities: "₹1000-2000" },
      luxury: { perDay: 15000, transport: "Flight to Guwahati ₹4000-8000", stay: "₹10000-25000", food: "₹1500-3000", activities: "₹2000-4000" }
    },
    travelTips: [
      "Book elephant safari in advance — very limited slots at 5:30 AM",
      "Carry warm clothes for early morning safaris",
      "Park is closed during monsoon (May to October)",
      "Western range (Bagori) for guaranteed rhino sightings",
      "Visit a tea estate on the way for tea tasting experience"
    ],
    coordinates: { lat: 26.5775, lng: 93.1711 }
  },

  {
    id: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "North India",
    category: "wildlife",
    tagline: "Yoga Capital of the World",
    description: "Where the Ganges flows from the Himalayas, Rishikesh is a spiritual haven and adventure playground with white-water rafting, yoga, and ancient temples.",
    image: "/destinations/rishikesh.jpg",
    bestTime: "September to November, February to May",
    idealDuration: "3-4 days",
    altitude: "372 m",
    nearestAirport: "Jolly Grant Airport (35 km)",
    nearestRailway: "Rishikesh / Haridwar (25 km)",
    attractions: [
      { name: "Laxman Jhula", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "Iconic suspension bridge over the Ganges — now closed for pedestrians but a landmark." },
      { name: "Ram Jhula", type: "Heritage", entryFee: 0, timeNeeded: "1 hour", description: "Another famous suspension bridge connecting ashrams and temples." },
      { name: "White Water Rafting", type: "Adventure", entryFee: 1000, timeNeeded: "3-4 hours", description: "16-26 km rafting on Grade 3-4 rapids on the Ganges." },
      { name: "Bungee Jumping", type: "Adventure", entryFee: 3550, timeNeeded: "2 hours", description: "India's highest bungee at 83 meters — at Jumpin Heights." },
      { name: "Triveni Ghat Aarti", type: "Spiritual", entryFee: 0, timeNeeded: "1 hour", description: "Beautiful evening prayer ceremony at the confluence of three rivers." },
      { name: "Beatles Ashram", type: "Culture", entryFee: 150, timeNeeded: "1-2 hours", description: "Abandoned ashram where The Beatles studied meditation in 1968." },
      { name: "Neelkanth Mahadev Temple", type: "Temple", entryFee: 0, timeNeeded: "3-4 hours", description: "Ancient Shiva temple in the hills, accessible by trek or vehicle." },
      { name: "Yoga & Meditation", type: "Wellness", entryFee: 500, timeNeeded: "2 hours", description: "Join a yoga session at renowned ashrams like Parmarth Niketan." }
    ],
    hotels: {
      budget: { range: "₹400 - ₹1,200/night", examples: ["Zostel Rishikesh", "Bunk Stay", "Shiv Shakti Guest House"] },
      midRange: { range: "₹2,000 - ₹5,000/night", examples: ["The Glasshouse on the Ganges", "Divine Resort", "Aloha on the Ganges"] },
      luxury: { range: "₹8,000 - ₹25,000/night", examples: ["Taj Rishikesh Resort", "Ananda in the Himalayas", "The Roseate Ganges"] }
    },
    food: [
      { name: "Chole Bhature", type: "Local", cost: "₹50-80", description: "Popular North Indian breakfast at local dhabas" },
      { name: "Fresh Juice & Smoothies", type: "Cafe", cost: "₹80-150", description: "Health-focused cafes on Laxman Jhula road" },
      { name: "Thali at Chotiwala", type: "Restaurant", cost: "₹150-250", description: "Famous restaurant since 1958 with the iconic doorman" },
      { name: "Israeli/Continental Cafe Food", type: "Cafe", cost: "₹150-300", description: "Diverse cuisine in backpacker cafes near Ram Jhula" }
    ],
    budgetEstimate: {
      budget: { perDay: 1200, transport: "Bus from Delhi ₹300-600", stay: "₹400-1200", food: "₹300-500", activities: "₹300-1000" },
      midRange: { perDay: 4000, transport: "Train to Haridwar + Taxi ₹500-1500", stay: "₹2000-5000", food: "₹500-1000", activities: "₹1000-3500" },
      luxury: { perDay: 15000, transport: "Flight to Dehradun + Taxi ₹4000-7000", stay: "₹8000-25000", food: "₹1500-3000", activities: "₹2000-5000" }
    },
    travelTips: [
      "Rafting season: September to June (best: October-November)",
      "Rishikesh is strictly vegetarian — no meat or alcohol served",
      "Book bungee jumping online for better rates",
      "Attend Ganga Aarti at Triveni Ghat at sunset",
      "Try a yoga class — even if you're a beginner",
      "Avoid monsoon (July-August) — rivers are dangerously high"
    ],
    coordinates: { lat: 30.0869, lng: 78.2676 }
  }
];

// ─────────────── HELPER FUNCTIONS ───────────────

/** Get all destinations */
export const getAllDestinations = () => indianDestinations;

/** Get destination by ID */
export const getDestinationById = (id) =>
  indianDestinations.find((d) => d.id === id.toLowerCase());

/** Search destinations by name or state */
export const searchDestinations = (query) => {
  const q = query.toLowerCase();
  return indianDestinations.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.state.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.tagline.toLowerCase().includes(q)
  );
};

/** Get destinations by category */
export const getDestinationsByCategory = (category) =>
  indianDestinations.filter((d) => d.category === category);

/** Get budget estimate for a destination and travel style */
export const getBudgetEstimate = (destinationId, style = "midRange", days = 3, travelers = 1) => {
  const dest = getDestinationById(destinationId);
  if (!dest) return null;
  const estimate = dest.budgetEstimate[style] || dest.budgetEstimate.midRange;

  // Extract average numeric value from strings like "₹800-2000"
  const parseAvg = (str) => {
    const nums = str.match(/\d+/g);
    if (!nums) return 0;
    return nums.reduce((s, n) => s + Number(n), 0) / nums.length;
  };

  const transportNum = Math.round(parseAvg(estimate.transport) * travelers);
  const stayNum = Math.round(parseAvg(estimate.stay) * days);
  const foodNum = Math.round(parseAvg(estimate.food) * days * travelers);
  const activitiesNum = Math.round(parseAvg(estimate.activities) * travelers);
  const shoppingNum = Math.round(estimate.perDay * days * travelers * 0.05); // 5% for shopping
  const total = transportNum + stayNum + foodNum + activitiesNum + shoppingNum;

  return {
    budget: {
      destination: dest.name,
      total,
      perDayPerPerson: estimate.perDay,
      breakdown: {
        transport: transportNum,
        stay: stayNum,
        food: foodNum,
        activities: activitiesNum,
        shopping: shoppingNum
      },
      details: {
        transport: estimate.transport,
        stay: `${estimate.stay} × ${days} nights`,
        food: `${estimate.food} × ${days} days`,
        activities: estimate.activities
      }
    }
  };
};

/** Generate a day-wise itinerary */
export const generateItinerary = (destinationId, days = 3, style = "midRange") => {
  const dest = getDestinationById(destinationId);
  if (!dest) return null;

  const attractions = [...dest.attractions];
  const itinerary = [];
  const perDay = Math.ceil(attractions.length / days);

  for (let day = 1; day <= days; day++) {
    const dayAttractions = attractions.splice(0, perDay);
    itinerary.push({
      day,
      title: `Day ${day} - ${day === 1 ? "Arrival & Exploration" : day === days ? "Last Day Highlights" : "Deep Dive"}`,
      activities: dayAttractions.map((a) => ({
        name: a.name,
        type: a.type,
        duration: a.timeNeeded,
        entryFee: a.entryFee,
        description: a.description
      })),
      meals: dest.food.slice(0, 3).map((f) => ({
        name: f.name,
        cost: f.cost,
        description: f.description
      })),
      tips: dest.travelTips[day - 1] || "Enjoy your day!"
    });
  }

  return {
    destination: dest.name,
    state: dest.state,
    totalDays: days,
    style,
    bestTime: dest.bestTime,
    itinerary,
    budget: getBudgetEstimate(destinationId, style, days, 1),
    hotels: dest.hotels[style] || dest.hotels.midRange,
    travelTips: dest.travelTips
  };
};

export { indianDestinations };
export default indianDestinations;
