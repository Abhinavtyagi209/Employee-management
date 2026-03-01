import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  ClipboardList,
  Hourglass,
  CheckCircle2,
  MessageSquare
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
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const pendingTaskList = tasks.filter(t => !t.completed);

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

      {/* Stats Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-12">

        {/* Assigned Tasks */}
        <Link
          to="/employee/dashboard/tasks?filter=all"
          className="group relative rounded-2xl bg-indigo-300 border border-indigo-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-200 mb-4">
            <ClipboardList size={28} className="text-indigo-700" />
          </div>
          <p className="text-sm font-medium text-gray-600">Assigned Tasks</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {totalTasks}
          </p>
        </Link>

        {/* Pending Tasks */}
        <Link
          to="/employee/dashboard/tasks?filter=pending"
          className="group relative rounded-2xl bg-yellow-300 border border-yellow-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-200 mb-4">
            <Hourglass size={28} className="text-yellow-700" />
          </div>

          <p className="text-sm font-medium text-gray-600">Pending Tasks</p>

          <p className="text-3xl font-bold text-gray-900 mt-1">
            {pendingTasks}
          </p>

          {/* Pending Task Titles */}
          <div className="mt-3 max-h-24 overflow-y-auto space-y-1">
            {pendingTaskList.length === 0 ? (
              <p className="text-sm text-gray-700">
                No pending tasks
              </p>
            ) : (
              pendingTaskList.map((t, i) => (
                <p key={i} className="text-sm text-gray-800 truncate">
                  • {t.title}
                </p>
              ))
            )}
          </div>
        </Link>

        {/* Completed Tasks */}
        <Link
          to="/employee/dashboard/tasks?filter=completed"
          className="group relative rounded-2xl bg-green-300 border border-green-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-200 mb-4">
            <CheckCircle2 size={28} className="text-green-700" />
          </div>
          <p className="text-sm font-medium text-gray-600">Completed Tasks</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">
            {completedTasks}
          </p>
        </Link>

        {/* Messages */}
        <Link
          to="/employee/dashboard/messages"
          className="group relative rounded-2xl bg-purple-300 border border-purple-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-200 mb-4">
            <MessageSquare size={28} className="text-purple-700" />
          </div>
          <p className="text-sm font-medium text-gray-600">Unread Messages</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
        </Link>
      </div>

      {/* Today's Tasks */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Today’s Tasks
          </h2>
        </div>

        <ul className="space-y-4">
          {tasks.length === 0 ? (
            <p className="text-gray-600">No tasks assigned</p>
          ) : (
            tasks.map((t, i) => (
              <li
                key={i}
                className={`flex items-center justify-between p-4 rounded-xl border-l-4 ${
                  t.completed
                    ? "bg-green-50 border-green-400"
                    : "bg-yellow-50 border-yellow-400"
                }`}
              >
                <span className="text-gray-900 font-medium">
                  {t.title}
                </span>

                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    t.completed
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {t.completed ? "Done" : "Pending"}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
};

export default EmployeeOverview;