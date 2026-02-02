import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const notifications = [
  {
    id: 1,
    title: "New task assigned",
    desc: "HR Manager assigned you a task",
    time: "5 mins ago",
    unread: true,
  },
  {
    id: 2,
    title: "Employee joined",
    desc: "Amit Sharma joined Sales Dept",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    title: "Task completed",
    desc: "Task marked as completed",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 4,
    title: "Account updated",
    desc: "Employee profile updated",
    time: "2 days ago",
    unread: false,
  },
];

const NotificationDropdown = ({ isOpen, closeDropdown }) => {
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
        <h3 className="text-sm font-semibold text-gray-900">
          Notifications
        </h3>
        <button className="text-xs text-indigo-600 hover:underline">
          Mark all as read
        </button>
      </div>

      {/* Notifications */}
      <ul className="max-h-95 overflow-y-auto">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={`flex gap-4 px-5 py-4 border-b last:border-b-0 cursor-pointer transition ${
              n.unread ? "bg-indigo-50" : "hover:bg-gray-50"
            }`}
          >
            <span
              className={`mt-2 h-2 w-2 rounded-full ${
                n.unread ? "bg-indigo-600" : "bg-gray-300"
              }`}
            />

            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {n.title}
              </p>
              <p className="text-sm text-gray-600 mt-0.5">
                {n.desc}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {n.time}
              </p>
            </div>

            {!n.unread && (
              <CheckCircle
                size={18}
                className="text-green-500 mt-1"
              />
            )}
          </li>
        ))}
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
