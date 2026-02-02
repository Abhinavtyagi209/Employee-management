const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer =  require("nodemailer");

const Dashboard = require("../models/dashboard");

const a1 = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    const dashboard1 = await Dashboard.create({
      name,
      user: user._id,
      userrole: "Employee",
    });

    console.log("Dashboard created:", dashboard1);

    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, email: user.email }}
    );

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }};
   
const a2 = async (req, res) => {
   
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
      }}
    
    
    
    
    // LOGOUT

    const a3 = async (req, res) => {
    router.post("/logout", (req, res) => {
      res.clearCookie("token");
      res.json({ message: "Logged out successfully" });
    });
}
    
    
    
    //for forget password

    const a4 = async (req, res) => {
    router.post("/forgotpassword", async (req, res) => {
      console.log("Forgot password request received");
      try {
        const { email } = req.body;
        const user = await User.findOne({ email }); 
        if (!user) {
          return res.status(404).json({ message: "User not found" });
        }   
        // console.log(user);
        //      await transporter.sendMail({
        //   from: "vinodtyagi570@gmail.com",
        //   to: email,
        //   subject: "Password Reset",
        //   text: `Click the link to reset your password: http://localhost:3000/resetpassword?email=${email}` 
        // });
          return  res.json({ message: "Password reset link has been sent to your email (simulated)." });
          
        
      } catch (err) {
        res.status(500).json({ message: "Server error" });
      }   });  }

  module.exports = { a1 , a2 , a3 , a4  };
  