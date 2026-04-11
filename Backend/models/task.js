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
      },
      assignedTo: {
        type: String,
        required: true
      },

      deadline: {
        type: Date,
        required: false  // set to true if deadline is mandatory
      }

      // ✅ OPTIONAL (better approach 👇)
      // assignedTo: {
      //   type: mongoose.Schema.Types.ObjectId,
      //   ref: "User"
      // }

    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Tasknew", taskSchema);