import express from "express";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/auth.js";
import {
  handleAIGuide,
  getChatHistory,
  getChatSessions,
  deleteSession,
} from "../controllers/aiGuide.controller.js";

const router = express.Router();

// Optional auth middleware — sets userId if token exists, but doesn't block
function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = decoded.id;
    }
  } catch (e) {
    // Token invalid — continue without auth
  }
  next();
}

// Main AI chat — works with or without auth (context memory requires auth)
router.post("/", optionalAuth, handleAIGuide);

// Chat history routes (require auth)
router.get("/sessions", authMiddleware, getChatSessions);
router.get("/history/:sessionId", authMiddleware, getChatHistory);
router.delete("/history/:sessionId", authMiddleware, deleteSession);

export default router;
