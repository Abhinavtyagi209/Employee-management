function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800">
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        <StatCard title="Total Employees" value="128" />
        <StatCard title="Active Employees" value="112" />
        <StatCard title="Inactive Employees" value="16" />
        <StatCard title="Roles" value="4" />
      </div>

      {/* Recent Activity */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">
          Recent Activity
        </h2>

        <ul className="space-y-2 text-gray-600">
          <li>✅ New employee added</li>
          <li>📝 Role updated</li>
          <li>🚫 Employee deactivated</li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800 mt-2">
        {value}
      </h3>
    </div>
  );
}

export default DashboardHome;
