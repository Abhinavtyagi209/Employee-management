import React, { useState } from "react";
import { ClipboardPlus } from "lucide-react";
import axios from "axios";
const AssignTask = () => {
  const [taskData, setTaskData] = useState({
    taskId: "",
    title: "",
    assignedTo: "",
    priority: "",
    dueDate: "",
  });

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    ...taskData,
    status: "Pending",
  };

  try {
    const res = await axios.post("http://localhost:3000/emp/addTask",
      
      {
      name: taskData.assignedTo,
      task: newTask,
    },
    { withCredentials: true });

    console.log("Server response:", res.data);
  } catch (err) {
    console.error("Error assigning task:", err);
  }

  setTaskData({
    taskId: "",
    title: "",
    assignedTo: "",
    priority: "",
    dueDate: "",
  });
};

  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <ClipboardPlus size={26} className="text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Assign Task
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Task ID */}
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Task ID
          </label>
          <input
            type="text"
            name="taskId"
            value={taskData.taskId}
            onChange={handleChange}
            placeholder="TASK-005"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Title */}
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Task Title
          </label>
          <input
            type="text"
            name="title"
            value={taskData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Assign To (Role)
          </label>
          <input
            type="text"
            name="assignedTo"
            value={taskData.assignedTo}
            onChange={handleChange}
            placeholder="Name"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          /> 
           </div>
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Priority
          </label>
          <select
            name="priority"
            value={taskData.priority}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          >
            <option value="">Select priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Due Date */}
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Due Date
          </label>
          <input
            type="date"
            name="dueDate"
            value={taskData.dueDate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Submit */}
        <div className="text-right">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Assign Task
          </button>
        </div>

      </form>
    </section>
  );
};

export default AssignTask;
