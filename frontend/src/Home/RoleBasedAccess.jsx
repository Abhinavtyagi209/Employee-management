import React from "react";
import { UserPlus, Key, Edit, UserX } from "lucide-react";

const RoleBasedAccess = () => {
  return (
    <section className="py-24 bg-liner-to-b from-slate-50 to-white">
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
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-blue-500/20 transition-all duration-500 hover:from-indigo-500/40 hover:to-blue-500/40">

            {/* Glass Layer */}
            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden">

              {/* Moving Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              {/* Soft Inner Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Icon */}
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <UserPlus className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="relative mt-4 text-xl font-bold text-gray-800">
                Add & Manage Employees
              </h3>

              {/* Description */}
              <p className="relative mt-2 text-sm text-gray-600">
                Quickly onboard and organize your workforce.
              </p>

            </div>
          </div>

          {/* card 2 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-teal-500/20 via-cyan-500/20 to-blue-500/20 transition-all duration-500 hover:from-teal-500/40 hover:to-cyan-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Key className="w-8 h-8" />
              </div>

              <h3 className="relative mt-4 text-xl font-bold text-gray-800">
                Assign Roles & Permissions
              </h3>

              <p className="relative mt-2 text-sm text-gray-600">
                Control access with ease for every user.
              </p>

            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-pink-500/20 via-rose-500/20 to-pink-500/20 transition-all duration-500 hover:from-pink-500/40 hover:to-rose-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              {/* Inner Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Icon */}
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Edit className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="relative mt-4 text-xl font-bold text-gray-800 min-h-14">
                Update Employee Information
              </h3>

              {/* Description */}
              <p className="relative mt-2 text-sm text-gray-600">
                Keep details updated in real-time.
              </p>

            </div>
          </div>

          {/* Card 4 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-red-500/20 via-orange-500/20 to-yellow-500/20 transition-all duration-500 hover:from-red-500/40 hover:to-orange-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              {/* Inner Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              {/* Icon */}
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <UserX className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="relative mt-4 text-xl font-bold text-gray-800 min-h-[56px]">
                Remove or Deactivate Accounts
              </h3>

              {/* Description */}
              <p className="relative mt-2 text-sm text-gray-600">
                Securely offboard employees.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RoleBasedAccess;
