import { Link } from "react-router-dom";

const PlatformOverview = () => {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-indigo-100 via-white to-blue-50">
      <div className="max-w-7xl gap-28 mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            All-in-One Employee <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Management Platform
            </span>
          </h1>

          <p className="mt-5 text-gray-600 text-lg max-w-lg">
            Streamline employee management, assign roles, and track performance —
            all from one powerful and intuitive dashboard.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap">

            {/* Primary CTA */}
            <Link
              to="/signin"
              className="
                relative px-6 py-3 rounded-md text-white font-medium
                bg-gradient-to-r from-indigo-600 to-purple-600
                transition-all duration-300
                hover:scale-105 hover:shadow-xl
              "
            >
              Get Started
            </Link>

            {/* Secondary CTA */}
            <button
              className="
                px-6 py-3 rounded-md border border-gray-300
                transition-all duration-300
                hover:bg-gray-100 hover:scale-105
              "
            >
              Live Demo
            </button>

          </div>

          {/* Trust Line */}
          <p className="mt-4 text-sm text-gray-500">
            Trusted by teams for managing employees efficiently 🚀
          </p>
        </div>

        {/* Right Dashboard Preview */}
        <div className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20">

          <div className="relative bg-white/60 backdrop-blur-2xl rounded-2xl p-6 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden">

            {/* Shine Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
              <div className="absolute -left-1/2 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-full transition-all duration-1000"></div>
            </div>

            {/* Header */}
            <h3 className="relative font-semibold text-gray-700">
              Dashboard Overview
            </h3>

            {/* Stats */}
            <div className="mt-4 space-y-3">

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Total Employees</span>
                <span className="font-semibold">128</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Active Employees</span>
                <span className="font-semibold text-green-600">112</span>
              </div>

            </div>

            {/* Activity */}
            <div className="mt-4 border-t pt-3">
              <p className="text-xs text-gray-500 mb-1">Recent Activity</p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li className="hover:text-indigo-600 transition">
                  • New employee added
                </li>
                <li className="hover:text-indigo-600 transition">
                  • Role updated
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PlatformOverview;