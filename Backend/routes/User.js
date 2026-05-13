const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer =  require("nodemailer");
const Dashboard = require("../models/dashboard");
const auth = require("../middleware/userid.js");

require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vinodtyagi570@gmail.com",
    pass: "YOUR_APP_PASSWORD"
  }
});



router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const isHR =
      email.toLowerCase().trim() ===
      process.env.HR_EMAIL.toLowerCase().trim();

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isVerified: isHR ? true : false
    });

    const dashboard1 = await Dashboard.create({
      name,
      user: user._id,
      userrole: isHR ? "HR" : "Employee"
    });

    res.status(201).json({
      message: isHR
        ? "HR registered successfully"
        : "User registered successfully. Wait for admin approval.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: isHR ? "HR" : "Employee",
        isVerified: user.isVerified
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ CHECK ROLE FIRST
    const isHR = user.email === process.env.HR_EMAIL;

    // ✅ BLOCK ONLY EMPLOYEES (NOT HR)
    if (!isHR && !user.isVerified) {
      return res.status(403).json({
        message: "Your account is not verified yet. Please wait for admin approval."
      });
    }

    // ✅ CREATE TOKEN FOR BOTH
    const token = jwt.sign(
      { id: user._id },
      "StackCartSecretKey",
      { expiresIn: "1d" }
    );

    // ✅ SET COOKIE (IMPORTANT)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });

    return res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        role: isHR ? "HR" : "Employee"
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// PUT /api/employees/verify/:id

router.put("/employees/verify/:id", async (req, res) => {
  try {
    console.log("Verify employee request received for ID:", req.params.id);  
    const userId = req.params.id;
    console.log("Verifying user with ID:", userId);
    const user = await User.findByIdAndUpdate(
      userId,
      { isVerified: true },   // ✅ mark as verified
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Employee verified successfully",
      user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// LOGOUT
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});
 



//for forget password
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
  }   });  


  router.put("/update-password",auth, async (req, res) => {
  try {
    console.log("Update password request received" , req.userID);
    const { oldPassword, newPassword } = req.body;
    const email = req.userID
    const user = await User.findById(req.userID);
    if (!user) return res.status(404).json({ message: "User not found" });
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// // Add a photo
// router.post(
//   "/upload",
//   upload.single("image"),
//   async (req, res) => {
//     try {
//       const user = await User.findById(req.user.id);

//       if (!user) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       user.image = {
//         url: req.file.path,      
//         public_id: req.file.filename
//       };

//       await user.save();

//       res.json({
//         message: "Image uploaded successfully",
//         image: user.image
//       });
//     } catch (err) {
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );


// upcoming employees
router.get("/employees/upcoming", async (req, res) => {
   try {
    const users = await User.find({ isVerified: false });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employees" });
  }
});

// current employees
router.get("/employees/current",async (req, res) => {
  const users = await User.find({ isVerified: true });
  console.log("Fetched current employees:", users);
  res.json({ users });
});

module.exports = router;