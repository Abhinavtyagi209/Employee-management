import React from "react";
import { X } from "lucide-react";

const EditProfileDrawer = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="flex-1 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="w-full sm:w-105 h-full bg-white shadow-2xl
        animate-slide-in-right p-6 flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            Edit Profile
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 space-y-4">
          <Input label="Full Name" defaultValue="Ayush Srivastav" />
          <Input label="Email" defaultValue="ayush@gmail.com" />
          <Input label="Phone" defaultValue="+91 9XXXXXXXXX" />
          <Input label="Location" defaultValue="India" />

          <div>
            <label className="text-sm text-gray-600">Role</label>
            <input
              disabled
              value="Frontend Developer"
              className="w-full mt-1 px-3 py-2 border rounded-lg bg-gray-100 text-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-xl border hover:bg-gray-50"
          >
            Cancel
          </button>
          <button className="flex-1 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, defaultValue }) => (
  <div>
    <label className="text-sm text-gray-600">{label}</label>
    <input
      defaultValue={defaultValue}
      className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 outline-none"
    />
  </div>
);

export default EditProfileDrawer;
