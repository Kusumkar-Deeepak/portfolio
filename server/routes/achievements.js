import express from "express";
import Achievement from "../models/Achievement.js";

const router = express.Router();

// Get all achievements
router.get("/", async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({
      order: 1,
      createdAt: -1,
    });
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single achievement by ID
router.get("/:id", async (req, res) => {
  try {
    const achievement = await Achievement.findById(req.params.id);
    if (!achievement) {
      return res.status(404).json({ message: "Achievement not found" });
    }
    res.json(achievement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
