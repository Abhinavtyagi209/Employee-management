import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import axios from "axios";
import socket from "../../socket2"; // ✅ import socket

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // ✅ Fetch unread count on mount
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/notifications", { withCredentials: true })
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.notifications || [];
        const unread = data.filter((n) => !n.isRead).length;
        setUnreadCount(unread);
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ Increment count on new realtime notification
  useEffect(() => {
    socket.on("newNotification", () => {
      setUnreadCount((prev) => prev + 1);
    });

    return () => socket.off("newNotification");
  }, []);

  // ✅ Reset count when dropdown is opened
  const handleOpen = () => {
    setIsOpen((prev) => !prev);
    if (!isOpen) setUnreadCount(0); // ✅ clear badge when opened
  };

  return (
    <div className="relative">
      <NotificationDropdown
        isOpen={isOpen}
        closeDropdown={() => setIsOpen(false)}
      />

      <button
        onClick={handleOpen}
        className="relative p-2 rounded-full hover:bg-gray-100"
      >
        <Bell size={26} />

        {/* ✅ Dynamic Badge */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default NotificationBell;