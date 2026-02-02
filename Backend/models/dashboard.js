const mongoose = require("mongoose");

const dashSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    role: {
      type: String,
      required: true,
      default: "Employee"
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Dashboard ||
  mongoose.model("Dashboard", dashSchema);
