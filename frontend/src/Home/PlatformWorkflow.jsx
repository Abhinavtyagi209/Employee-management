import React from "react";
import { UserPlus, User, Key, Monitor } from "lucide-react";

const PlatformWorkflow = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Header */}
        <h2 className="text-3xl font-extrabold text-gray-900">
          Simple Workflow,{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500">
            Powerful Control
          </span>
        </h2>

        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          Follow these easy steps to get up and running with your employee management.
        </p>

        <div className="mt-4 w-24 h-1 bg-indigo-500 rounded mx-auto"></div>

        {/* Steps Grid */}
        <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* Step 1 */}
          <div className="bg-white rounded-3xl p-6 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-transform duration-500 ease-out flex flex-col items-center">
            <div className="text-sm font-semibold text-indigo-600 mb-2">
              Step 1
            </div>
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white hover:scale-110 transition-transform duration-500">
              <UserPlus className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              Create Account
            </h3>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-3xl p-6 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-transform duration-500 ease-out flex flex-col items-center">
            <div className="text-sm font-semibold text-indigo-600 mb-2">
              Step 2
            </div>
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-lime-500 text-white hover:scale-110 transition-transform duration-500">
              <User className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              Add Employees
            </h3>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-3xl p-6 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-transform duration-500 ease-out flex flex-col items-center">
            <div className="text-sm font-semibold text-indigo-600 mb-2">
              Step 3
            </div>
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white hover:scale-110 transition-transform duration-500">
              <Key className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              Assign Roles & Tasks
            </h3>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-3xl p-6 shadow-md hover:-translate-y-2 hover:shadow-2xl transition-transform duration-500 ease-out flex flex-col items-center">
            <div className="text-sm font-semibold text-indigo-600 mb-2">
              Step 4
            </div>
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white hover:scale-110 transition-transform duration-500">
              <Monitor className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              Monitor Activity
            </h3>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PlatformWorkflow;
