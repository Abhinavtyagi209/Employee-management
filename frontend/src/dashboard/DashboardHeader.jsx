import React from "react";
import {
  CirclePlus,
  Search,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import NotificationBell from "./notificationSection/NotificationBell";


const DashboardHeader = () => {
  return (
    <div className="flex items-center justify-end bg-white p-5 shadow-sm rounded-sm">

      {/* Actions */}
      <div className="flex items-center space-x-3">

        <NotificationBell />

        {/* Logout */}
        <button className="bg-red-500 text-white font-medium px-4 py-2 rounded hover:bg-red-600 transition flex items-center gap-2">
          <LogOut size={16} />
          Logout
        </button>

      </div>
    </div>
  );
};

export default DashboardHeader;