import Meeting from "../models/meeting.js";

export const CreateMeeting = async (req, res) => {
  try {
    console.log("meeting came");
    const { title, start, end, employees, link } = req.body;

    const meeting = new Meeting({ title, start, end, employees, link });

    await meeting.save();
    console.log(meeting);
    res.status(201).json({ message: "Meeting created", meeting });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const GetMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find().sort({ createdAt: -1 });
    res.json(meetings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};