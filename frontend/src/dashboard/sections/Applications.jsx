import React, { useEffect, useState } from "react";

const Applications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const storedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(storedApplications);
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = applications.map((app) =>
      app.id === id ? { ...app, status: newStatus } : app
    );

    setApplications(updated);
    localStorage.setItem("applications", JSON.stringify(updated));
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Job Applications</h1>

      <div className="space-y-4">
        {applications.length === 0 && (
          <p>No applications yet.</p>
        )}

        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-lg font-semibold">
              {app.fullName}
            </h2>

            <p className="text-sm text-gray-600">
              Applied for: {app.jobTitle}
            </p>

            <p className="text-sm text-gray-600">
              Email: {app.email}
            </p>

            <p className="text-sm">
              Status:
              <span className="ml-2 font-medium">
                {app.status}
              </span>
            </p>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => updateStatus(app.id, "Approved")}
                className="px-4 py-1 bg-green-600 text-white rounded"
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(app.id, "Rejected")}
                className="px-4 py-1 bg-red-600 text-white rounded"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;