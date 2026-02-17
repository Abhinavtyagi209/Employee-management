import React from "react";
import { Outlet } from "react-router-dom";
import EmployeeSidebar from "./EmployeeSidebar";
import EmployeeDashboardHeader from "./EmployeeDashboardHeader";

const EmployeeDashboardLayout = () => {
    return (
        <div className="flex h-screen bg-gray-100">
            
            {/* Sidebar */}
            <EmployeeSidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-y-auto">

                <div className="w-full">
                    <EmployeeDashboardHeader />
                </div>

                {/* Page Content */}
                <div className="flex-1 p-6 space-y-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboardLayout;