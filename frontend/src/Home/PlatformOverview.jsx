import { Link } from "react-router-dom";

const PlatformOverview = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            All-in-One Employee <br />
            <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Management Platform
            </span>
          </h1>

          <p className="mt-4 text-gray-600">
            Manage employees, roles and daily operations from a single,
            easy-to-use dashboard.
          </p>

          <div className="mt-6 flex gap-4">
            <Link
              to="/signin"
              className="
                bg-indigo-600 text-white px-6 py-3 rounded-md
                transition-all duration-300
                hover:bg-indigo-700 hover:scale-105 hover:shadow-lg
              "
            >
              Get Started
            </Link>

            <button
              className="
                border px-6 py-3 rounded-md
                transition-all duration-300
                hover:bg-gray-100 hover:scale-105
              "
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div
          className="
            bg-white rounded-lg shadow-lg p-6 space-y-4
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-2xl
          "
        >
          <h3 className="font-medium text-gray-700">
            Dashboard Overview
          </h3>

          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Total Employees</span>
            <span className="font-semibold">128</span>
          </div>

          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Active Employees</span>
            <span className="font-semibold text-green-600">112</span>
          </div>

          <div className="border-t pt-3">
            <p className="text-xs text-gray-500 mb-1">Recent Activity</p>
            <ul className="text-xs text-gray-600 list-disc list-inside">
              <li className="transition hover:text-indigo-600">
                New employee added
              </li>
              <li className="transition hover:text-indigo-600">
                Role updated
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PlatformOverview;
