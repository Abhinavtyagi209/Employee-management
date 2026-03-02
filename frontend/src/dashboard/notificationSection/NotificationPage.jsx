import { CheckCircle, Bell } from "lucide-react";
import { useState, useEffect } from "react";

const NotificationsPage = () => {
   const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/emp/getTasks",
        { withCredentials: true }
      );

      setTasks(res.data.tasks || []);
    } catch (err) {
      console.log("Error fetching tasks:", err);
    }
  };


  return (
    <section className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <Bell className="text-indigo-600" size={26} />
        <h1 className="text-2xl font-bold">Notifications</h1>
      </div>

      <div className="space-y-3">
        {notifications.map((task, index) => (
          <div
            key={task._id || index}
            className="flex gap-4 p-5 rounded-lg border bg-white"
          >
            <div className="flex-1">
              <p className="font-semibold">
                {task.title || "New Task"}
              </p>

              <p className="text-sm text-gray-600">
                {task.description}
              </p>

              {task.createdAt && (
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(task.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NotificationsPage;