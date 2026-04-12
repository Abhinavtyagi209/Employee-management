const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/task");
const { addTASK , getTask , alltasks } = require("../controller/employee.js");
const auth = require("../middleware/userid.js");   // middleware that reads JWT
const Message = require("../models/message");  // ✅ add notification model
const ExcelJS = require("exceljs");
const Progress = require("../models/progress");
const mongoose = require("mongoose");
//---------------------------------------
// ADD TASK (uses logged-in user from token)
//---------------------------------------

router.post("/addTask", auth, addTASK); 
//--------------------------------------------------
// GET TASKS
//--------------------------------------------------
router.get("/getTasks", auth, getTask);


router.get("/alltasks",  alltasks);  
//--------------------------------------------------
// TOGGLE TASK
//--------------------------------------------------
router.patch("/toggleTask", auth, getTask);

router.get("/task/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // 🔍 Find task inside tasks array
    const parent = await Task.findOne({
      "tasks._id": id,
    });

    if (!parent) {
      return res.status(404).json({ error: "Task not found" });
    }

    // 🎯 Extract the specific task
    const task = parent.tasks.find(
      (t) => t._id.toString() === id
    );
   console.log("Task found:", task);
    const progress = await Progress.find({
      taskId: id,
    }).sort({ createdAt: -1 });
    console.log("Progress found:", progress);
    res.json({
      task,
      progress,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
router.post("/addProgress/:id", async (req, res) => {
  try {
    const { date, work } = req.body;
    console.log("Adding progress for task ID:", req.params.id);
    console.log("Progress data:", { date, work });
    const newProgress = await Progress.create({
      taskId: req.params.id,
      date,
      work,
    });

    res.json(newProgress);
  } catch (err) {
    res.status(500).json({ error: "Error adding progress" });
  }
});
// employee information 
router.get("/me", auth, async (req, res) => {
  try {
    const userId = req.userID;   

    const user = await User.findById(userId).select("-password");
    console.log("User found:", user);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
 
router.get("/me1", auth, (req, res) => {
  res.json({ userId: req.userID });
});

// logout part to clear the cookie on client side and end the session on server side
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax"
  });
   console.log("Logout successful, token cookie cleared");
   console.log("Request cookies after clearing:", req.cookies);
  res.status(200).json({ message: "Logout successful" });
});


router.patch("/updateProfile", auth , async (req, res) => {
  try {
    const userId = req.userID; 

    const {
      name,
      email,
      phone,
      location,
      employeeID,
      department,
      joiningDate,
      course,
      college,
      passingYear,
      company,
      roleExp,
      experienceYears,
      bankName,
      accountNumber,
      ifsc,
      accountHolder,
      aadhar,
      pan
    } = req.body;
     console.log("Updating profile for userId:", userId);
     console.log("Received data:", req.body);
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        email,
        phone,
        location,
        employeeID,
        department,
        joiningDate,
        course,
        college,
        passingYear,
        company,
        roleExp,
        experienceYears,
        bankName,
        accountNumber,
        ifsc,
        accountHolder,
        aadhar,
        pan
      },
      { new: true }
    );
      console.log("Updated User:", updatedUser);
    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser
    });
  
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

router.patch("/user/resetPassword", auth, async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.userID);

  const isMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.json({ message: "Password updated" });
});

router.post("/messages", auth, async (req, res) => {
  const senderId = req.userID;
  const { receiverId, text } = req.body;

  const message = new Message({ senderId, receiverId, text });
  await message.save();

  // ✅ emit to receiver in realtime
  const io = req.app.get("io");
  io.to(receiverId.toString()).emit("newMessage", message);

  res.json(message);
});
  // get messages between two users

router.get("/messages/:receiverId", auth, async (req, res) => {
  const senderId = req.userID;
  const { receiverId } = req.params;

  const messages = await Message.find({
    $or: [
      { senderId: senderId, receiverId: receiverId },
      { senderId: receiverId, receiverId: senderId }
    ]
  }).sort({ createdAt: 1 });

  res.json(messages);
}); 
router.put("/messages/read/:senderId", auth, async (req, res) => {
  const receiverId = req.userID;
  const { senderId } = req.params;

  await Message.updateMany(
    { senderId, receiverId, isRead: false },
    { isRead: true }
  );

  res.json({ success: true });
});

router.get("/alltasks",  alltasks);
// 🔹 HR - Get progress of a task
// routes/employee.js (or wherever your routes are)



// ✅ HR CAN SEE PROGRESS OF ANY TASK
router.get("/hr/task-progress/:taskId", async (req, res) => {
  try {
    const { taskId } = req.params;

    console.log("Fetching progress for:", taskId);

    if (!taskId) {
      return res.status(400).json({ success: false, message: "Task ID missing" });
    }

    const progress = await Progress.find({ taskId });

    res.status(200).json({
      success: true,
      progress,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;