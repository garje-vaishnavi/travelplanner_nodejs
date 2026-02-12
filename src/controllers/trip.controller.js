import Trip from "../models/Trip.js";
import {
  getDestinationById,
  generateItinerary,
  getBudgetEstimate,
} from "../data/indianDestinations.js";

// Generate packing list based on destination and travel style
const generatePackingList = (destination, style) => {
  const baseItems = [
    "ID Proof / Passport",
    "Phone charger & power bank",
    "Water bottle",
    "Sunscreen",
    "First aid kit",
    "Cash & cards",
    "Toiletries",
    "Comfortable walking shoes",
    "Rain jacket / umbrella",
  ];

  const categoryItems = {
    "hill-station": [
      "Warm jacket",
      "Thermal inner wear",
      "Woolen socks",
      "Gloves & muffler",
      "Lip balm",
      "Moisturizer",
      "Trekking shoes",
      "Backpack",
    ],
    beach: [
      "Swimwear",
      "Beach towel",
      "Flip flops",
      "Sunglasses",
      "Hat / cap",
      "After-sun lotion",
      "Waterproof phone pouch",
      "Light cotton clothes",
    ],
    heritage: [
      "Comfortable walking shoes",
      "Sunglasses",
      "Hat / cap",
      "Camera",
      "Modest clothing for temples",
      "Light scarf / dupatta",
      "Guidebook",
    ],
    metro: [
      "Smart casual outfits",
      "Comfortable shoes",
      "Backpack / day bag",
      "Metro card / UPI app",
      "Sunglasses",
      "Light jacket",
    ],
    wildlife: [
      "Binoculars",
      "Camera with zoom lens",
      "Earth-toned clothes",
      "Insect repellent",
      "Torch / flashlight",
      "Long-sleeved shirts",
      "Hiking boots",
      "Hat",
    ],
  };

  const styleItems = {
    luxury: ["Formal dinner outfit", "Travel pillow", "Noise-cancelling headphones"],
    adventure: ["Trekking poles", "Energy bars", "Dry bags", "Head torch"],
    romantic: ["Nice outfits for dinner", "Camera / tripod", "Portable speaker"],
    budget: ["Sleeping bag liner", "Reusable utensils", "Travel lock"],
  };

  let items = [...baseItems];
  if (categoryItems[destination.category]) {
    items = [...items, ...categoryItems[destination.category]];
  }
  if (styleItems[style]) {
    items = [...items, ...styleItems[style]];
  }

  // Remove duplicates
  items = [...new Set(items)];
  return items.map((item) => ({ item, packed: false }));
};

// CREATE a new trip
export const createTrip = async (req, res) => {
  try {
    const {
      destinationId,
      from,
      startDate,
      endDate,
      travelers,
      budget,
      travelStyle,
    } = req.body;

    const destination = getDestinationById(destinationId);
    if (!destination) {
      return res.status(400).json({ message: "Destination not found" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    // Map travelStyle to budget category
    const styleToBudget = {
      budget: "budget",
      midRange: "midRange",
      luxury: "luxury",
      adventure: "budget",
      romantic: "midRange",
      solo: "budget",
      family: "midRange",
    };
    const budgetStyle = styleToBudget[travelStyle] || "midRange";

    // Generate itinerary
    const itineraryData = generateItinerary(destinationId, days, budgetStyle);
    const budgetData = getBudgetEstimate(destinationId, budgetStyle, days, travelers || 1);
    const packingList = generatePackingList(destination, travelStyle);

    const trip = await Trip.create({
      userId: req.userId,
      destination: destination.name,
      destinationId,
      from,
      startDate: start,
      endDate: end,
      travelers: travelers || 1,
      budget: budget || budgetData?.totalEstimate,
      travelStyle: travelStyle || "midRange",
      itinerary: itineraryData?.itinerary || [],
      budgetBreakdown: budgetData
        ? {
            transport: budgetData.breakdown.transport,
            stay: budgetData.breakdown.stay,
            food: budgetData.breakdown.food,
            activities: budgetData.breakdown.activities,
            totalEstimate: budgetData.totalEstimate,
          }
        : {},
      hotels: itineraryData?.hotels || {},
      packingList,
      status: "planning",
    });

    res.status(201).json({ success: true, trip });
  } catch (error) {
    console.error("Create trip error:", error);
    res.status(500).json({ message: "Error creating trip", error: error.message });
  }
};

// GET all user's trips
export const getUserTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json({ success: true, trips });
  } catch (error) {
    res.status(500).json({ message: "Error fetching trips", error: error.message });
  }
};

// GET single trip
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.userId });
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ message: "Error fetching trip", error: error.message });
  }
};

// UPDATE trip
export const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ message: "Error updating trip", error: error.message });
  }
};

// DELETE trip
export const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json({ success: true, message: "Trip deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting trip", error: error.message });
  }
};

// ADD expense to trip
export const addExpense = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.userId });
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    trip.expenses.push(req.body);
    await trip.save();
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ message: "Error adding expense", error: error.message });
  }
};

// UPDATE packing list item
export const updatePackingItem = async (req, res) => {
  try {
    const { itemIndex, packed } = req.body;
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.userId });
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    if (trip.packingList[itemIndex]) {
      trip.packingList[itemIndex].packed = packed;
      await trip.save();
    }
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ message: "Error updating packing list", error: error.message });
  }
};

export { generatePackingList };
