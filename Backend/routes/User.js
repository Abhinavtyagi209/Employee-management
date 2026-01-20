const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


router.post("/register", async (req, res) => {
  try {
    console.log("haa Ayaa");
    const { name, email, password } = req.body;
    console.log(name , email , password)
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }
    console.log("ha")
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });
   console.log(user)
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// LOGIN (PUBLIC → CREATES COOKIE)
router.post("/login", async (req, res) => {
  try {
    console.log("Login request received");
    const { email, password } = req.body;
    console.log(email , password );
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    console.log(user)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
     console.log(isMatch);
 const token = jwt.sign(
  { id: user._id },       
  "StackCartSecretKey",      
  { expiresIn: "1d" }        
);
    console.log(token);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });
    res.json({
      message: "Login successful",
      user: { id: user._id, name: user.name, role: user.role }
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
