import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import socket from "../../socket2";

const NotificationDropdown = ({ isOpen, closeDropdown }) => {
  const [notifications, setNotifications] = useState([]);

  // ✅ Connect socket + join room
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.id) {
      // ✅ join now if already connected
      if (socket.connected) {
        socket.emit("join", user.id);
        console.log("✅ Joined room instantly:", user.id);
      }

      // ✅ also join whenever socket connects/reconnects
      socket.on("connect", () => {
        socket.emit("join", user.id);
        console.log("✅ Joined room on connect:", user.id);
      });
    }

    return () => {
      socket.off("connect");
    };
  }, []);

  // ✅ Listen for real-time notifications
  useEffect(() => {
    socket.on("newNotification", (data) => {
      console.log("🔥 Real-time notification:", data);
      setNotifications((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("newNotification");
    };
  }, []);

  // ✅ Fetch notifications from DB
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/notifications", {
        withCredentials: true,
      });

      const data = res.data;

      if (Array.isArray(data)) {
        setNotifications(data);
      } else if (Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
      } else {
        setNotifications([]);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setNotifications([]);
    }
  };

  useEffect(() => {
    if (isOpen) fetchNotifications();
  }, [isOpen]);

  // ✅ Mark single as read
  const markAsRead = async (id) => {
    try {
      await axios.put(
        `http://localhost:3000/api/notifications/${id}/read`,
        {},
        { withCredentials: true }
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Mark all as read
  const markAllAsRead = async () => {
    try {
      await Promise.all(
        notifications.map((n) =>
          !n.isRead
            ? axios.put(
                `http://localhost:3000/api/notifications/${n._id}/read`,
                {},
                { withCredentials: true }
              )
            : null
        )
      );
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className={`
        absolute right-0 top-full mt-3 w-115
        bg-white rounded-xl border border-gray-200 shadow-xl z-50
        transform transition-all duration-300 ease-out origin-top
        ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-3 scale-95 pointer-events-none"
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b">
        <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
        <button
          onClick={markAllAsRead}
          className="text-xs text-indigo-600 hover:underline"
        >
          Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <ul className="max-h-95 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No notifications</p>
        ) : (
          notifications.map((n) => (
            <li
              key={n._id}
              onClick={() => !n.isRead && markAsRead(n._id)}
              className={`flex gap-4 px-5 py-4 border-b last:border-b-0 cursor-pointer transition ${
                !n.isRead ? "bg-indigo-50" : "hover:bg-gray-50"
              }`}
            >
              <span
                className={`mt-2 h-2 w-2 rounded-full flex-shrink-0 ${
                  !n.isRead ? "bg-indigo-600" : "bg-gray-300"
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{n.title}</p>
                <p className="text-sm text-gray-600 mt-0.5">{n.desc}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {n.createdAt ? new Date(n.createdAt).toLocaleString() : ""}
                </p>
              </div>
              {n.isRead && (
                <CheckCircle size={18} className="text-green-500 mt-1" />
              )}
            </li>
          ))
        )}
      </ul>

      {/* Footer */}
      <div className="px-5 py-3 border-t text-center">
        <Link
          to="/dashboard/notifications"
          onClick={closeDropdown}
          className="text-sm text-indigo-600 hover:underline"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;