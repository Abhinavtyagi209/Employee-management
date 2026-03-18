const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true  
  },

  tasks: [
    {
      title: {
        type: String,
        required: true
      },
      priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium"
      }
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Task11", taskSchema);