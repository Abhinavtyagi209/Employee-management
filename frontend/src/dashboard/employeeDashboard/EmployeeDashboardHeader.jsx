import React from "react";
import { Search, LogOut } from "lucide-react";
import NotificationBell from "../notificationSection/NotificationBell";


const DashboardHeader = () => {
  return (
    <div className="flex items-center justify-between bg-white p-5 shadow-sm rounded-sm">

      <div className="relative w-60">
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search tasks, messages..."
          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none"
        />
      </div>

      <div className="flex items-center space-x-3">

        <NotificationBell />

        <button className="bg-red-500 text-white font-medium px-4 py-2 rounded hover:bg-red-600 transition flex items-center gap-2">
          <LogOut size={16} />
          Logout
        </button>

      </div>
    </div>
  );
};

export default DashboardHeader;