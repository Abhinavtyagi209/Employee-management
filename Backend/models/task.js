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
        type: String, // simple approach (name)
        required: true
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