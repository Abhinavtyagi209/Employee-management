import React from "react";
import { ClipboardList, Hourglass, CheckCircle2, MessageSquare, Clock, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const EmployeeOverview = () => {
    return (
        <section className="bg-liner-to-br from-slate-50 to-gray-100 rounded-xl shadow-lg p-8">

            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    Employee Overview
                </h1>
                <p className="text-gray-600 mt-2">
                    Your daily work summary at a glance
                </p>
            </div>

            {/* Stats Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-12">

                {/* Assigned Tasks */}
                <Link to="/employee/dashboard/tasks?filter=all"
                    className="group relative rounded-2xl bg-indigo-300 border border-indigo-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-200 mb-4 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <ClipboardList size={28} className="text-indigo-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Assigned Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">7</p>
                </Link>

                {/* Pending Tasks */}
                <Link to="/employee/dashboard/tasks?filter=pending"
                    className="group relative rounded-2xl bg-yellow-300 border border-yellow-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-200 mb-4 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <Hourglass size={28} className="text-yellow-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                </Link>

                {/* Completed Tasks */}
                <Link to="/employee/dashboard/tasks?filter=completed"
                    className="group relative rounded-2xl bg-green-300 border border-green-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-200 mb-4 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <CheckCircle2 size={28} className="text-green-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Completed Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">4</p>
                </Link>

                {/* Unread Messages */}
                <Link to="/employee/dashboard/messages"
                    className="group relative rounded-2xl bg-purple-300 border border-purple-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-200 mb-4 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <MessageSquare size={28} className="text-purple-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Unread Messages</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                </Link>
            </div>

            {/* Employee Dashboard Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Performance Metrics */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Performance Metrics
                        </h2>
                        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            This week
                        </span>
                    </div>

                    <ul className="space-y-6">

                        {/* Completed */}
                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Tasks Completed</span>
                                <span className="text-green-600">7 / 12</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full w-[58%] transition-all duration-700"></div>
                            </div>
                        </li>

                        {/* Pending */}
                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Pending Tasks</span>
                                <span className="text-yellow-600">5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-yellow-500 h-2 rounded-full w-[40%] transition-all duration-700"></div>
                            </div>
                        </li>

                        {/* Efficiency */}
                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Efficiency</span>
                                <span className="text-indigo-600">83%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-indigo-500 h-2 rounded-full w-[83%] transition-all duration-700"></div>
                            </div>
                        </li>

                    </ul>
                </div>

                {/* Attendance & Leave */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Attendance & Leave
                        </h2>
                        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            Current month
                        </span>
                    </div>

                    <ul className="space-y-6">

                        <li className="flex justify-between text-sm font-medium">
                            <span className="text-gray-700">Present Days</span>
                            <span className="text-green-600">20</span>
                        </li>

                        <li className="flex justify-between text-sm font-medium">
                            <span className="text-gray-700">Absent Days</span>
                            <span className="text-red-500">2</span>
                        </li>

                        <li className="flex justify-between text-sm font-medium">
                            <span className="text-gray-700">Pending Leave</span>
                            <span className="text-yellow-600">1</span>
                        </li>

                        {/* Attendance Percentage Bar */}
                        <div className="pt-3">
                            <p className="text-xs text-gray-500 mb-2">Attendance Rate</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full w-[91%] transition-all duration-700"></div>
                            </div>
                        </div>

                    </ul>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Today’s Tasks</h2>
                        <Link to="/employee/dashboard/tasks"
                            className="text-sm text-indigo-600 font-medium hover:text-indigo-700 hover:underline transition">
                            View all
                        </Link>
                    </div>

                    <ul className="space-y-4">
                        <li className="flex items-center justify-between p-4 rounded-xl bg-red-50 border-l-4 border-red-500 hover:shadow-md transition">
                            <span className="text-gray-900 font-medium">Fix login bug</span>
                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                                High
                            </span>
                        </li>
                        <li className="flex items-center justify-between p-4 rounded-xl bg-yellow-50 border-l-4 border-yellow-400 hover:shadow-md transition">
                            <span className="text-gray-900 font-medium">Update profile UI</span>
                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                                Medium
                            </span>
                        </li>
                        <li className="flex items-center justify-between p-4 rounded-xl bg-green-50 border-l-4 border-green-400 hover:shadow-md transition">
                            <span className="text-gray-900 font-medium">Team meeting</span>
                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                                Low
                            </span>
                        </li>
                    </ul>
                </div>

            </div>

        </section>
    );
};

export default EmployeeOverview;
