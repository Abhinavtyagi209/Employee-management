import React from "react";
import { CheckCircle } from "lucide-react";

const PlatformAdvantages = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Section Header */}
        <h2 className="text-3xl font-extrabold text-gray-900">
          Designed to Simplify{' '}
          <span className="bg-clip-text text-transparent  bg-linear-to-r from-green-500 via-teal-500 to-cyan-500">
            Team Management
          </span>
        </h2>

        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover what makes our platform efficient and effortless for modern teams.
        </p>

        <div className="mt-4 w-24 h-1 bg-indigo-500 rounded mx-auto"></div>

        {/* Advantages Grid */}
        <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">

          {/* Advantage 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-500 flex flex-col items-start">
            <CheckCircle className="w-8 h-8 text-indigo-500" aria-hidden="true" />
            <p className="mt-4 text-lg font-semibold text-gray-800">
              Centralized Employee Data
            </p>
          </div>

          {/* Advantage 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-500 flex flex-col items-start">
            <CheckCircle className="w-8 h-8 text-indigo-500" aria-hidden="true" />
            <p className="mt-4 text-lg font-semibold text-gray-800">
              Time-Saving Operations
            </p>
          </div>

          {/* Advantage 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-500 flex flex-col items-start">
            <CheckCircle className="w-8 h-8 text-indigo-500" aria-hidden="true" />
            <p className="mt-4 text-lg font-semibold text-gray-800">
              Clean & User-Friendly Interface
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PlatformAdvantages;
