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
} from "lucide-react";

function Sidebar() {
  const [taskMenuOpen, setTaskMenuOpen] = useState(false);

  const toggleTaskMenu = () => {
    setTaskMenuOpen(!taskMenuOpen);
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
          to="/dashboard"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Home size={20} className="text-gray-700" />
            Overview
          </div>
          <ChevronRight
            size={18}
            className="text-gray-500 group-hover:text-indigo-600"
          />
        </Link>

        {/* Task Management Parent */}
        <div>
          <button
            onClick={toggleTaskMenu}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-indigo-50 transition text-gray-700 font-medium"
          >
            <div className="flex items-center gap-3">
              <BookCheck size={20} className="text-gray-700" />
              Task Management
            </div>
            <ChevronRight
              size={18}
              className={`text-gray-500 transition-transform ${
                taskMenuOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          {/* Collapsible Child Links */}
          {taskMenuOpen && (
            <div className="flex flex-col ml-8 mt-1 space-y-1">
              <Link
                to="/dashboard/tasks/assign"
                className="px-3 py-2 rounded hover:bg-indigo-50 transition text-gray-700"
              >
                Assign Task
              </Link>
              <Link
                to="/dashboard/tasks/list"
                className="px-3 py-2 rounded hover:bg-indigo-50 transition text-gray-700"
              >
                Task List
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
            <Users size={20} className="text-gray-700" />
            Employees
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* Roles */}
        <Link
          to="/dashboard/roles"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Key size={20} className="text-gray-700" />
            Roles & Permissions
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* Activity */}
        <Link
          to="/dashboard/activity"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <ListChecks size={20} className="text-gray-700" />
            Activity Log
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

        {/* Settings */}
        <Link
          to="/dashboard/settings"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Settings size={20} className="text-gray-700" />
            Settings
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

      </nav>
    </aside>
  );
}

export default Sidebar;
