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
        error: "task.title and assignedTo required" 
      });
    }

    const user = await User.findOne({ name: task.assignedTo });
     console.log("Employee found:", user);   
    if (!user) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const userID = user._id;

    console.log("UserID:", userID);
    console.log("Task:", task.title);
    console.log("Priority:", task.priority);

    const updatedTaskDoc = await Task.findOneAndUpdate(
      { userID },
      {
        $push: {
          tasks: {
            title: task.title,
            priority: task.priority || "Medium"
          }
        }
      },
      { upsert: true, new: true }
    );
    console.log("Updated Task Document:", updatedTaskDoc);
    res.json({
      message: "Task added successfully",
      data: updatedTaskDoc
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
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


router.get("/alltasks",  alltasks);

module.exports = router;