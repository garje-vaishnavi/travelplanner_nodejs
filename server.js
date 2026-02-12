import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import questionRoutes from "./src/routes/questions.routes.js";
import aiChat from "./src/routes/ai.chat.js";
import aiGuideRoutes from "./src/routes/aiGuide.routes.js";
import tripRoutes from "./src/routes/trip.routes.js";
import destinationRoutes from "./src/routes/destination.routes.js";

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
app.use("/api/questions", questionRoutes);
app.use("/api/ai", aiChat);
app.use("/api/ai-guide", aiGuideRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/destinations", destinationRoutes);

// API Info
app.get("/", (req, res) => {
  res.json({
    message: "Paradise Travel Planner API 🌴",
    version: "2.0",
    endpoints: {
      auth: "/api/auth",
      destinations: "/api/destinations",
      trips: "/api/trips",
      ai: "/api/ai",
      aiGuide: "/api/ai-guide",
      questions: "/api/questions",
    },
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});
