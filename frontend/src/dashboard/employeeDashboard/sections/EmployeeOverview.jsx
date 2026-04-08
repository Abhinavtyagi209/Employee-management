import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ClipboardList,
  Hourglass,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

const EmployeeOverview = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/emp/getTasks",
        { withCredentials: true }
      );
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.log("Error fetching tasks:", err);
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const completionPercent =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const pendingPercent = 100 - completionPercent;

  return (
    <section className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl shadow-lg p-8">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Employee Overview
        </h1>
        <p className="text-gray-600 mt-2">
          Your daily work summary at a glance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-12">

        <Link to="/employee/dashboard/tasks?filter=all"
          className="group rounded-2xl bg-blue-300 border border-blue-100 p-6 hover:-translate-y-2 hover:shadow-xl transition">
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-200 mb-4">
            <ClipboardList size={28} className="text-blue-700" />
          </div>
          <p className="text-sm text-gray-600">Assigned Tasks</p>
          <p className="text-3xl font-bold">{totalTasks}</p>
        </Link>

        <Link to="/employee/dashboard/tasks?filter=pending"
          className="group rounded-2xl bg-yellow-300 border border-yellow-100 p-6 hover:-translate-y-2 hover:shadow-xl transition">
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-200 mb-4">
            <Hourglass size={28} className="text-yellow-700" />
          </div>
          <p className="text-sm text-gray-600">Pending Tasks</p>
          <p className="text-3xl font-bold">{pendingTasks}</p>
        </Link>

        <Link to="/employee/dashboard/tasks?filter=completed"
          className="group rounded-2xl bg-green-300 border border-green-100 p-6 hover:-translate-y-2 hover:shadow-xl transition">
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-200 mb-4">
            <CheckCircle2 size={28} className="text-green-700" />
          </div>
          <p className="text-sm text-gray-600">Completed Tasks</p>
          <p className="text-3xl font-bold">{completedTasks}</p>
        </Link>

        <Link to="/employee/dashboard/messages"
          className="group rounded-2xl bg-purple-300 border border-purple-100 p-6 hover:-translate-y-2 hover:shadow-xl transition">
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-200 mb-4">
            <MessageSquare size={28} className="text-purple-700" />
          </div>
          <p className="text-sm text-gray-600">Unread Messages</p>
          <p className="text-3xl font-bold">3</p>
        </Link>
      </div>

      {/* Performance + Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Performance Metrics */}
        <div className="bg-white rounded-2xl border-none p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <h2 className="text-lg font-semibold mb-6">Performance Metrics</h2>

          <div className="space-y-6">

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Tasks Completed</span>
                <span>{completedTasks}/{totalTasks}</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${completionPercent}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Pending Tasks</span>
                <span>{pendingTasks}</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full">
                <div
                  className="bg-yellow-500 h-2 rounded-full transition-all"
                  style={{ width: `${pendingPercent}%` }}
                ></div>
              </div>
            </div>

          </div>
        </div>

        {/* Attendance */}
        <div className="bg-white rounded-2xl border-none p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <h2 className="text-lg font-semibold mb-6">Attendance & Leave</h2>

          <ul className="space-y-4 text-sm">
            <li className="flex justify-between">
              <span>Present Days</span>
              <span className="text-green-600">20</span>
            </li>
            <li className="flex justify-between">
              <span>Absent Days</span>
              <span className="text-red-500">2</span>
            </li>
            <li className="flex justify-between">
              <span>Pending Leave</span>
              <span className="text-yellow-600">1</span>
            </li>
          </ul>
        </div>

        {/* Today's Tasks */}
        <div className="bg-white rounded-2xl border-none shadow-lg p-6 lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Today’s Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-gray-600">No tasks assigned</p>
          ) : (
            <ul className="space-y-4">
              {tasks.slice(0, 3).map((task, index) => (
                <li
                  key={index}
                  className="flex justify-between p-4 rounded-xl bg-gray-50 border-l-4 border-indigo-500">
                  <span className="font-medium">{task.title}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
                    {task.completed ? "Done" : "Pending"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </section>
  );
};

export default EmployeeOverview;