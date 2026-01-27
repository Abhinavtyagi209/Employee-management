import React, { useState } from "react";
import {
  CirclePlus,
  Search,
  UserCog,
  Briefcase,
  IdCard,
  FileText,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";

const DashboardHeader = () => {
  const [role, setRole] = useState("Assign Roles");
  const [info, setInfo] = useState("Update Info");
  const [openRole, setOpenRole] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);

  return (
    <div className="flex items-center justify-between bg-white p-5 shadow-sm rounded-sm">

      {/* 🔍 Search */}
      <div className="relative w-60">
        <Search
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search employees..."
          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none"
        />
      </div>

      {/* 👉 Actions */}
      <div className="flex items-center space-x-3">

        {/* ➕ Add Employee */}
        <Link
          to="/dashboard/add"
          className="bg-indigo-600 text-white font-medium px-4 py-2 rounded hover:bg-indigo-700 transition flex items-center gap-2"
        >
          <CirclePlus size={18} />
          Add Employee
        </Link>

        {/* 🛡 Assign Roles */}
        <div className="relative">
          <button
            onClick={() => {
              setOpenRole(!openRole);
              setOpenInfo(false);
            }}
            className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition flex items-center gap-2"
          >
            <UserCog size={16} />
            {role}
            <ChevronDown size={14} />
          </button>

          {openRole && (
            <div className="absolute right-0 mt-1 w-44 bg-white border border-gray-300 shadow-md rounded">
              <div
                onClick={() => {
                  setRole("Admin");
                  setOpenRole(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <UserCog size={16} /> Admin
              </div>
              <div
                onClick={() => {
                  setRole("Manager");
                  setOpenRole(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <Briefcase size={16} /> Manager
              </div>
              <div
                onClick={() => {
                  setRole("Staff");
                  setOpenRole(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <IdCard size={16} /> Staff
              </div>
            </div>
          )}
        </div>

        {/* 📝 Update Info */}
        <div className="relative">
          <button
            onClick={() => {
              setOpenInfo(!openInfo);
              setOpenRole(false);
            }}
            className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-50 transition flex items-center gap-2"
          >
            <FileText size={16} />
            {info}
            <ChevronDown size={14} />
          </button>

          {openInfo && (
            <div className="absolute right-0 mt-1 w-52 bg-white border border-gray-300 shadow-md rounded">
              <div
                onClick={() => {
                  setInfo("Personal Details");
                  setOpenInfo(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <IdCard size={16} /> Personal Details
              </div>
              <div
                onClick={() => {
                  setInfo("Job Details");
                  setOpenInfo(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <Briefcase size={16} /> Job Details
              </div>
              <div
                onClick={() => {
                  setInfo("Documents");
                  setOpenInfo(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                <FileText size={16} /> Documents
              </div>
            </div>
          )}
        </div>

        {/* 🚪 Logout */}
        <button className="bg-red-500 text-white font-medium px-4 py-2 rounded hover:bg-red-600 transition flex items-center gap-2">
          <LogOut size={16} />
          Logout
        </button>

      </div>
    </div>
  );
};

export default DashboardHeader;
``
