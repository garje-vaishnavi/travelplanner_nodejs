import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  role: { type: String, enum: ["user", "assistant"], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const chatHistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sessionId: { type: String, required: true },
  messages: [messageSchema],
  destinationsMentioned: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Auto-update timestamp
chatHistorySchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Index for fast lookups
chatHistorySchema.index({ userId: 1, sessionId: 1 });
chatHistorySchema.index({ updatedAt: -1 });

export default mongoose.model("ChatHistory", chatHistorySchema);
