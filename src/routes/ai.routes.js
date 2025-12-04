import express from "express";
import { aiReply } from "../logic/aiManual.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message || "";
    const out = aiReply(message);
    return res.json({
      reply: out.text,
      places: out.places || [],
    });
  } catch (err) {
    console.error("AI error", err);
    return res.status(500).json({ reply: "Sorry, something went wrong.", places: [] });
  }
});

export default router;
