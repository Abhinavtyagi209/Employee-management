import express from "express";
import { CreateMeeting, GetMeetings } from "../controller/meeting.js";
import Meeting from "../models/meeting.js";

const router = express.Router();

// CREATE
router.post("/create", CreateMeeting);

// GET
router.get("/all", GetMeetings);

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Meeting.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Meeting.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ CORRECT
export default router;