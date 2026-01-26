import React from "react";
import { UserPlus, Key, Edit, UserX } from "lucide-react";

const RoleBasedAccess = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Header */}
        <h2 className="text-4xl font-extrabold text-gray-900">
          Complete{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500">
            Employee Lifecycle Management
          </span>
        </h2>

        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          Manage everything from onboarding to offboarding — all in one dashboard.
        </p>

        <div className="mt-4 w-24 h-1 bg-indigo-500 rounded mx-auto"></div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition-transform duration-500">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white hover:scale-105 transition-transform duration-500">
              <UserPlus className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">
              Add & Manage Employees
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Quickly onboard and organize your workforce.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition-transform duration-500">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white hover:scale-105 transition-transform duration-500">
              <Key className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">
              Assign Roles & Permissions
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Control access with ease for every user.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition-transform duration-500">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white hover:scale-105 transition-transform duration-500">
              <Edit className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-800">
              Update Employee Information
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Keep details updated in real-time.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition-transform duration-500">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white hover:scale-105 transition-transform duration-500">
              <UserX className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 class="mt-4 text-xl font-semibold text-gray-800">
              Remove or Deactivate Accounts
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Securely offboard employees.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RoleBasedAccess;
