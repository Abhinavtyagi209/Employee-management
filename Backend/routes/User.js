const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer =  require("nodemailer");

const Dashboard = require("../models/dashboard");

const {a1,a2,a3,a4} = require("../controllers/index.js");  

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vinodtyagi570@gmail.com",
    pass: "YOUR_APP_PASSWORD"
  }
});




router.post("/register", a1); 


// LOGIN (PUBLIC → CREATES COOKIE)
router.post("/login", a2);





// LOGOUT
router.post("/logout", a3);
 



//for forget password
router.post("/forgotpassword", a4);  
module.exports = router;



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
