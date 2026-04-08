import React, { useEffect, useState } from "react";
import axios from "axios";

const Settings = () => {
  const [form, setForm] = useState({});

  // 🔹 Fetch user (cookie based)
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/settings",
        { withCredentials: true } // 🍪 IMPORTANT
      );

      setForm(res.data.data);

    } catch (err) {
      console.error(err);
      alert("Not logged in");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // 🔹 Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔹 Save
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        "http://localhost:3000/api/settings",
        form,
        { withCredentials: true } // 🍪 IMPORTANT
      );

      alert("✅ Updated successfully");

    } catch (err) {
      console.error(err);
      alert("❌ Update failed");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Settings</h2>

      <form onSubmit={handleSave}>

        <input
          name="name"
          value={form.name || ""}
          onChange={handleChange}
          placeholder="Full Name"
          className="border p-2 w-full mb-3"
        />

        <input
          name="email"
          value={form.email || ""}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 w-full mb-3"
        />

        <input
          name="phone"
          value={form.phone || ""}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-2 w-full mb-3"
        />

        <input
          name="location"
          value={form.location || ""}
          onChange={handleChange}
          placeholder="Location"
          className="border p-2 w-full mb-3"
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          Save Changes
        </button>

      </form>
    </div>
  );
};

export default Settings;