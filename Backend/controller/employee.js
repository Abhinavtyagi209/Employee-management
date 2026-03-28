const express = require("express");
const router = express.Router();
const Task = require("../models/task");
const User = require("../models/User");
 

const addTASK = async (req, res) => {
 try {
   const { title, description, assignedTo } = req.body;
    const userID = req.userID ;
    console.log("User ID from request:", userID);   
    const taskDoc = await Task.findOne({ userID :userID });
    console.log("Fetched task document:", taskDoc);
     const notification = await Notification.create({
      title: "New Task Assigned",
      desc: `You have been assigned a new task: ${title}`,
      user: assignedTo,       
      type: "task",
    });
    console.log("your notifications is" , notification)
    res.json({
      tasks: taskDoc?.tasks || []
    });

   
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

const getTask = async (req, res) => {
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



const alltasks = async (req,res) =>{
  try {
    const alltask = []
    const tasks = await Task.find();
    console.log("Fetched all tasks:", tasks);
    for(let i=0;i<tasks.length;i++){
      for(let j = 0 ; j<tasks[i].tasks.length ; j++)
      { 
       const t = {title : tasks[i].tasks[j].title , priority : tasks[i].tasks[j].priority};
       alltask.push(t); 
      }}
      console.log(alltask); 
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
}
module.exports = {addTASK, getTask , alltasks};
