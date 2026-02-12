import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: { type: String, default: "" },
  location: { type: String, default: "" },
  travelPreferences: {
    style: { type: String, default: "midRange" },
    interests: [String],
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
