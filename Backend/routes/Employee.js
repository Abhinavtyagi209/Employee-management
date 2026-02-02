const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/show", async (req, res) => {
  console.log("Fetching all employees");

  try {
    const employees = await User.find();

    res.status(200).json(employees);
    console.log("Employees fetched successfully:", employees);  
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
