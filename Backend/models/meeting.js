import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema(
  {
    title: String,
    start: String,
    end: String,
    employees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], 
    link: String,
    createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
},
  },
  { timestamps: true }
);

export default mongoose.model("Meeting", meetingSchema);