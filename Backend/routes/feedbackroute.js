const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");
const userid = require("../middleware/userid"); // middleware to read JWT and set req.userID
// 🔹 CREATE FEEDBACK
router.post("/create", userid, async (req, res) => {
  try {
    const { title, description, screenshots } = req.body;

    const userId = req.userID; // from auth middleware (IMPORTANT)

    const newFeedback = new Feedback({
      userId,
      title,
      description,
      screenshots,
    });

    await newFeedback.save();

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      data: newFeedback,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 🔹 GET ALL FEEDBACKS (for admin)
router.get("/all", async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: feedbacks });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 🔹 GET USER FEEDBACKS
router.get("/my", async (req, res) => {
  try {
    const userId = req.user.id;

    const feedbacks = await Feedback.find({ userId }).sort({
      createdAt: -1,
    });

    res.json({ success: true, data: feedbacks });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.put("/update-status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      success: true,
      message: "Status updated",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});


module.exports = router;