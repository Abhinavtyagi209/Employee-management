import React, { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState("list");
  const [selectedTask, setSelectedTask] = useState(null);
  const [progress, setProgress] = useState([]);

  // ✅ FETCH TASKS
  useEffect(() => {
    const fetchTasks = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/emp/alltasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setTasks(data.tasks || []);
      }
    };

    fetchTasks();
  }, []);

  // ✅ VIEW PROGRESS
  const handleViewProgress = async (task) => {
    if (!task?._id) {
      alert("Task ID missing ❌");
      return;
    }

    setSelectedTask(task);
    setView("progress"); // 🔥 SWITCH VIEW

    const res = await fetch(
      `http://localhost:3000/emp/hr/task-progress/${task._id}`
    );

    const data = await res.json();

    if (data.success) {
      setProgress(data.progress);
    }
  };

  // ✅ BACK BUTTON
  const goBack = () => {
    setView("list");
    setProgress([]);
    setSelectedTask(null);
  };

  // =========================
  // 🔥 IMPORTANT PART
  // =========================
  if (view === "progress") {
    return (
      <div className="p-8 bg-gray-100 min-h-screen">
        <button
          onClick={goBack}
          className="mb-4 bg-gray-600 text-white px-4 py-2 rounded"
        >
          ⬅ Back
        </button>

        <h2 className="text-2xl font-bold mb-6">
          Progress for: {selectedTask?.title}
        </h2>

        {progress.length > 0 ? (
          progress.map((p, i) => (
            <div
              key={i}
              className="bg-white p-4 mb-3 rounded shadow"
            >
              <p>📅 {new Date(p.date).toLocaleDateString()}</p>
              <p>{p.work}</p>
            </div>
          ))
        ) : (
          <p>No progress found</p>
        )}
      </div>
    );
  }

  // =========================
  // 🔥 TASK LIST (ONLY WHEN view === "list")
  // =========================
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ClipboardList size={26} className="text-indigo-600"/> Task List
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-5 rounded-xl shadow-md"
            >
              <h3 className="text-lg font-semibold">{task.title}</h3>

              <p className="text-gray-600 text-sm mt-2">
                Assigned To: {task.assignedTo || "N/A"}
              </p>

              <span className="mt-3 inline-block">
                {task.priority}
              </span>

              <button
                onClick={() => handleViewProgress(task)}
                className="mt-4 bg-blue-600 text-white px-3 py-1 rounded"
              >
                View Progress
              </button>
            </div>
          ))
        ) : (
          <p>No tasks found</p>
        )}
      </div>
    </div>
  );
};

export default TaskList;