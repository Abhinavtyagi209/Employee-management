const express = require("express");
const router = express.Router();
const Task = require("../models/task");
const User = require("../models/User");
 

const f1 = async (req, res) => {
 try {
    const userID = req.userID ;
    console.log("User ID from request:", userID);   
    const taskDoc = await Task.findOne({ userID :userID });
    console.log("Fetched task document:", taskDoc);
    res.json({
      tasks: taskDoc?.tasks || []
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

const f2 = async (req, res) => {
  try {
    const { name, index } = req.body;

    const user = await User.findOne({ name });
    const taskDoc = await Task.findOne({ userID: user._id });

    taskDoc.tasks[index].completed = !taskDoc.tasks[index].completed;

    await taskDoc.save();

    res.json(taskDoc);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
module.exports = {f1 , f2};
