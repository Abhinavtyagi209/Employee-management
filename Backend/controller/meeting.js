import Meeting from "../models/meeting.js";
import Employee from "../models/User.js"; // your Employee model

// ✅ CREATE MEETING
export const CreateMeeting = async (req, res) => {
  try {
    const { title, start, end, employees, link } = req.body;
     console.log("Received data:", { title, start, end, employees, link }); // Debug log
    // ✅ Validation
    if (!title || !start || !end || !employees || employees.length === 0) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (start >= end) {
      return res.status(400).json({ error: "End time must be greater than start time" });
    }

    const employeeDocs = await Employee.find({ _id: { $in: employees } });
if (employeeDocs.length !== employees.length) {
  return res.status(400).json({ error: "Some employees not found" });
}
console.log("Employee documents found:", employeeDocs); // Debug log
const employeeIds = employeeDocs.map(emp => emp._id);

    // ✅ Create meeting
    const meeting = new Meeting({
      title,
      start,
      end,
      employees: employeeIds,
      link,
    });

    await meeting.save();

    // ✅ Populate before sending response
    const populatedMeeting = await meeting.populate("employees", "name email");

    res.status(201).json({
      message: "Meeting created",
      meeting: populatedMeeting,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ GET ALL MEETINGS
export const GetMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find()
      .populate("employees", "name email")
      .sort({ createdAt: -1 });

    res.json(meetings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};