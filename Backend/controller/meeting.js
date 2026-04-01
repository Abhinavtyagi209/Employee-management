import Meeting from "../models/meeting.js";
import Employee from "../models/User.js";
import { createNotification } from "./notification.js"; // ✅ add
import auth from "../middleware/userid.js"; 
// ✅ CREATE MEETING
export const CreateMeeting = async (req, res) => {
  try {
    console.log("CreateMeeting called. User from auth:", req.userID); 

    const { title, start, end, employees, link } = req.body;
    const userid = req.userID;

    console.log("Creating meeting. UserID from auth:", userid);

    const meeting = new Meeting({
      title,
      start,  
      end,
      employees,
      link,
      createdBy: userid,
    });

    await meeting.save();

    const populatedMeeting = await meeting.populate("employees createdBy");

    // 🔥 ADD NOTIFICATIONS HERE
    try {
      // Notify all participants
      for (let empId of employees) {
       const a =  await createNotification({
          title: "New Meeting Scheduled",
          desc: `You have been added to meeting: ${title}`,
          user: empId,
          type: "meeting",
        });
        console.log("Notification created for employee:", empId, a);
      }

      // (Optional) notify creator also
      await createNotification({
        title: "Meeting Created",
        desc: `You scheduled a meeting: ${title}`,
        user: userid,
        type: "meeting",
      });

    } catch (notifyErr) {
      console.log("Notification Error:", notifyErr);
    }

    res.status(201).json({
      message: "Meeting created",
      meeting: populatedMeeting,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ GET ALL MEETINGS
export const GetMeetings = async (req, res) => {
  try {
    console.log("GetMeetings called. User from auth:", req.userID);

    const userId = req.userID;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: No user ID" });
    }

    const meetings = await Meeting.find({
      $or: [
        { createdBy: userId },
        { employees: userId },
      ],
    })
      .populate("employees", "name email")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    // ✅ ADD BOOLEAN HERE
    const updatedMeetings = meetings.map((meeting) => {
      const isCreator =
        meeting.createdBy?._id.toString() === userId;

      return {
        ...meeting._doc,
        canEdit: isCreator,
        canDelete: isCreator, // optional
      };
    });

    console.log("Final Meetings with permissions:", updatedMeetings);

    res.json(updatedMeetings);

  } catch (err) {
    console.error("ERROR IN GetMeetings:", err);
    res.status(500).json({ error: err.message });
  }
};