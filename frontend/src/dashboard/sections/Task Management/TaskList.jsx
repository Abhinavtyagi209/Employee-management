import React, { useEffect, useState } from "react";
import { ClipboardList, CalendarDays } from "lucide-react";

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
    setView("progress");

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

  // ✅ DEADLINE BADGE HELPER
  const getDeadlineStyle = (deadline) => {
    if (!deadline) return null;

    const today = new Date();
    const due = new Date(deadline);
    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0)
      return { label: "Overdue", className: "bg-red-100 text-red-600" };
    if (diffDays <= 2)
      return { label: "Due Soon", className: "bg-yellow-100 text-yellow-600" };
    return { label: "On Track", className: "bg-green-100 text-green-600" };
  };

  // =========================
  // 🔥 PROGRESS VIEW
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

        {/* ✅ Deadline shown in progress view too */}
        {selectedTask?.deadline && (
          <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
            <CalendarDays size={15} />
            Deadline: {new Date(selectedTask.deadline).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}

        {progress.length > 0 ? (
          progress.map((p, i) => (
            <div key={i} className="bg-white p-4 mb-3 rounded shadow">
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
  // 🔥 TASK LIST VIEW
  // =========================
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ClipboardList size={26} className="text-indigo-600"/> Task List
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.length > 0 ? (
          tasks.map((task) => {
            const deadlineInfo = getDeadlineStyle(task.deadline);

            return (
              <div
                key={task._id}
                className="bg-white p-5 rounded-xl shadow-md flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold">{task.title}</h3>

                  <p className="text-gray-600 text-sm mt-2">
                    Assigned To: {task.assignedTo || "N/A"}
                  </p>

                  <span className="mt-3 inline-block">
                    {task.priority}
                  </span>

                  {/* ✅ DEADLINE DISPLAY */}
                  {task.deadline ? (
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <CalendarDays size={15} className="text-indigo-400" />
                      <span>
                        {new Date(task.deadline).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>

                      {/* ✅ STATUS BADGE */}
                      {deadlineInfo && (
                        <span
                          className={`ml-auto text-xs font-medium px-2 py-0.5 rounded-full ${deadlineInfo.className}`}
                        >
                          {deadlineInfo.label}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-gray-400 italic">
                      No deadline set
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleViewProgress(task)}
                  className="mt-4 bg-blue-600 text-white px-3 py-1 rounded"
                >
                  View Progress
                </button>
              </div>
            );
          })
        ) : (
          <p>No tasks found</p>
        )}
      </div>
    </div>
  );
};

export default TaskList;