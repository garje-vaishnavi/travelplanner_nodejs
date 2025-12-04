import express from "express";
import Question from "../models/Question.js";

const router = express.Router();

// Save Q&A
router.post("/save", async (req, res) => {
  try {
    const { question, answer, userId } = req.body;

    const newQ = new Question({
      question,
      answer,
      userId: userId || null,
    });

    await newQ.save();

    res.json({ success: true, message: "Saved successfully" });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error saving question",
    });
  }
});

// Get all Q&A
router.get("/all", async (req, res) => {
  const data = await Question.find().sort({ createdAt: -1 });
  res.json(data);
});

export default router;
