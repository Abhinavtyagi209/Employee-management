import React, { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [error, setError] = useState("");

  // ✅ FETCH TASKS (FIXED)
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/emp/alltasks", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("RAW BACKEND:", data);

      let allTasks = [];

      // 🔥 CASE 1: backend returns array (your DB case)
      if (Array.isArray(data)) {
        allTasks = data.flatMap((item) => item.tasks || []);
      }

      // 🔥 CASE 2: backend returns { success, tasks }
      else if (data.success && Array.isArray(data.tasks)) {
        allTasks = data.tasks.flatMap((item) => item.tasks || item);
      }

      console.log("FINAL TASKS:", allTasks);
      setTasks(allTasks);
    } catch (err) {
      console.error(err);
      setError("Error fetching tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ FETCH PROGRESS (FIXED)
  const handleViewProgress = async (taskId) => {
    try {
      if (!taskId) {
        console.error("❌ taskId is undefined");
        return;
      }

      const res = await fetch(
        `http://localhost:3000/emp/hr/task-progress/${taskId}`
      );

      // 🔥 HANDLE HTML ERROR RESPONSE
      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("❌ Not JSON:", text);
        return;
      }

      if (data.success) {
        setProgressMap((prev) => ({
          ...prev,
          [taskId]: data.progress || [],
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (error) {
    return <h2 className="p-8 text-red-600">{error}</h2>;
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ClipboardList /> Task List
      </h2>

      {/* ✅ NO TASK CASE */}
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task, index) => (
            <div
              key={task._id || index}
              className="bg-white p-5 rounded-xl shadow-md"
            >
              <h3 className="text-lg font-semibold">
                {task.title || "No Title"}
              </h3>

              <p className="text-gray-600 text-sm mt-2">
                Assigned To: {task.assignedTo || "N/A"}
              </p>

              <span
                className={`inline-block mt-3 px-3 py-1 text-sm rounded-full ${
                  task.priority === "High"
                    ? "bg-red-100 text-red-600"
                    : task.priority === "Medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {task.priority || "Low"}
              </span>

              {/* ✅ VIEW PROGRESS BUTTON */}
              <button
                onClick={() => handleViewProgress(task._id)}
                className="mt-4 bg-blue-600 text-white px-3 py-1 rounded"
              >
                View Progress
              </button>

              {/* ✅ SHOW PROGRESS */}
              <div className="mt-4">
                {progressMap[task._id]?.length > 0 ? (
                  progressMap[task._id].map((p, i) => (
                    <div
                      key={i}
                      className="border p-2 mt-2 rounded bg-gray-50"
                    >
                      <p className="text-sm">
                        📅 {new Date(p.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm">{p.work}</p>
                    </div>
                  ))
                ) : (
                  progressMap[task._id] && (
                    <p className="text-sm text-gray-500">
                      No progress yet
                    </p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;