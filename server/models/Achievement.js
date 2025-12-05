import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    icon: {
      type: String,
      required: true,
      enum: ["trophy", "star", "academic"],
      default: "trophy",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Achievement", achievementSchema);
