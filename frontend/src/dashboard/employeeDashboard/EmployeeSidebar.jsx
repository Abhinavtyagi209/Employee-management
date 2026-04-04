import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  MessageSquare,
  User,
  Settings,
  ChevronRight,
  BookCheck,
  Video
} from "lucide-react";

function EmployeeSidebar() {
  const [taskMenuOpen, setTaskMenuOpen] = useState(false);
  const [meetingMenuOpen, setMeetingMenuOpen] = useState(false);

  const toggleTaskMenu = () => {
    setTaskMenuOpen(!taskMenuOpen);
  };

  const toggleMeetingMenu = () => {
    setMeetingMenuOpen(!meetingMenuOpen);
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-300 shadow-md">
      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-300">
        <h2 className="text-2xl font-extrabold text-indigo-600">Dashboard</h2>
      </div>

      {/* Links */}
      <nav className="mt-4 px-3 space-y-2 text-[15px] font-medium text-gray-800">

        {/* Overview */}
        <Link
          to="/employee/dashboard"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Home size={20} />
            Overview
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* My Tasks */}
        <div>
          <button
            onClick={toggleTaskMenu}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            <div className="flex items-center gap-3">
              <BookCheck size={20} />
              My Tasks
            </div>
            <ChevronRight
              size={18}
              className={`text-gray-500 transition-transform ${
                taskMenuOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          {taskMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/employee/dashboard/tasks"
                className="px-3 py-2 rounded hover:bg-indigo-50 transition"
              >
                Task List
              </Link>
            </div>
          )}
        </div>

        {/* Messages */}
        <Link
          to="/employee/dashboard/messages"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <MessageSquare size={20} />
            Messages
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* Meetings */}
        <div>
          <button
            onClick={toggleMeetingMenu}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            <div className="flex items-center gap-3">
              <Video size={20} />
              Meetings
            </div>
            <ChevronRight
              size={18}
              className={`text-gray-500 transition-transform ${
                meetingMenuOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          {meetingMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/employee/dashboard/meetings/create"
                className="px-3 py-2 rounded hover:bg-indigo-50 transition"
              >
                Create Meeting
              </Link>

              <Link
                to="/employee/dashboard/meetings/view"
                className="px-3 py-2 rounded hover:bg-indigo-50 transition"
              >
                View Meetings
              </Link>
            </div>
          )}
        </div>

        {/* Profile */}
        <Link
          to="/employee/dashboard/profile"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <User size={20} />
            My Profile
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* Settings */}
        <Link
          to="/employee/dashboard/settings"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Settings size={20} />
            Settings
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* feedback */}
        <Link
          to="/employee/dashboard/feedback"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <MessageSquare size={20} />
            Feedback
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

      </nav>
    </aside>
  );
}

export default EmployeeSidebar;