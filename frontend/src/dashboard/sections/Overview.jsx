import React from "react";
import {
    Users,
    UserPlus,
    ListChecks,
    UserMinus,
    Clock,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

const Overview = () => {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const res = await axios.get("http://localhost:3000/employee/show");
                setEmployees(res.data);
                console.log("Fetched employees:", res.data);
            } catch (error) {
                console.error("Error fetching employees:", error);
            }
        };

        fetchEmployees();
    }, []);
    return (
        <section className="bg-liner-to-br from-slate-50 to-gray-100 rounded-xl shadow-lg p-8">

            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    Dashboard Overview
                </h1>
                <p className="text-gray-600 mt-2">
                    Track your workforce, monitor tasks, and view activity trends in real-time.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-12">

                {/* Total Employees */}

                <Link to="/dashboard/employees" className="group relative rounded-2xl bg-blue-300 border border-blue-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <Users size={28} className="text-blue-700" />
                    </div>

                    <p className="text-sm font-medium text-gray-600">
                        Total Employees
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {employees.length}
                    </p>
                </Link>

                {/* New Joiners */}
                <Link to="/dashboard/newjoiners" className="group relative rounded-2xl bg-green-300 border border-green-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <UserPlus size={28} className="text-green-700" />
                    </div>

                    <p className="text-sm font-medium text-gray-600">
                        New Joiners
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        0
                    </p>
                </Link>

                {/* Pending Tasks */}
                <Link to="/dashboard/pending" className="group relative rounded-2xl bg-yellow-300 border border-yellow-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-yellow-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <ListChecks size={28} className="text-yellow-700" />
                    </div>

                    <p className="text-sm font-medium text-gray-600">
                        Pending Tasks
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        0
                    </p>
                </Link>

                {/* Inactive Accounts */}
                <Link to="/dashboard/inactive" className="group relative rounded-2xl bg-rose-300 border border-rose-100 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-rose-200 mb-4
                    transition-all duration-500
                    group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:scale-110">
                        <UserMinus size={28} className="text-rose-700" />
                    </div>

                    <p className="text-sm font-medium text-gray-600">
                        Inactive Accounts
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        0
                    </p>
                </Link>

            </div>


            {/* Activity */}
            <div>
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Recent Activity
                    </h2>

                    <Link
                        to="/dashboard/activity"
                        className="text-sm text-indigo-600 hover:underline"
                    >
                        View All
                    </Link>
                </div>

                <div className="space-y-4">

                    <div className="group bg-white rounded-xl p-5 flex gap-4 border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-indigo-300">
                        <Clock size={24} className="text-indigo-600 group-hover:scale-110 transition" />
                        <div>
                            <p className="text-gray-900 font-medium">
                                Rahul updated employee record
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                2 hours ago
                            </p>
                        </div>
                    </div>

                    <div className="group bg-white rounded-xl p-5 flex gap-4 border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-green-300">
                        <UserPlus size={24} className="text-green-600 group-hover:scale-110 transition" />
                        <div>
                            <p className="text-gray-900 font-medium">
                                New employee “Amit Sharma” added
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                5 hours ago
                            </p>
                        </div>
                    </div>

                    <div className="group bg-white rounded-xl p-5 flex gap-4 border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-orange-300">
                        <ListChecks size={24} className="text-orange-600 group-hover:scale-110 transition" />
                        <div>
                            <p className="text-gray-900 font-medium">
                                Role “Team Lead” permissions updated
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                1 day ago
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
};

export default Overview;
