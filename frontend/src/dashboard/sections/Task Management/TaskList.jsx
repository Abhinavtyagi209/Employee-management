import React, { useState } from "react";
import { ClipboardList } from "lucide-react";

const TaskList = () => {
  const [currentUserRole, setCurrentUserRole] = useState("Manager");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      taskId: "TASK-001",
      title: "Complete onboarding documents",
      assignedTo: "Staff",
      priority: "High",
      dueDate: "2026-02-05",
      status: "Pending",
    },
    {
      id: 2,
      taskId: "TASK-002",
      title: "Setup official email account",
      assignedTo: "Manager",
      priority: "Medium",
      dueDate: "2026-02-03",
      status: "In Progress",
    },
    {
      id: 3,
      taskId: "TASK-003",
      title: "Assign laptop & assets",
      assignedTo: "Admin",
      priority: "High",
      dueDate: "2026-02-01",
      status: "Completed",
    },
  ]);

  // Role-based visibility
  const visibleTasks =
    currentUserRole === "Admin"
      ? tasks
      : tasks.filter((task) => task.assignedTo === currentUserRole);

  //   Update status
  const updateStatus = (id, status) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <ClipboardList size={26} className="text-indigo-600" />
          <h2 className="text-2xl font-bold text-gray-800">
            Task List
          </h2>
        </div>

        {/* Role Switch*/}
        <select
          value={currentUserRole}
          onChange={(e) => setCurrentUserRole(e.target.value)}
          className="border px-3 py-2 rounded focus:ring-2 focus:ring-indigo-400"
        >
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="Staff">Staff</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left">Task ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Assigned To</th>
              <th className="p-3 text-left">Priority</th>
              <th className="p-3 text-left">Due Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleTasks.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No tasks available
                </td>
              </tr>
            ) : (
              visibleTasks.map((task) => (
                <tr key={task.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{task.taskId}</td>
                  <td className="p-3">{task.title}</td>
                  <td className="p-3">{task.assignedTo}</td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium
                        ${task.priority === "High" && "bg-red-100 text-red-600"}
                        ${task.priority === "Medium" && "bg-yellow-100 text-yellow-700"}
                        ${task.priority === "Low" && "bg-green-100 text-green-600"}
                      `}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="p-3">{task.dueDate}</td>
                  <td className="p-3">{task.status}</td>

                  <td className="p-3">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateStatus(task.id, e.target.value)
                      }
                      className="border rounded px-2 py-1"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
};

export default TaskList;
