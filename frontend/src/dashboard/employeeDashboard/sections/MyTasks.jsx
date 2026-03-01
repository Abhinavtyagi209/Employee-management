import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const initialTasks = [
    {
        id: 1,
        title: "Fix login bug",
        priority: "High",
        status: "Pending",
        description: "Resolve login issue where users are unable to authenticate.",
        dueDate: "2026-02-15",
    },
    {
        id: 2,
        title: "API integration",
        priority: "High",
        status: "Pending",
        description: "Integrate backend APIs with frontend.",
        dueDate: "2026-02-20",
    },
    {
        id: 3,
        title: "Optimize database queries",
        priority: "Medium",
        status: "Pending",
        description: "Improve database performance and response time.",
        dueDate: "2026-02-22",
    },
    {
        id: 4,
        title: "Update profile UI",
        priority: "Medium",
        status: "Completed",
        description: "Improve profile page UI and responsiveness.",
        dueDate: "2026-02-10",
    },
];

const priorityStyles = {
    High: "bg-red-100 text-red-600",
    Medium: "bg-yellow-100 text-yellow-600",
    Low: "bg-green-100 text-green-600",
};

const progressStyles = {
    Pending: "w-1/4 bg-red-500",
    "In Progress": "w-1/2 bg-yellow-500",
    Completed: "w-full bg-green-500",
};

const FILTERS = ["All", "Pending", "Completed"];

const MyTask = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const urlFilter = searchParams.get("filter");

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        const storedTasks = localStorage.getItem("tasks");

        if (!storedTasks) {
            localStorage.setItem("tasks", JSON.stringify(initialTasks));
            setTasks(initialTasks);
        } else {
            setTasks(JSON.parse(storedTasks));
        }
    }, []);

    useEffect(() => {
        if (urlFilter === "pending") setFilter("Pending");
        else if (urlFilter === "completed") setFilter("Completed");
        else setFilter("All");
    }, [urlFilter]);

    const handleFilterChange = (type) => {
        setFilter(type);
        setSearchParams({ filter: type.toLowerCase() });
    };

    const handleMarkCompleted = (id) => {
        const updatedTasks = tasks.map((task) =>
            task.id === id ? { ...task, status: "Completed" } : task
        );

        setTasks(updatedTasks);
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    };

    const filteredTasks =
        filter === "All"
            ? tasks
            : tasks.filter((task) => task.status === filter);

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900">
                    My Tasks
                </h1>
                <p className="text-gray-500 mt-1">
                    Track and manage your assigned work
                </p>
            </div>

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

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTasks.map((task) => (
                    <div
                        key={task.id}
                        className="bg-white rounded-2xl shadow-sm p-6 space-y-4 hover:shadow-lg transition"
                    >
                        <h3 className="text-lg font-semibold text-gray-900">
                            {task.title}
                        </h3>

                        <div className="flex items-center justify-between">
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyles[task.priority]}`}
                            >
                                {task.priority}
                            </span>
                            <span className="text-sm text-gray-500">
                                {task.status}
                            </span>
                        </div>

                        <p className="text-sm text-gray-600 leading-relaxed">
                            <span className="font-medium text-gray-700">
                                Description:
                            </span>{" "}
                            {task.description}
                        </p>

                        <div className="flex justify-between text-sm text-gray-500">
                            <span>
                                <strong className="text-gray-700">
                                    Due Date:
                                </strong>{" "}
                                {task.dueDate}
                            </span>
                        </div>

                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-500 ${progressStyles[task.status]}`}
                            />
                        </div>

                        {task.status !== "Completed" && (
                            <button
                                onClick={() => handleMarkCompleted(task.id)}
                                className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition"
                            >
                                Mark as Completed
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MyTask;
