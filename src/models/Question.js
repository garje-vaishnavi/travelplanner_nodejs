import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  userId: { type: String }, // optional if you have login
});

export default mongoose.model("Question", questionSchema);
