const express = require("express");
const router = express.Router();
const Task = require("../models/task");
const User = require("../models/User");
const Notification = require("../models/notifications");  // ✅ add notification model  
const addTASK = async (req, res) => {
  try {
    const { task } = req.body;

    if (!task || !task.title || !task.assignedTo) {
      return res.status(400).json({
        error: "task.title and assignedTo required",
      });
    }

    // ✅ DEADLINE VALIDATION
    if (!task.deadline) {
      return res.status(400).json({
        error: "Deadline is required",
      });
    }

    const deadlineDate = new Date(task.deadline);

    if (isNaN(deadlineDate.getTime())) {
      return res.status(400).json({
        error: "Invalid deadline date format",
      });
    }

    if (deadlineDate < new Date()) {
      return res.status(400).json({
        error: "Deadline cannot be in the past",
      });
    }

    const user = await User.findOne({ name: task.assignedTo });

    if (!user) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const userID = user._id;
    const name = user.name;

    const updatedTaskDoc = await Task.findOneAndUpdate(
      { userID },
      {
        $push: {
          tasks: {
            title: task.title,
            priority: task.priority || "Medium",
            assignedTo: name,
            deadline: deadlineDate,   // ✅ added
            createdAt: new Date(),
          },
        },
      },
      { upsert: true, new: true }
    );

    // ✅ CREATE NOTIFICATION
    await Notification.create({
      title: "New Task Assigned",
      desc: `${req.user?.name || "Admin"} assigned you a task: ${task.title} (Due: ${deadlineDate.toDateString()})`,  // ✅ deadline in notification
      user: userID,
      type: "task",
    });

    // ✅ GET IO INSTANCE
    const io = req.app.get("io");

    // ✅ EMIT TO CORRECT USER
    io.to(userID.toString()).emit("newNotification", {
      title: "New Task Assigned",
      desc: `Admin assigned you a task: ${task.title} (Due: ${deadlineDate.toDateString()})`,  // ✅ deadline in socket event
    });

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
};
const getTask = async (req, res) => {
  try {
    console.log("getTask called. User from auth:", req.userID);
    const userId = req.userID;

    const taskDoc = await Task.findOne({ userID: userId });
    console.log("Fetched Task Document:", taskDoc);

    if (!taskDoc) {
      return res.status(404).json({
        success: false,
        message: "No tasks found for this user",
      });
    }

    // ✅ Explicit mapping — safe & consistent with alltasks controller
    const tasks = taskDoc.tasks.map((t) => ({
      _id: t._id,
      title: t.title,
      priority: t.priority,
      assignedTo: t.assignedTo,
      deadline: t.deadline || null,   // ✅ added
    }));

    res.status(200).json({
      success: true,
      tasks,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const alltasks = async (req, res) => {
  try {
    const alltask = [];

    const tasks = await Task.find();
    console.log("Fetched all tasks:", tasks);

    for (let i = 0; i < tasks.length; i++) {
      for (let j = 0; j < tasks[i].tasks.length; j++) {
        
        const singleTask = tasks[i].tasks[j];

        const t = {
          _id: singleTask._id,
          title: singleTask.title,
          priority: singleTask.priority,
          assignedTo: singleTask.assignedTo,
          deadline: singleTask.deadline || null,   // ✅ added
        };

        alltask.push(t);
      }
    }

    console.log("FINAL TASKS SENT:", alltask);

    res.status(200).json({
      success: true,
      tasks: alltask,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {addTASK, getTask , alltasks};
