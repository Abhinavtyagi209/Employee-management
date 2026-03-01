import React, { useState } from "react";
import { ClipboardList } from "lucide-react";

const TaskList = () => {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const [tasks, setTasks] = useState([
    {
      id: 1,
      taskId: "TASK-001",
      title: "Fix login bug",
      description: "Resolve login issue where users are unable to authenticate.",
      assignedTo: "Rahul Singh",
      priority: "High",
      dueDate: "2026-02-15",
      status: "Completed",
    },
    {
      id: 2,
      taskId: "TASK-002",
      title: "API integration",
      description: "Integrate backend APIs with frontend.",
      assignedTo: "Priya Verma",
      priority: "High",
      dueDate: "2026-02-20",
      status: "Pending",
    },
  ]);

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditData({ ...task });
  };

  const handleSave = () => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingId ? editData : task
      )
    );
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <section className="bg-gray-100 min-h-screen p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <ClipboardList size={26} className="text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Task List
        </h2>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 items-start">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-2xl shadow-md p-6 space-y-4"
          >
            {editingId === task.id ? (
              <>
                {/* EDIT MODE */}

                <input
                  className="text-xl font-semibold w-full border-b outline-none"
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                />

                <textarea
                  className="w-full border rounded-md p-2"
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      description: e.target.value,
                    })
                  }
                />

                <input
                  type="text"
                  placeholder="Assigned To"
                  className="w-full border rounded-md p-2"
                  value={editData.assignedTo}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      assignedTo: e.target.value,
                    })
                  }
                />

                <input
                  type="date"
                  className="w-full border rounded-md p-2"
                  value={editData.dueDate}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      dueDate: e.target.value,
                    })
                  }
                />

                <select
                  className="w-full border rounded-md p-2"
                  value={editData.priority}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      priority: e.target.value,
                    })
                  }
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>

                <select
                  className="w-full border rounded-md p-2"
                  value={editData.status}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      status: e.target.value,
                    })
                  }
                >
                  <option>Pending</option>
                  <option>Completed</option>
                </select>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-green-600 text-white py-2 rounded-md"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 bg-gray-400 text-white py-2 rounded-md"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* VIEW MODE */}

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-800">
                  {task.title}
                </h3>

                {/* Priority + Status */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {task.priority} Priority
                  </span>

                  <span className="text-sm text-gray-500">
                    {task.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Description:</span>{" "}
                  {task.description}
                </p>

                {/* Due Date + Assigned To */}
                <div className="flex justify-between text-sm text-gray-600 pt-2">
                  <p>
                    <span className="font-medium">Due Date:</span>{" "}
                    {task.dueDate}
                  </p>
                  <p>
                    <span className="font-medium">Assigned To:</span>{" "}
                    {task.assignedTo}
                  </p>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => handleEdit(task)}
                  className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
                >
                  Edit Task
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TaskList;
