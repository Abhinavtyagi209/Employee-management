import React, { useEffect, useState } from "react";
import axios from "axios";

const AssignTask = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [progress, setProgress] = useState([]);

  const [form, setForm] = useState({
    date: "",
    work: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch all tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/emp/getTasks",
          { withCredentials: true }
        );

        setTasks(res.data.tasks || []);
      } catch (err) {
        setError("Error fetching tasks");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

 const handleView = async (taskId) => {
  try {
    const res = await axios.get(
      `http://localhost:3000/emp/task/${taskId}`,
      { withCredentials: true }
    );

    console.log("FULL RESPONSE:", res.data); 

    setSelectedTask(res.data.task);
    setProgress(res.data.progress || []);
  } catch (err) {
    console.error(err);
  }
};

  // ✅ Handle form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Upload progress (NEW COLLECTION)
  const handleUpload = async () => {
    if (!form.date || !form.work) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:3000/emp/addProgress/${selectedTask._id}`,
        form,
        { withCredentials: true }
      );

      // Add instantly to UI
      setProgress((prev) => [res.data, ...prev]);

      setForm({ date: "", work: "" });
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">My Assigned Tasks</h2>

      {/* 🔄 Loading */}
      {loading && <p className="text-blue-500">Loading tasks...</p>}

      {/* ❌ Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* ✅ TASK LIST */}
      {!selectedTask && (
        <div className="space-y-3">
          {tasks.length === 0 && !loading && <p>No tasks found</p>}

          {tasks.map((task, index) => (
            <div key={task._id || index} className="border p-3 rounded">
              <h3 className="font-semibold">{task.title}</h3>
              <p>Priority: {task.priority}</p>
              <p>Status: {task.status}</p>

              <p>
                Due:{" "}
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "N/A"}
              </p>

              <button
                onClick={() => handleView(task._id)}
                className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
              >
                View
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ✅ TASK DETAILS + PROGRESS */}
      {selectedTask && (
        <div>
          {/* 🔙 Back */}
          <button
            onClick={() => {
              setSelectedTask(null);
              setProgress([]);
            }}
            className="mb-4 bg-gray-500 text-white px-3 py-1 rounded"
          >
            Back
          </button>

          {/* 📌 Task Info */}
          <h2 className="text-xl font-bold">{selectedTask.title}</h2>
          <p>Priority: {selectedTask.priority}</p>
          <p>Status: {selectedTask.status}</p>

          {/* 📝 Upload Form */}
          <div className="mt-4 space-y-2">
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border p-2"
            />

            <textarea
              name="work"
              placeholder="Work done..."
              value={form.work}
              onChange={handleChange}
              className="border p-2 w-full"
            />

            <button
              onClick={handleUpload}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Upload Progress
            </button>
          </div>

          {/* 📊 Progress List */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Progress History</h3>

            {progress.length === 0 && (
              <p className="text-gray-500">No progress yet</p>
            )}

            {progress.map((p, i) => (
              <div key={p._id || i} className="border p-3 mt-2 rounded">
                <p>
                  <b>Date:</b>{" "}
                  {new Date(p.date).toLocaleDateString()}
                </p>
                <p>
                  <b>Work:</b> {p.work}
                </p>

                <p className="text-xs text-gray-400">
                  Created:{" "}
                  {new Date(p.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignTask;