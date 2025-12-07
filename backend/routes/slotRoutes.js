import express from "express";
import Slot from "../models/Slot.js";

const router = express.Router();

// Add Slot
router.post("/", async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;

    // Check if slot already exists
    const exists = await Slot.findOne({ doctorId, date, time });
    if (exists) {
      return res.status(400).json({ error: "Slot already exists" });
    }

    const slot = new Slot({ doctorId, date, time });
    await slot.save();
    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ error: "Server Error", details: err.message });
  }
});

// Get all slots
router.get("/", async (req, res) => {
  try {
    const slots = await Slot.find().populate("doctorId", "name specialization");
    res.json(slots);
  } catch {
    res.status(500).json({ error: "Server Error" });
  }
});

// Get slots for a specific doctor on a specific date
router.get("/:doctorId/:date", async (req, res) => {
  try {
    const { doctorId, date } = req.params;
    const slots = await Slot.find({ doctorId, date }).sort("time");
    res.json(slots);
  } catch {
    res.status(500).json({ error: "Server Error" });
  }
});

// Update a slot
router.put("/:id", async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    const slot = await Slot.findByIdAndUpdate(req.params.id, { doctorId, date, time }, { new: true });
    if (!slot) {
      return res.status(404).json({ error: "Slot not found" });
    }
    res.json(slot);
  } catch (err) {
    res.status(500).json({ error: "Server Error", details: err.message });
  }
});

// Delete a slot
router.delete("/:id", async (req, res) => {
  try {
    const slot = await Slot.findByIdAndDelete(req.params.id);
    if (!slot) {
      return res.status(404).json({ error: "Slot not found" });
    }
    res.json({ message: "Slot deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server Error", details: err.message });
  }
});

// Book a slot (change status from available -> booked)
router.put("/book/:id", async (req, res) => {
  try {
    const slot = await Slot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ error: "Slot not found" });
    }
    if (slot.status === "booked") {
      return res.status(400).json({ error: "Slot already booked" });
    }

    slot.status = "booked";
    await slot.save();

    res.json({ message: "Slot booked successfully", slot });
  } catch {
    res.status(500).json({ error: "Server Error" });
  }
});

export default router;
