import express from "express";
import {
  getAllDestinations,
  getDestinationById,
  searchDestinations,
  getDestinationsByCategory,
  generateItinerary,
  getBudgetEstimate,
} from "../data/indianDestinations.js";

const router = express.Router();

// GET all destinations
router.get("/", (req, res) => {
  const destinations = getAllDestinations().map((d) => ({
    id: d.id,
    name: d.name,
    state: d.state,
    region: d.region,
    category: d.category,
    tagline: d.tagline,
    description: d.description,
    image: d.image,
    bestTime: d.bestTime,
    idealDuration: d.idealDuration,
    coordinates: d.coordinates,
  }));
  res.json({ success: true, destinations });
});

// SEARCH destinations
router.get("/search", (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ message: "Search query required" });
  const results = searchDestinations(q);
  res.json({ success: true, results });
});

// GET by category
router.get("/category/:category", (req, res) => {
  const results = getDestinationsByCategory(req.params.category);
  res.json({ success: true, results });
});

// GET single destination details
router.get("/:id", (req, res) => {
  const destination = getDestinationById(req.params.id);
  if (!destination) return res.status(404).json({ message: "Destination not found" });
  res.json({ success: true, destination });
});

// POST generate itinerary
router.post("/itinerary", (req, res) => {
  const { destinationId, days, style } = req.body;
  if (!destinationId) return res.status(400).json({ message: "Destination ID required" });

  const itinerary = generateItinerary(destinationId, days || 3, style || "midRange");
  if (!itinerary) return res.status(404).json({ message: "Destination not found" });

  res.json({ success: true, ...itinerary });
});

// POST budget estimate
router.post("/budget", (req, res) => {
  const { destinationId, style, days, travelers } = req.body;
  if (!destinationId) return res.status(400).json({ message: "Destination ID required" });

  const styleMap = { budget: "budget", standard: "midRange", luxury: "luxury" };
  const mappedStyle = styleMap[style] || style || "midRange";

  const estimate = getBudgetEstimate(destinationId, mappedStyle, days || 3, travelers || 1);
  if (!estimate) return res.status(404).json({ message: "Destination not found" });

  res.json({ success: true, ...estimate });
});

export default router;
