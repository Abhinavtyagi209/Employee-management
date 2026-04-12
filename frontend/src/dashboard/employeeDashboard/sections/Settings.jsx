import React, { useState } from "react";
import axios from "axios";

const Settings = () => {
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("❌ New passwords do not match");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      alert("❌ Password must be at least 6 characters");
      return;
    }

    try {
      await axios.put(
        "http://localhost:3000/user/update-password",
        {
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword,
        },
        { withCredentials: true }
      );

      alert("✅ Password updated successfully");
      setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "❌ Password update failed");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Change Password</h2>

      <form onSubmit={handlePasswordSave}>
        <input
          type="password"
          name="oldPassword"
          value={passwordForm.oldPassword}
          onChange={handlePasswordChange}
          placeholder="Old Password"
          className="border p-2 w-full mb-3"
          required
        />
        <input
          type="password"
          name="newPassword"
          value={passwordForm.newPassword}
          onChange={handlePasswordChange}
          placeholder="New Password"
          className="border p-2 w-full mb-3"
          required
        />
        <input
          type="password"
          name="confirmPassword"
          value={passwordForm.confirmPassword}
          onChange={handlePasswordChange}
          placeholder="Confirm New Password"
          className="border p-2 w-full mb-3"
          required
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Update Password
        </button>
      </form>
    </div>
  );
};

export default Settings;      