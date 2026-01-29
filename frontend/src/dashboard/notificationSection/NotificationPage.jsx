import { CheckCircle, Bell } from "lucide-react";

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

const NotificationsPage = () => {
  return (
    <section className="bg-white rounded-xl shadow-md p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell className="text-indigo-600" size={26} />
          <h1 className="text-2xl font-bold text-gray-900">
            Notifications
          </h1>
        </div>

        <button className="text-sm text-indigo-600 hover:underline">
          Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex gap-4 p-5 rounded-lg border cursor-pointer transition ${
              n.unread
                ? "bg-indigo-50 border-indigo-200"
                : "bg-white hover:bg-gray-50"
            }`}
          >
            {/* Dot */}
            <span
              className={`mt-2 h-2.5 w-2.5 rounded-full ${
                n.unread ? "bg-indigo-600" : "bg-gray-300"
              }`}
            />

            {/* Content */}
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">
                {n.title}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {n.desc}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                {n.time}
              </p>
            </div>

            {/* Status icon */}
            {!n.unread && (
              <CheckCircle
                size={20}
                className="text-green-500 mt-1"
              />
            )}
          </div>
        ))}
      </div>

    </section>
  );
};

export default NotificationsPage;
