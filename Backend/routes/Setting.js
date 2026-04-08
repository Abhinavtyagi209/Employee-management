const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/userid");

// 🔹 GET USER (from cookie)
router.get("/settings", auth, async (req, res) => {
  try {
    console.log("UserID in GET /settings:", req.userID); // DEBUG   
    const user = await User.findById(req.userID).select("-password");

    res.json({
      success: true,
      data: user,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching user",
    });
  }
});


// 🔹 UPDATE USER
router.put("/settings", auth, async (req, res) => {
  try {
    console.log("UserID in PUT /settings:", req.userID); // DEBUG
    console.log("Update Data:", req.body); // DEBUG
    const updatedUser = await User.findByIdAndUpdate(
      req.userID,
      req.body,
      { new: true, runValidators: true }
    ).select("-password");

    res.json({
      success: true,
      message: "Updated successfully",
      data: updatedUser,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
});

module.exports = router;