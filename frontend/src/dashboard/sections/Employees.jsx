import React from "react";
import { Search, Users } from "lucide-react";

const Employees = () => {
  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header: Title + Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        
        {/* Title */}
        <div className="flex items-center space-x-2">
          <Users size={28} className="text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
        </div>

        {/* Search + Add Button */}
        <div className="flex items-center space-x-3">

          {/* Search */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search employees..."
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Add Employee */}
          <button className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            + Add Employee
          </button>

        </div>
      </div>

      {/* Employee Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-sm font-medium text-gray-700">#</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Role</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Department</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Status</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>

            {/* Example Row */}
            <tr className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3 text-sm text-gray-600">1</td>
              <td className="px-4 py-3 text-sm text-gray-800">Rahul Sharma</td>
              <td className="px-4 py-3 text-sm text-gray-700">Software Engineer</td>
              <td className="px-4 py-3 text-sm text-gray-700">Development</td>
              <td className="px-4 py-3 text-sm text-green-500">Active</td>
              <td className="px-4 py-3 text-sm text-gray-700 space-x-2">
                <button className="text-indigo-600 font-semibold hover:underline">View</button>
                <button className="text-red-600 font-semibold hover:underline">Remove</button>
              </td>
            </tr>

            {/* Another Row */}
            <tr className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3 text-sm text-gray-600">2</td>
              <td className="px-4 py-3 text-sm text-gray-800">Amit Sharma</td>
              <td className="px-4 py-3 text-sm text-gray-700">Product Manager</td>
              <td className="px-4 py-3 text-sm text-gray-700">Product</td>
              <td className="px-4 py-3 text-sm text-yellow-500">Pending</td>
              <td className="px-4 py-3 text-sm text-gray-700 space-x-2">
                <button className="text-indigo-600 font-semibold hover:underline">View</button>
                <button className="text-red-600 font-semibold hover:underline">Remove</button>
              </td>
            </tr>

            {/* Add more static rows as needed */}

          </tbody>
        </table>
      </div>

      {/* Pagination (optional static) */}
      <div className="flex justify-end items-center mt-4 space-x-3">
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

export default Employees;
