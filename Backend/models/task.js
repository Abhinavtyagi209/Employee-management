const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true  
  },
  tasks: {
    type: [String],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);