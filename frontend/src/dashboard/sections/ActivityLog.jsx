import React, { useEffect } from "react";
import { Search, Clock, RefreshCcw } from "lucide-react";
  
const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:3000/dashboard/show");
        setEmployees(res.data);
        console.log("Fetched employees:", res.data);  
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
useEffect({

})



}
const ActivityLog = () => {

  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800">
          Activity Log
        </h1>

        {/* Search & Refresh */}
        <div className="flex items-center space-x-3">

          {/* Search Input */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search activity..."
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Refresh Button */}
          <button className="flex items-center bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition">
            <RefreshCcw size={18} className="mr-2" />
            Refresh
          </button>

        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-4">

        {/* Activity Item */}
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition flex items-start space-x-3">
          <Clock size={20} className="text-gray-500 mt-1" />
          <div>
            <p className="text-sm text-gray-700">
              Rahul updated employee record
            </p>
            <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
          </div>
        </div>

        {/* Activity Item */}
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition flex items-start space-x-3">
          <Clock size={20} className="text-gray-500 mt-1" />
          <div>
            <p className="text-sm text-gray-700">
              New employee “Amit Sharma” added
            </p>
            <p className="text-xs text-gray-400 mt-1">5 hours ago</p>
          </div>
        </div>

        {/* Activity Item */}
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition flex items-start space-x-3">
          <Clock size={20} className="text-gray-500 mt-1" />
          <div>
            <p className="text-sm text-gray-700">
              Role “Team Lead” permissions updated
            </p>
            <p className="text-xs text-gray-400 mt-1">1 day ago</p>
          </div>
        </div>

        {/* Add more static items as needed */}

      </div>

      {/* Pagination (Optional) */}
      <div className="flex justify-end items-center mt-6 space-x-3">
        <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
          Previous
        </button>
        <button className="px-3 py-1 border rounded bg-indigo-600 text-white">
          1
        </button>
        <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
          2
        </button>
        <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
          Next
        </button>
      </div>

    </section>
  );
};

export default ActivityLog;
