const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/task");
const { addTASK , getTask , alltasks } = require("../controller/employee.js");
const auth = require("../middleware/userid.js");   // middleware that reads JWT
const Message = require("../models/message"); 
//---------------------------------------
// ADD TASK (uses logged-in user from token)
//---------------------------------------

router.post("/addTask", auth, async (req, res) => {
  try {
    const { task } = req.body;

    if (!task || !task.title || !task.assignedTo) {
      return res.status(400).json({
        error: "task.title and assignedTo required",
      });
    }

    // 🔥 FIND USER (ASSIGNED PERSON)
    const user = await User.findOne({ name: task.assignedTo });
    console.log("Employee found:", user);

    if (!user) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const userID = user._id;

    console.log("UserID:", userID);
    console.log("Task:", task.title);

    // ✅ ADD TASK
    const updatedTaskDoc = await Task.findOneAndUpdate(
      { userID },
      {
        $push: {
          tasks: {
            title: task.title,
            priority: task.priority || "Medium",
            createdAt: new Date(),
          },
        },
      },
      { upsert: true, new: true }
    );

    console.log("Updated Task Document:", updatedTaskDoc);

    // 🔥 CREATE NOTIFICATION HERE (THIS WAS MISSING)
    await Notification.create({
      title: "New Task Assigned",
      desc: `${req.user?.name || "Admin"} assigned you a task: ${task.title}`,
      user: userID,   // 🔥 VERY IMPORTANT (receiver)
      type: "task",
    });

    // ✅ RESPONSE
    res.json({
      message: "Task added successfully",
      data: updatedTaskDoc,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});
//--------------------------------------------------
// GET TASKS
//--------------------------------------------------
router.get("/getTasks", auth, addTASK);



//--------------------------------------------------
// TOGGLE TASK
//--------------------------------------------------
router.patch("/toggleTask", auth, getTask);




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

router.post("/messages", auth , async (req, res) => {
  console.log(req.userID);
  const senderId = req.userID;
  const { receiverId, text } = req.body;

  const message = new Message({ senderId, receiverId, text });
  await message.save();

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


router.get("/alltasks",  alltasks);

module.exports = router;