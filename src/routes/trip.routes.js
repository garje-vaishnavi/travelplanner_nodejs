import express from "express";
import authMiddleware from "../middleware/auth.js";
import {
  createTrip,
  getUserTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  addExpense,
  updatePackingItem,
} from "../controllers/trip.controller.js";

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post("/", createTrip);
router.get("/", getUserTrips);
router.get("/:id", getTripById);
router.put("/:id", updateTrip);
router.delete("/:id", deleteTrip);
router.post("/:id/expense", addExpense);
router.put("/:id/packing", updatePackingItem);

export default router;
