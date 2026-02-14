import React, { useState } from "react";
import {
  Bell,
  Lock,
  User,
  Palette,
} from "lucide-react";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section className="space-y-8 animate-fadeIn">

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Settings
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your account preferences
        </p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white border rounded-2xl p-6 hover:shadow-lg transition">
        <div className="flex items-center gap-3 mb-4">
          <User className="text-indigo-600" />
          <h2 className="text-lg font-semibold">
            Profile Settings
          </h2>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Update your personal information
        </p>

        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          Edit Profile
        </button>
      </div>

      {/* Notification Settings */}
      <div className="bg-white border rounded-2xl p-6 hover:shadow-lg transition">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-green-600" />
          <h2 className="text-lg font-semibold">
            Notifications
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-700">
            Email & in-app notifications
          </span>

          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition
              ${notifications ? "bg-green-500" : "bg-gray-300"}`}
          >
            <span
              className={`bg-white w-4 h-4 rounded-full transition-transform
                ${notifications ? "translate-x-6" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white border rounded-2xl p-6 hover:shadow-lg transition">
        <div className="flex items-center gap-3 mb-4">
          <Lock className="text-rose-600" />
          <h2 className="text-lg font-semibold">
            Security
          </h2>
        </div>

        <button className="text-indigo-600 font-medium hover:underline">
          Change Password
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white border rounded-2xl p-6 hover:shadow-lg transition">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="text-purple-600" />
          <h2 className="text-lg font-semibold">
            Preferences
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-700">
            Dark Mode
          </span>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition
              ${darkMode ? "bg-indigo-600" : "bg-gray-300"}`}
          >
            <span
              className={`bg-white w-4 h-4 rounded-full transition-transform
                ${darkMode ? "translate-x-6" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
          Save Changes
        </button>
      </div>

    </section>
  );
};

export default Settings;