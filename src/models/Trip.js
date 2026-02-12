import mongoose from "mongoose";

const tripSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  destination: { type: String, required: true },
  destinationId: { type: String, required: true },
  from: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  travelers: { type: Number, default: 1 },
  budget: { type: Number },
  travelStyle: {
    type: String,
    enum: ["budget", "midRange", "luxury", "adventure", "romantic", "solo", "family"],
    default: "midRange"
  },
  itinerary: [
    {
      day: Number,
      title: String,
      activities: [
        {
          name: String,
          type: String,
          duration: String,
          entryFee: Number,
          description: String,
          completed: { type: Boolean, default: false }
        }
      ],
      meals: [{ name: String, cost: String, description: String }],
      tips: String
    }
  ],
  budgetBreakdown: {
    transport: String,
    stay: String,
    food: String,
    activities: String,
    totalEstimate: Number
  },
  hotels: {
    range: String,
    examples: [String]
  },
  expenses: [
    {
      category: {
        type: String,
        enum: ["transport", "stay", "food", "activities", "shopping", "other"]
      },
      amount: Number,
      description: String,
      date: { type: Date, default: Date.now }
    }
  ],
  packingList: [
    {
      item: String,
      packed: { type: Boolean, default: false }
    }
  ],
  notes: { type: String },
  status: {
    type: String,
    enum: ["planning", "confirmed", "ongoing", "completed", "cancelled"],
    default: "planning"
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

tripSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("Trip", tripSchema);
