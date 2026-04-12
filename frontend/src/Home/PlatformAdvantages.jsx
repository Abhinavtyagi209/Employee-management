import React from "react";
import { CheckCircle } from "lucide-react";

const PlatformAdvantages = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Header */}
        <h2 className="text-3xl font-extrabold text-gray-900">
          Designed to Simplify{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500">
            Team Management
          </span>
        </h2>

        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover what makes our platform efficient and effortless for modern teams.
        </p>

        <div className="mt-4 w-24 h-1 bg-indigo-500 rounded mx-auto"></div>

        {/* Advantages Grid */}
        <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 items-stretch">

          {/* Card 1 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/20 via-blue-500/20 to-indigo-500/20 transition-all duration-500 hover:from-indigo-500/40 hover:to-blue-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              {/* Shine */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <CheckCircle className="relative w-8 h-8 text-indigo-500" />

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Centralized Employee Data
              </h3>

              <p className="relative mt-2 text-sm text-gray-600 min-h-10">
                Manage all employee records in one secure place.
              </p>

            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-green-500/20 via-teal-500/20 to-green-500/20 transition-all duration-500 hover:from-green-500/40 hover:to-teal-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <CheckCircle className="relative w-8 h-8 text-green-500" />

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Time-Saving Operations
              </h3>

              <p className="relative mt-2 text-sm text-gray-600 min-h-10">
                Automate repetitive tasks and boost productivity.
              </p>

            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-pink-500/20 via-rose-500/20 to-pink-500/20 transition-all duration-500 hover:from-pink-500/40 hover:to-rose-500/40">

            <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-400">
                <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
              </div>

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <CheckCircle className="relative w-8 h-8 text-pink-500" />

              <h3 className="relative mt-4 text-lg font-bold text-gray-800 min-h-12">
                Clean & User-Friendly Interface
              </h3>

              <p className="relative mt-2 text-sm text-gray-600 min-h-10">
                Intuitive design for seamless user experience.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PlatformAdvantages;