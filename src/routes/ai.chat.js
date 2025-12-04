// backend/src/routes/ai.chat.js
import express from "express";
import { getPuneResponse } from "../logic/puneAi.js";

const router = express.Router();


router.post("/chat", (req, res) => {
  const { message } = req.body;

  const reply = getPuneResponse(message);

  return res.json({ reply });
});


export default router;
