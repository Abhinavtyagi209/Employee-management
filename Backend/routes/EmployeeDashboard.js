const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/task");
const { addTASK , getTask , alltasks } = require("../controller/employee.js");
const auth = require("../middleware/userid.js");   // middleware that reads JWT
const Message = require("../models/message");  // ✅ add notification model
const ExcelJS = require("exceljs");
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



router.get("/downloadTasks", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.userID });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Tasks");

    // Columns
    worksheet.columns = [
      { header: "Title", key: "title", width: 25 },
      { header: "Priority", key: "priority", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Due Date", key: "dueDate", width: 20 },
    ];

    // Rows
    tasks.forEach(task => {
      worksheet.addRow({
        title: task.title,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate
          ? new Date(task.dueDate).toLocaleDateString()
          : "N/A"
      });
    });

    // Response headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=tasks.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error generating Excel" });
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