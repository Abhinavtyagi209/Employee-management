import { Outlet } from "react-router-dom";
import { useState } from "react";

const TaskManagementLayout = () => {
  const [tasks, setTasks] = useState([]);
  const currentUserRole = "Admin";

  const addTask = (task) => setTasks([...tasks, task]);
  const updateStatus = (id, status) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));

  return (
    <div className="p-6">
      <Outlet
        context={{
          tasks,
          addTask,
          updateStatus,
          currentUserRole,
        }}
      />
    </div>
  );
};

export default TaskManagementLayout;