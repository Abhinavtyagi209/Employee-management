import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

// Styles for priority badges
const priorityStyles = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-yellow-100 text-yellow-600",
  Low: "bg-green-100 text-green-600",
};

// Styles for progress bar
const progressStyles = {
  Pending: "w-1/4 bg-red-500",
  "In Progress": "w-1/2 bg-yellow-500",
  Completed: "w-full bg-green-500",
};

// Filter buttons
const FILTERS = ["All", "Pending", "Completed"];

const MyTask = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlFilter = searchParams.get("filter");

  const [filter, setFilter] = useState("All");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/emp/getTasks", {
        withCredentials: true,
      });
      setTasks(res.data.tasks || []); // ensure tasks is always an array
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Sync filter from URL
  useEffect(() => {
    if (urlFilter === "pending") setFilter("Pending");
    else if (urlFilter === "completed") setFilter("Completed");
    else setFilter("All");
  }, [urlFilter]);

  const handleFilterChange = (type) => {
    setFilter(type);
    setSearchParams({ filter: type.toLowerCase() });
  };

  // Filter tasks based on selected filter
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <section className="space-y-8 p-4">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">My Tasks</h1>
        <p className="text-gray-500 mt-1">Track and manage your assigned work</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        {FILTERS.map((type) => (
          <button
            key={type}
            onClick={() => handleFilterChange(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
              ${
                filter === type
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && <p className="text-gray-500">Loading tasks...</p>}

      {/* Task Cards */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTasks.length === 0 ? (
            <p className="text-gray-500">No tasks found.</p>
          ) : (
            filteredTasks.map((task, index) => (
              <div
                key={task._id || index} // use index if _id is missing
                className="bg-white rounded-2xl shadow-sm p-6 space-y-4 hover:shadow-lg transition"
              >
                {/* Title */}
                <h3 style={{backgroundColor: "lightgreen" , color : "red" }} className="text-lg font-semibold text-gray-900">{task}</h3>

                {/* Priority & Status */}
                <div  className="flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      priorityStyles[task.priority] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {task.priority || "No"} Priority
                  </span>
                  <span className="text-sm text-gray-500">{task.status || "Unknown"}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  <span className="font-medium text-gray-700">Description:</span>{" "}
                  {task.description || "No description"}
                </p>

                {/* Meta Info */}
                <div className="flex justify-between text-sm text-gray-500">
                  <span>
                    <strong className="text-gray-700">Due Date:</strong>{" "}
                    {task.dueDate?.slice(0, 10) || "N/A"}
                  </span>
                  <span>
                    <strong className="text-gray-700">Assigned By:</strong>{" "}
                    {task.assignedBy || "N/A"}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      progressStyles[task.status] || "w-1/4 bg-gray-300"
                    }`}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};

export default MyTask;