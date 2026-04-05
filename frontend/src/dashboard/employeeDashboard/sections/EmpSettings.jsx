import React from "react";
import { Settings as SettingsIcon } from "lucide-react";

const EmpSettings = () => {
  return (
    <section className="bg-white rounded-lg shadow-md p-6 space-y-8">

      {/* Page Title */}
      <div className="flex items-center space-x-3">
        <SettingsIcon size={28} className="text-indigo-600" />
        <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
      </div>
      <p className="text-gray-500">
        Manage your account preferences and configurations.
      </p>

      {/* Account Section */}
      <div className="border border-gray-200 rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-700">Account</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-600">Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="border border-gray-200 rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-700">Security</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm text-gray-600">New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-600">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="border border-gray-200 rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-700">
          Notification Preferences
        </h2>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="emailNotifications"
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
          />
          <label htmlFor="emailNotifications" className="text-sm text-gray-600">
            Enable email notifications
          </label>
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="smsNotifications"
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
          />
          <label htmlFor="smsNotifications" className="text-sm text-gray-600">
            Enable SMS notifications
          </label>
        </div>
      </div>

      {/* Save Changes Button */}
      <div className="text-right">
        <button className="bg-indigo-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Save Changes
        </button>
      </div>
    </section>
  );
};

export default EmpSettings;
