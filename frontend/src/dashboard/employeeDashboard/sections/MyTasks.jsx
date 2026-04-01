import React, { useEffect, useState } from "react";
import axios from "axios";

const AssignTask = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        console.log("🚀 Fetching tasks...");

        const res = await axios.get(
          "http://localhost:3000/emp/getTasks",
          { withCredentials: true }
        );

        console.log("✅ FULL API RESPONSE:", res);
        console.log("📦 DATA:", res.data);

        // Handle both formats
        if (Array.isArray(res.data)) {
          console.log("⚠️ Data is array directly");
          setTasks(res.data);
        } else if (res.data.tasks) {
          console.log("✅ Data inside tasks key");
          setTasks(res.data.tasks);
        } else {
          console.log("❌ Unexpected format");
          setTasks([]);
        }

      } catch (err) {
        console.error("❌ ERROR:", err);

        if (err.response) {
          setError(`Server Error: ${err.response.status}`);
        } else if (err.request) {
          setError("No response from server (CORS / backend issue)");
        } else {
          setError("Request error");
        }

      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // ✅ Excel Download
  const downloadExcel = async () => {
    try {
      console.log("📥 Downloading Excel...");

      const res = await axios.get(
        "http://localhost:3000/emp/downloadTasks",
        {
          responseType: "blob",
          withCredentials: true,
        }
      );

      console.log("✅ Excel received");

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "tasks.xlsx");
      document.body.appendChild(link);
      link.click();

    } catch (err) {
      console.error("❌ Excel download error:", err);
      alert("Excel download failed");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">My Assigned Tasks</h2>

        <button
          onClick={downloadExcel}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Download Excel
        </button>
      </div>

      {/* 🔄 Loading */}
      {loading && <p className="text-blue-500">Loading tasks...</p>}

      {/* ❌ Error */}
      {error && (
        <p className="text-red-500 font-semibold">
          Error: {error}
        </p>
      )}

      {/* 📭 No Tasks */}
      {!loading && tasks.length === 0 && !error && (
        <p>No tasks assigned yet.</p>
      )}

      {/* ✅ Tasks */}
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div
            key={task?._id || index}
            className="border p-3 rounded"
          >
            <h3 className="font-semibold">
              {task?.title || "No Title"}
            </h3>

            <p>Priority: {task?.priority || "N/A"}</p>
            <p>Status: {task?.status || "N/A"}</p>

            <p>
              Due:{" "}
              {task?.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssignTask; 