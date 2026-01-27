import { Link } from "react-router-dom";
import {
  Home,
  Users,
  Key,
  ListChecks,
  Settings,
  ChevronRight,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-300 shadow-md">
      
      {/* Header */}
      <div className="px-6 py-6 border-b border-gray-300">
        <h2 className="text-2xl font-extrabold text-indigo-600">
          Dashboard
        </h2>
      </div>

      {/* Links */}
      <nav className="mt-4 px-3 space-y-2 text-[15px] font-medium text-gray-800">

        <Link
          to="/dashboard"
          className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-50 transition"
        >
          <div className="flex items-center gap-3">
            <Home size={20} className="text-gray-700" />
            Overview
          </div>
          <ChevronRight size={18} className="text-gray-500 group-hover:text-indigo-600" />
        </Link>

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
