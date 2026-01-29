import React from "react";
import DashboardHeader from "./DashboardHeader";
import Overview from "./sections/Overview";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import ChatBot from "./chatbotSection/chatBot";

function DashboardLayout() {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-y-auto">

        {/* Header */}
        <div className="w-full">
          <DashboardHeader />
        </div>

        {/* Body content */}
        <main className="flex-1 p-6 space-y-8">

          {/* Other route content */}
          <Outlet />
          <ChatBot />

        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
