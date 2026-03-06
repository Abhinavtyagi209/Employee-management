import React, { useEffect, useState } from "react";
import axios from "axios";
import { Search, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Employees = () => {
  console.log("Employees component rendered");    
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:3000/employee/show");
        setEmployees(res.data);
        console.log("Fetched employees:", res.data);  
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };

    fetchEmployees();
  }, []);
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div className="flex items-center space-x-2">
          <Users size={28} className="text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-800">Employees</h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <Link to="/dashboard/add"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
            + Add Employee
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp, index) => (
              <tr key={emp._id} className="border-b">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{emp.name}</td>
                <td className="px-4 py-3">{emp.role}</td>
                <td className="px-4 py-3">{emp.department}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 rounded text-sm bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
                <td className="px-4 py-3">Edit | Delete</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Employees;
