import React, { useEffect, useState } from "react";
import axios from "axios";

const AssignTask = ({ open, onClose }) => { 
  const [tasks, setTasks] = useState([]);

  if (!open) return null;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/emp/myTasks",
          { withCredentials: true }
        );

        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error("Error fetching tasks", err);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">My Assigned Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="border p-3 rounded">
              <h3 className="font-semibold">{task.title}</h3>
              <p>Priority: {task.priority}</p>
              <p>Status: {task.status}</p>
              <p>Due: {task.dueDate}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssignTask;