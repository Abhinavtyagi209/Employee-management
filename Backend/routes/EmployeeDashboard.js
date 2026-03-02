const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/task");
const { f1, f2 } = require("../controller/employee.js");
const auth = require("../middleware/userid.js");   // middleware that reads JWT
const Message = require("../models/message"); 
//---------------------------------------
// ADD TASK (uses logged-in user from token)
//---------------------------------------

router.post("/addTask", auth, async (req, res) => {
  try {
    const { task } = req.body;
    const userID = req.userID;  

    if (!task || !task.title) {
      return res.status(400).json({ error: "task.title required" });
    }
    console.log("UserID from token:", userID);

    const updatedTaskDoc = await Task.findOneAndUpdate(
      { userID },
      { $push: { tasks: task.title } },
      { upsert: true, new: true }
    );

    res.json({
      message: "Task added successfully",
      data: updatedTaskDoc
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});



//--------------------------------------------------
// GET TASKS
//--------------------------------------------------
router.get("/getTasks", auth, f1);



//--------------------------------------------------
// TOGGLE TASK
//--------------------------------------------------
router.patch("/toggleTask", auth, f2);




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
// Messages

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

module.exports = router;