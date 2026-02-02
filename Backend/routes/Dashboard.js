const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Dashboard = require("../models/dashboard");
router.get("/show", async (req, res) => {
  try {
    const dashboards = await Dashboard.find().populate("user");
    
    res.status(200).json(dashboards);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
