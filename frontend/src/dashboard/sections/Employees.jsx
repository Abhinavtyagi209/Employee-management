import { useEffect, useState } from "react";

const Employees = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCurrent = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token"); // ✅ get token

      const res = await fetch(
        "http://localhost:3000/user/employees/current", // ✅ FIXED PORT
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ REQUIRED
          },
        }
      );

      const data = await res.json();

      if (res.status === 401) {
        alert("Unauthorized! Please login again.");
        return;
      }

      // ✅ safe handling
      setUsers(Array.isArray(data) ? data : data.users || []);

    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrent();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Current Employees</h1>

      <div className="bg-white shadow rounded-xl p-4">
        {loading ? (
          <p>Loading...</p>
        ) : users.length === 0 ? (
          <p>No employees found</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td className="text-green-600">Verified</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Employees;