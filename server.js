import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/auth.routes.js";
import questionRoutes from "./src/routes/questions.routes.js";

import aiChat from "./src/routes/ai.chat.js";



dotenv.config();

const app = express();

// CORS
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Body Parser
app.use(express.json());

// Connect MongoDB
connectDB();

// ROUTES
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// START SERVER
const PORT = process.env.PORT || 5000;


app.use("/api/questions", questionRoutes);
app.use("/api/ai", aiChat);




app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});
