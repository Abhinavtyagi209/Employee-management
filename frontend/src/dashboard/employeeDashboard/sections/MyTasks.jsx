import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const tasksData = [
    {
        id: 1,
        title: "Fix login bug",
        priority: "High",
        status: "Pending",
        description: "Resolve login issue where users are unable to authenticate.",
        dueDate: "2026-02-15",
        assignedBy: "Admin",
    },
    {
        id: 2,
        title: "API integration",
        priority: "High",
        status: "Pending",
        description: "Integrate backend APIs with frontend.",
        dueDate: "2026-02-20",
        assignedBy: "Tech Lead",
    },
    {
        id: 3,
        title: "Optimize database queries",
        priority: "Medium",
        status: "Pending",
        description: "Improve database performance and response time.",
        dueDate: "2026-02-22",
        assignedBy: "Senior Dev",
    },
    {
        id: 4,
        title: "Update profile UI",
        priority: "Medium",
        status: "Completed",
        description: "Improve profile page UI and responsiveness.",
        dueDate: "2026-02-10",
        assignedBy: "Team Lead",
    },
    {
        id: 5,
        title: "Write unit tests",
        priority: "Low",
        status: "Completed",
        description: "Add unit test cases for core modules.",
        dueDate: "2026-02-12",
        assignedBy: "QA Lead",
    },
    {
        id: 6,
        title: "Dashboard UI fix",
        priority: "Medium",
        status: "Completed",
        description: "Fix alignment and spacing issues on dashboard.",
        dueDate: "2026-02-11",
        assignedBy: "Admin",
    },
    {
        id: 7,
        title: "Deploy production build",
        priority: "High",
        status: "Completed",
        description: "Deploy latest stable build to production.",
        dueDate: "2026-02-13",
        assignedBy: "DevOps",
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

    const [filter, setFilter] = useState("All");

    useEffect(() => {
        if (urlFilter === "pending") setFilter("Pending");
        else if (urlFilter === "completed") setFilter("Completed");
        else setFilter("All");
    }, [urlFilter]);

    const filteredTasks =
        filter === "All"
            ? tasksData
            : tasksData.filter((task) => task.status === filter);

    const handleFilterChange = (type) => {
        setFilter(type);
        setSearchParams({ filter: type.toLowerCase() });
    };

    return (
        <section className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900">My Tasks</h1>
                <p className="text-gray-500 mt-1">
                    Track and manage your assigned work
                </p>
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

            {/* Task Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTasks.map((task) => (
                    <div
                        key={task.id}
                        className="bg-white rounded-2xl shadow-sm p-6 space-y-4 hover:shadow-lg transition"
                    >
                        {/* Title */}
                        <h3 className="text-lg font-semibold text-gray-900">
                            {task.title}
                        </h3>

                        {/* Priority & Status */}
                        <div className="flex items-center justify-between">
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyles[task.priority]}`}
                            >
                                {task.priority} Priority
                            </span>
                            <span className="text-sm text-gray-500">
                                {task.status}
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-600 leading-relaxed">
                            <span className="font-medium text-gray-700">
                                Description:
                            </span>{" "}
                            {task.description}
                        </p>

                        {/* Meta Info */}
                        <div className="flex justify-between text-sm text-gray-500">
                            <span>
                                <strong className="text-gray-700">
                                    Due Date:
                                </strong>{" "}
                                {task.dueDate}
                            </span>
                            <span>
                                <strong className="text-gray-700">
                                    Assigned By:
                                </strong>{" "}
                                {task.assignedBy}
                            </span>
                        </div>

                        {/* Progress */}
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-500 ${progressStyles[task.status]}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MyTask;
