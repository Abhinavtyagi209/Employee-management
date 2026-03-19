import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema(
  {
    title: String,
    start: String,
    end: String,
    employees: [String],
    link: String,
  },
  { timestamps: true }
);

export default mongoose.model("Meeting", meetingSchema);