import Notification from "../models/notifications.js";
import { io } from "../server.js"; // ✅ import socket

// CREATE NOTIFICATION + REALTIME
export const createNotification = async ({ title, desc, user, type }) => {
  try {
    const notification = await Notification.create({ title, desc, user, type });

    // ✅ Room = userId string (works because client does socket.join(userId))
    io.to(user.toString()).emit("newNotification", notification);

  } catch (err) {
    console.log("Notification Error:", err);
  }
};

// GET USER NOTIFICATIONS
export const getNotifications = async (req, res) => {
  try {
    const userId = req.userID;

    const notifications = await Notification.find({ user: userId })
      .sort({ createdAt: -1 });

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