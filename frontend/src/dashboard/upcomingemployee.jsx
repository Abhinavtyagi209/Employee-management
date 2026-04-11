import { useEffect, useState } from "react";

const NewJoiners = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch upcoming employees
  const fetchUpcoming = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/user/employees/upcoming");
      const data = await res.json();

      setUsers(data.users || data);

    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify employee
  const verifyUser = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:3000/user/employees/verify/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      if (res.ok) {
        // ⚡ remove user instantly from UI
        setUsers((prev) => prev.filter((user) => user._id !== id));
        alert("Employee Verified ✅");
      } else {
        alert(data.message || "Verification failed");
      }

    } catch (err) {
      console.error("Verification failed:", err);
    }
  };

  useEffect(() => {
    fetchUpcoming();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Upcoming Employees</h1>

      <div className="bg-white shadow rounded-xl p-4">

        {loading ? (
          <p>Loading...</p>
        ) : users.length === 0 ? (
          <p className="text-gray-500">No upcoming employees</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-b">
                  <td className="py-2">{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      onClick={() => verifyUser(user._id)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Verify
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>
    </div>
  );
};

export default NewJoiners;