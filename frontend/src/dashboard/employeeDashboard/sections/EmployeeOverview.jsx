import React, { useEffect, useState } from "react";
import {
    ClipboardList,
    Hourglass,
    CheckCircle2,
    MessageSquare
} from "lucide-react";
import { Link } from "react-router-dom";

const EmployeeOverview = () => {
    const [tasks, setTasks] = useState([]);

    // Load tasks from localStorage
    useEffect(() => {
        const storedTasks =
            JSON.parse(localStorage.getItem("tasks")) || [];
        setTasks(storedTasks);
    }, []);

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
        (t) => t.status === "Completed"
    ).length;
    const pendingTasks = tasks.filter(
        (t) => t.status !== "Completed"
    ).length;

    const completionPercent =
        totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100);

    const pendingPercent = 100 - completionPercent;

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

                <Link to="/employee/dashboard/tasks?filter=all"
                className="group relative rounded-2xl bg-blue-300 border border-blue-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-x">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <ClipboardList size={28} className="text-blue-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Assigned Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {totalTasks}
                    </p>
                </Link>

                <Link to="/employee/dashboard/tasks?filter=pending"
                    className="group relative rounded-2xl bg-green-300 border border-green-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-x">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <Hourglass size={28} className="text-green-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Pending Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {pendingTasks}
                    </p>
                </Link>

                <Link to="/employee/dashboard/tasks?filter=completed"
                    className="group relative rounded-2xl bg-yellow-300 border border-yellow-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-x">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <CheckCircle2 size={28} className="text-yellow-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Completed Tasks</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {completedTasks}
                    </p>
                </Link>

                <Link to="/employee/dashboard/messages"
                    className="group relative rounded-2xl bg-rose-300 border border-rose-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-x">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-rose-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <MessageSquare size={28} className="text-rose-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">Unread Messages</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                </Link>
            </div>

            {/* Dashboard Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Performance Metrics */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Performance Metrics
                        </h2>
                        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            This week
                        </span>
                    </div>

                    <ul className="space-y-6">
                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Tasks Completed</span>
                                <span className="text-green-600">
                                    {completedTasks} / {totalTasks}
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-green-500 h-2 rounded-full transition-all duration-700"
                                    style={{ width: `${completionPercent}%` }}
                                ></div>
                            </div>
                        </li>

                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Pending Tasks</span>
                                <span className="text-yellow-600">
                                    {pendingTasks}
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-yellow-500 h-2 rounded-full transition-all duration-700"
                                    style={{ width: `${pendingPercent}%` }}
                                ></div>
                            </div>
                        </li>

                        <li className="space-y-2">
                            <div className="flex justify-between text-sm font-medium text-gray-700">
                                <span>Efficiency</span>
                                <span className="text-indigo-600">
                                    {completionPercent}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-indigo-500 h-2 rounded-full transition-all duration-700"
                                    style={{ width: `${completionPercent}%` }}
                                ></div>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Attendance & Leave (UNCHANGED) */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-md">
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
                        <div className="pt-3">
                            <p className="text-xs text-gray-500 mb-2">Attendance Rate</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full w-[91%]"></div>
                            </div>
                        </div>
                    </ul>
                </div>

                {/* Today's Tasks (UNCHANGED DESIGN) */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Today’s Tasks
                        </h2>
                        <Link to="/employee/dashboard/tasks"
                            className="text-sm text-indigo-600 font-medium hover:text-indigo-700 hover:underline transition">
                            View all
                        </Link>
                    </div>

                    <ul className="space-y-4">
                        {tasks.slice(0, 3).map(task => (
                            <li
                                key={task.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border-l-4 border-indigo-500 hover:shadow-md transition">
                                <span className="text-gray-900 font-medium">
                                    {task.title}
                                </span>
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-700">
                                    {task.priority}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

        </section>
    );
};

export default EmployeeOverview;
