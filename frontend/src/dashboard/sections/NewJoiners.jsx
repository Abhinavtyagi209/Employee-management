import React from "react";
import { Users } from "lucide-react";

const NewJoiners = () => {

  const newJoiners = [
    { id: 1, name: "Rahul Sharma", joiningDate: "12 Jan 2026" },
    { id: 2, name: "Priya Singh", joiningDate: "13 Jan 2026" },
    { id: 3, name: "Amit Kumar", joiningDate: "14 Jan 2026" },
    { id: 4, name: "Neha Verma", joiningDate: "15 Jan 2026" },
    { id: 5, name: "Rohit Gupta", joiningDate: "16 Jan 2026" },
  ];

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="text-indigo-600" />
          <h2 className="text-xl font-semibold text-gray-800">
            New Joiners
          </h2>
        </div>

        {/* Count */}
        <span className="bg-indigo-100 text-indigo-600 text-sm font-semibold px-3 py-1 rounded-full">
          15
        </span>
      </div>

      {/* List */}
      <ul className="space-y-3">
        {newJoiners.map((employee) => (
          <li
            key={employee.id}
            className="flex justify-between items-center border border-gray-200 rounded-md px-4 py-2"
          >
            <span className="text-gray-700 font-medium">
              {employee.name}
            </span>
            <span className="text-sm text-gray-500">
              Joined on {employee.joiningDate}
            </span>
          </li>
        ))}
      </ul>

    </section>
  );
};

export default NewJoiners;
