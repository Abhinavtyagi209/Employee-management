import React, { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token"); // ✅ REQUIRED

      const res = await fetch("http://localhost:3000/emp/alltasks", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // 🔥 MUST
        },
      });

      if (res.status === 401) {
        setError("Unauthorized. Please login again.");
        return;
      }

      const data = await res.json();
      console.log("API:", data);

      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (err) {
      console.error(err);
      setError("Error fetching tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (error) {
    return <h2 className="p-8 text-red-600">{error}</h2>;
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <ClipboardList size={26} className="text-indigo-600"/> Task List
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-md"
          >
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-gray-600 text-sm mt-2">Assigned To: {task.assignedTo}</p>
            <span
              className={`inline-block mt-3 px-3 py-1 text-sm rounded-full ${
                task.priority === "High"
                  ? "bg-red-100 text-red-600"
                  : task.priority === "Medium"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {task.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;