import React from "react";
import { UserX } from "lucide-react";

const InactiveAccounts = () => {

  const inactiveAccounts = [
    { id: 1, name: "Suresh Kumar", role: "Staff", inactiveSince: "10 Jan 2026" },
    { id: 2, name: "Pooja Mehta", role: "Manager", inactiveSince: "12 Jan 2026" },
    { id: 3, name: "Ankit Verma", role: "Staff", inactiveSince: "15 Jan 2026" },
    { id: 4, name: "Neha Singh", role: "Admin", inactiveSince: "18 Jan 2026" },
    { id: 5, name: "Ravi Patel", role: "Staff", inactiveSince: "20 Jan 2026" },
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <UserX className="text-red-600" />
          <h2 className="text-xl font-semibold text-gray-800">
            Inactive Accounts
          </h2>
        </div>

        {/* Count */}
        <span className="bg-red-100 text-red-600 text-sm font-semibold px-3 py-1 rounded-full">
          5
        </span>
      </div>

      {/* List */}
      <ul className="space-y-3">
        {inactiveAccounts.map((user) => (
          <li
            key={user.id}
            className="flex justify-between items-center border border-gray-200 rounded-md px-4 py-2"
          >
            <div>
              <p className="text-gray-700 font-medium">{user.name}</p>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>

            <span className="text-sm text-gray-500">
              Inactive since {user.inactiveSince}
            </span>
          </li>
        ))}
      </ul>

    </section>
  );
};

export default InactiveAccounts;
