import Notification from "../models/notifications.js";

// CREATE NOTIFICATION (internal use)
export const createNotification = async ({ title, desc, user, type }) => {
  try {
    await Notification.create({ title, desc, user, type });
  } catch (err) {
    console.log("Notification Error:", err);
  }
};
// GET USER NOTIFICATIONS
export const getNotifications = async (req, res) => {
  try {
    console.log("getNotifications called. User from auth:", req.userID);    
    const userId = req.userID;

    const notifications = await Notification.find({ user: userId }).sort({ createdAt: -1 });
    console.log("Fetched notifications:", notifications);   
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// MARK AS READ

export const markAsRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, {
      isRead: true,
    });
    res.json({ message: "Marked as read" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};