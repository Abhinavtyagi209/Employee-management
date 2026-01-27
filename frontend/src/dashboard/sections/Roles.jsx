import React from "react";
import { Shield, Plus } from "lucide-react";

const Roles = () => {
  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">

        {/* Title */}
        <div className="flex items-center space-x-2">
          <Shield size={28} className="text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-800">Roles & Permissions</h1>
        </div>

        {/* Add New Role */}
        <button className="flex items-center bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          <Plus size={18} className="mr-2" />
          Add Role
        </button>

      </div>

      {/* Roles Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Role</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Description</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>

            {/* Example Row */}
            <tr className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3 text-sm text-gray-800">Admin</td>
              <td className="px-4 py-3 text-sm text-gray-700">Full access to all features</td>
              <td className="px-4 py-3 text-sm text-gray-700 space-x-3">
                <button className="text-indigo-600 font-semibold hover:underline">Edit</button>
                <button className="text-red-600 font-semibold hover:underline">Delete</button>
              </td>
            </tr>

            {/* Another Row */}
            <tr className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3 text-sm text-gray-800">Manager</td>
              <td className="px-4 py-3 text-sm text-gray-700">Manage team and approvals</td>
              <td className="px-4 py-3 text-sm text-gray-700 space-x-3">
                <button className="text-indigo-600 font-semibold hover:underline">Edit</button>
                <button className="text-red-600 font-semibold hover:underline">Delete</button>
              </td>
            </tr>

            {/* Another Row */}
            <tr className="hover:bg-gray-50 border-b">
              <td className="px-4 py-3 text-sm text-gray-800">Staff</td>
              <td className="px-4 py-3 text-sm text-gray-700">Basic access</td>
              <td className="px-4 py-3 text-sm text-gray-700 space-x-3">
                <button className="text-indigo-600 font-semibold hover:underline">Edit</button>
                <button className="text-red-600 font-semibold hover:underline">Delete</button>
              </td>
            </tr>

          </tbody>
        </table>
      </div>

      {/* Pagination (optional) */}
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

export default Roles;
