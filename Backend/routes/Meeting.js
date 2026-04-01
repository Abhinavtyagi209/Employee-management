import express from "express";
import { CreateMeeting, GetMeetings } from "../controller/meeting.js";
import Meeting from "../models/meeting.js";
import auth from "../middleware/userid.js";
const router = express.Router();

// CREATE
router.post("/create", auth ,CreateMeeting);

// GET
router.get("/all", auth ,  GetMeetings);

// DELETE
router.delete("/delete/:id", auth , async (req, res) => {
  try {
    if(req.userID !== (await Meeting.findById(req.params.id)).createdBy.toString()){
      return res.status(403).json({ error: "Forbidden: Not the creator" });
    }
    await Meeting.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/update/:id", auth , async (req, res) => {
  try {
     if(req.userID !== (await Meeting.findById(req.params.id)).createdBy.toString()){
      return res.status(403).json({ error: "Forbidden: Not the creator" });
    }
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