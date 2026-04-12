import React, { useState, useEffect } from "react";
import { ClipboardPlus } from "lucide-react";
import axios from "axios";

const AssignTask = () => {
  const [employees, setEmployees] = useState([]);
  const [taskData, setTaskData] = useState({
    title: "",
    assignedTo: "",
    description: "",
    deadline: "",        // ✅ added
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/employee/show",
          { withCredentials: true }
        );
        setEmployees(res.data);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };

    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

  const handleEmployeeSelect = (emp) => {
    setTaskData({ ...taskData, assignedTo: emp.name });
    setSearchTerm(emp.name);
    setShowDropdown(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!taskData.title) {
      alert("Task title required");
      return;
    }
    if (!taskData.assignedTo) {
      alert("Please select the employee to assign the task");
      return;
    }
    if (!taskData.description) {
      alert("Description required");
      return;
    }
    if (!taskData.deadline) {         // ✅ added
      alert("Please set a deadline");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/emp/addTask",
        {
          task: {
            title: taskData.title,
            assignedTo: taskData.assignedTo,
            description: taskData.description,
            deadline: taskData.deadline,    // ✅ added
          },
        },
        { withCredentials: true }
      );

      alert("Task added successfully ✅");

      setTaskData({
        title: "",
        assignedTo: "",
        description: "",
        deadline: "",       // ✅ added
      });
      setSearchTerm("");
    } catch (err) {
      console.error(err);
      alert("Failed to add task ❌");
    }
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Today's date in YYYY-MM-DD format to block past dates
  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="bg-white rounded-lg shadow-md p-6 max-w-5xl mx-auto">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-indigo-100 p-3 rounded-xl">
          <ClipboardPlus size={26} className="text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 ">
          Assign Task
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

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
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Description
          </label>
          <textarea
            name="description"
            value={taskData.description}
            onChange={handleChange}
            placeholder="Enter task description..."
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            rows="3"
          />
        </div>

        {/* Deadline ✅ */}
        <div>
          <label className="text-sm text-gray-700 mb-1 block">
            Deadline
          </label>
          <input
            type="date"
            name="deadline"
            value={taskData.deadline}
            onChange={handleChange}
            min={today}          // ✅ prevents selecting past dates
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {/* Assign To */}
        <div className="relative">
          <label className="text-sm text-gray-700 mb-1 block">
            Assign To (Employee Name)
          </label>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search employee..."
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-400"
          />

          {showDropdown && searchTerm && (
            <ul className="absolute z-10 w-full bg-white border rounded mt-1 max-h-40 overflow-y-auto shadow-md">
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <li
                    key={emp._id}
                    onClick={() => handleEmployeeSelect(emp)}
                    className="px-3 py-2 hover:bg-indigo-100 cursor-pointer"
                  >
                    {emp.name}
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-gray-500">
                  No employee found
                </li>
              )}
            </ul>
          )}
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