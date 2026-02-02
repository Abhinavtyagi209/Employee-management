import React from "react";
import { ClipboardList } from "lucide-react";

const PendingTasks = () => {

  const pendingTasks = [
    { id: 1, title: "Complete onboarding documents", dueDate: "Today" },
    { id: 2, title: "Assign laptop to new joiner", dueDate: "Today" },
    { id: 3, title: "Setup email account", dueDate: "Tomorrow" },
    { id: 4, title: "Update employee records", dueDate: "22 Jan 2026" },
    { id: 5, title: "Schedule orientation meeting", dueDate: "23 Jan 2026" },
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="text-orange-600" />
          <h2 className="text-xl font-semibold text-gray-800">
            Pending Tasks
          </h2>
        </div>

        {/* Count */}
        <span className="bg-orange-100 text-orange-600 text-sm font-semibold px-3 py-1 rounded-full">
          8
        </span>
      </div>

      {/* Task List */}
      <ul className="space-y-3">
        {pendingTasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center border border-gray-200 rounded-md px-4 py-2"
          >
            <span className="text-gray-700 font-medium">
              {task.title}
            </span>

            <span
              className={`text-sm font-medium ${
                task.dueDate === "Today"
                  ? "text-red-600"
                  : "text-gray-500"
              }`}
            >
              {task.dueDate}
            </span>
          </li>
        ))}
      </ul>

    </section>
  );
};

export default PendingTasks;
