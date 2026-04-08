import React from "react";
import { UserPlus, User, Key, Monitor } from "lucide-react";

const PlatformWorkflow = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Header */}
        <h2 className="text-3xl font-extrabold text-gray-900">
          Simple Workflow{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500">
            Powerful Control
          </span>
        </h2>

        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          Follow these easy steps to get up and running with your employee management.
        </p>

        <div className="mt-4 w-24 h-1 bg-indigo-500 rounded mx-auto"></div>

        {/* Steps Grid */}
        <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch">

          {/* Step 1 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/20 via-blue-500/20 to-indigo-500/20 transition-all duration-500 hover:from-indigo-500/40 hover:to-blue-500/40">
            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              {/* Shine */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="text-sm font-semibold text-indigo-600">
                Step 1
              </div>

              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <UserPlus className="w-8 h-8" />
              </div>

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-[48px]">
                Create Account
              </h3>

              <p className="relative mt-2 text-sm text-gray-600">
                Get started by creating your admin account.
              </p>

            </div>
          </div>

          {/* Step 2 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-green-500/20 via-lime-500/20 to-green-500/20 transition-all duration-500 hover:from-green-500/40 hover:to-lime-500/40">
            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="text-sm font-semibold text-indigo-600">
                Step 2
              </div>

              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-lime-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <User className="w-8 h-8" />
              </div>

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Add Employees
              </h3>

              <p className="relative mt-2 text-sm text-gray-600">
                Add and organize employees in your system.
              </p>

            </div>
          </div>

          {/* Step 3 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-pink-500/20 via-rose-500/20 to-pink-500/20 transition-all duration-500 hover:from-pink-500/40 hover:to-rose-500/40">
            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="text-sm font-semibold text-indigo-600">
                Step 3
              </div>

              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Key className="w-8 h-8" />
              </div>

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Assign Roles & Tasks
              </h3>

              <p className="relative mt-2 text-sm text-gray-600">
                Assign roles and tasks for better workflow.
              </p>

            </div>
          </div>

          {/* Step 4 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/20 via-fuchsia-500/20 to-purple-500/20 transition-all duration-500 hover:from-purple-500/40 hover:to-fuchsia-500/40">
            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="text-sm font-semibold text-indigo-600">
                Step 4
              </div>

              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Monitor className="w-8 h-8" />
              </div>

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Monitor Activity
              </h3>

              <p className="relative mt-2 text-sm text-gray-600">
                Track performance and monitor activities.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PlatformWorkflow;