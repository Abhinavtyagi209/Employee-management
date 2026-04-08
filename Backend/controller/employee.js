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

    // 🔥 FIND USER (ASSIGNED PERSON)
    const user = await User.findOne({ name: task.assignedTo });
    console.log("Employee found:", user);

    if (!user) {
      return res.status(404).json({ error: "Employee not found" });
    }

    const userID = user._id;

    console.log("UserID:", userID);
    console.log("Task:", task.title);
    const name = user.name;
    // ✅ ADD TASK
    const updatedTaskDoc = await Task.findOneAndUpdate(
      { userID },
      {
        $push: {
          tasks: {
            title: task.title,
            priority: task.priority || "Medium",
            createdAt: new Date(),
            assignedTo : name,
          },
        },
      },
      { upsert: true, new: true }
    );

    console.log("Task added to DB for userID:", userID);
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
}

const getTask = async (req, res) => {
 try {
    console.log("getTask called. User from auth:", req.userID);
    const  userId = req.userID;

    const taskDoc = await Task.findOne({ userID : userId });
    console.log("Fetched Task Document:", taskDoc); 
    if (!taskDoc) {
      return res.status(404).json({
        success: false,
        message: "No tasks found for this user",
      });
    }

    res.status(200).json({
      success: true,
      tasks: taskDoc.tasks, 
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
          _id: singleTask._id, // 🔥 IMPORTANT FIX
          title: singleTask.title,
          priority: singleTask.priority,
          assignedTo: singleTask.assignedTo,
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
