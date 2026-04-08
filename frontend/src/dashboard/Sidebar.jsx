import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Users,
  Key,
  ListChecks,
  Settings,
  ChevronRight,
  BookCheck,
  Briefcase,
  MessageSquare,
  Calendar,
  Video,
  User,
  MessageCircle
} from "lucide-react";

function Sidebar() {
  const [taskMenuOpen, setTaskMenuOpen] = useState(false);
  const [jobMenuOpen, setJobMenuOpen] = useState(false);

  const toggleTaskMenu = () => {
    setTaskMenuOpen(!taskMenuOpen);
  };

  const toggleJobMenu = () => {
    setJobMenuOpen(!jobMenuOpen);
  };

  const [meetingMenuOpen, setMeetingMenuOpen] = useState(false);

  const toggleMeetingMenu = () => {
    setMeetingMenuOpen(!meetingMenuOpen);
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-300 shadow-md">

      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-300">
        <h2 className="text-2xl font-extrabold text-indigo-600">
          Dashboard
        </h2>
      </div>

      <nav className="mt-4 px-3 space-y-2 text-[15px] font-medium text-gray-800">

        {/* Overview */} 
        <Link
          to="/dashboard"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Home size={20} />
            Overview
          </div>
          <ChevronRight size={18} />
        </Link>

        {/* Task Management */}
        <div>
          <button
            onClick={toggleTaskMenu}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            <div className="flex items-center gap-3">
              <BookCheck size={20} />
              Task Management
            </div>
            <ChevronRight
              size={18}
              className={`transition-transform ${taskMenuOpen ? "rotate-90" : ""
                }`}
            />
          </button>

          {taskMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/dashboard/tasks/assign"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                Assign Task
              </Link>
              <Link
                to="/dashboard/tasks/list"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                Task List
              </Link>
            </div>
          )}
        </div>

        {/* Job Section (NEW) */}
        <div>
          <button
            onClick={toggleJobMenu}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
          >
            <div className="flex items-center gap-3">
              <Briefcase size={20} />
              Jobs
            </div>
            <ChevronRight
              size={18}
              className={`transition-transform ${jobMenuOpen ? "rotate-90" : ""
                }`}
            />
          </button>

          {jobMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/dashboard/jobs/create"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                Create Job
              </Link>
              <Link
                to="/dashboard/jobs/applications"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                View Applications
              </Link>
            </div>
          )}
        </div>

        {/* Employees */}
        <Link
          to="/dashboard/employees"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Users size={20} />
            Employees
          </div>
          <ChevronRight size={18} />
        </Link>

        <Link
          to="/dashboard/messages"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <MessageSquare size={20} />
            Messages
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        <Link
          to="/dashboard/calendar"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Calendar size={20} />
            Calendar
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
              className={`transition-transform ${meetingMenuOpen ? "rotate-90" : ""
                }`}
            />
          </button>

          {meetingMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/dashboard/meetings/create"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                Create Meeting
              </Link>

              <Link
                to="/dashboard/meetings/view"
                className="px-3 py-2 rounded hover:bg-indigo-50"
              >
                View Meetings
              </Link>
            </div>
          )}
        </div>

        {/* Roles */}
        <Link
          to="/dashboard/roles"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Key size={20} />
            Roles & Permissions
          </div>
          <ChevronRight size={18} />
        </Link>

        {/* Activity */}
        <Link
          to="/dashboard/activity"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <ListChecks size={20} />
            Activity Log
          </div>
          <ChevronRight size={18} />
        </Link>

        <Link
          to="/dashboard/profile"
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
          to="/dashboard/settings"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Settings size={20} />
            Settings
          </div>
          <ChevronRight size={18} />
        </Link>

        {/* employee feedback */}
        <Link
          to="/dashboard/feedback"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <MessageCircle size={20} />
            Feedbacks
          </div>
          <ChevronRight size={18} />
        </Link>

      </nav>
    </aside>
  );
}

export default Sidebar;