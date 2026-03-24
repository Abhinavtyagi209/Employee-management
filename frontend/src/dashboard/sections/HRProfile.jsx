import React, { useState } from "react";
import {
  Mail, Phone, MapPin, Briefcase, Calendar, Pencil, Lock,
  GraduationCap, Building2, Clock, Landmark, CreditCard,
  Hash, User, IdCard, Users, ClipboardList, DollarSign, ShieldCheck
} from "lucide-react";

const Profile = () => {
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [profilePic, setProfilePic] = useState(null);
  const [profilePicFile, setProfilePicFile] = useState(null);

    const [passwordData, setPasswordData] = useState({
      oldPassword: "",
      newPassword: ""
    });

  const [user, setUser] = useState({
    name: "Anjali Verma",
    email: "hr@company.com",
    phone: "9876543210",
    location: "Delhi",

    company: "Tech Pvt Ltd",
    role: "HR Manager",
    department: "Human Resources",
    joiningDate: "2021-05-10",

    totalEmployees: "120",
    activeJobs: "8",
    interviewsScheduled: "15",

    payrollCycle: "Monthly",
    salaryProcessed: "₹25L",

    complianceStatus: "Completed",
    documentsVerified: "Yes"
  });

  const [formData, setFormData] = useState(user);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    setUser(formData);
    setIsEditing(false);
  };

  const handleResetPassword = () => {
    if (!passwordData.oldPassword) {
      alert("Enter old password");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Password Reset:", passwordData);

    // reset fields
    setPasswordData({
      oldPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setIsPasswordOpen(false);
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="bg-linear-to-br from-indigo-50 to-slate-300 p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

        <div className="flex items-center gap-5">

          {/* Avatar + Upload */}
          <div
            className="relative flex flex-col items-center cursor-pointer"
            onClick={() => document.getElementById("profile-upload").click()}
          >
            <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white overflow-hidden">
              {profilePic ? (
                <img src={profilePic} className="w-full h-full object-cover rounded-full" />
              ) : user.profilePic ? (
                <img src={user.profilePic} className="w-full h-full object-cover rounded-full" />
              ) : (
                user.name.slice(0, 2).toUpperCase()
              )}
            </div>

            <span className="text-xs text-indigo-500 mt-2 hover:text-indigo-700">
              Update Photo
            </span>

            <input
              id="profile-upload"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setProfilePic(URL.createObjectURL(file));
                  setProfilePicFile(file);
                }
              }}
              className="hidden"
            />
          </div>

          {/* Name + Role */}
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-sm text-gray-600">{user.role || "Employee"}</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 border rounded-xl text-indigo-600 flex items-center gap-2"
          >
            <Pencil size={16} />
            {isEditing ? "Close" : "Edit"}
          </button>

          <button
            onClick={() => setIsPasswordOpen(!isPasswordOpen)}
            className="px-4 py-2 border rounded-xl text-red-600 flex items-center gap-2"
          >
            <Lock size={16} />
            Reset Password
          </button>
        </div>
      </div>

      {/* Edit Form */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isEditing
            ? "max-h-500 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-4"
          }`}
      >
        <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">

          <h2 className="text-xl font-bold text-gray-900">
            Edit Your Profile
          </h2>

          {/* HR Information */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              HR Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Company Details */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              Company Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Role"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                placeholder="Joining Date"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Employee Management */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              Employee Management
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="totalEmployees"
                value={formData.totalEmployees}
                onChange={handleChange}
                placeholder="Total Employees"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="activeJobs"
                value={formData.activeJobs}
                onChange={handleChange}
                placeholder="Active Jobs"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="interviewsScheduled"
                value={formData.interviewsScheduled}
                onChange={handleChange}
                placeholder="Interviews Scheduled"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Payroll */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              Payroll
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="payrollCycle"
                value={formData.payrollCycle}
                onChange={handleChange}
                placeholder="Payroll Cycle"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="salaryProcessed"
                value={formData.salaryProcessed}
                onChange={handleChange}
                placeholder="Salary Processed"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Compliance */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              Compliance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="complianceStatus"
                value={formData.complianceStatus}
                onChange={handleChange}
                placeholder="Status"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="documentsVerified"
                value={formData.documentsVerified}
                onChange={handleChange}
                placeholder="Documents Verified"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Documents */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">
              Documents
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="aadhar"
                value={formData.aadhar || ""}
                onChange={handleChange}
                placeholder="Aadhar Number"
                className="border rounded-lg px-3 py-2"
              />
              <input
                name="pan"
                value={formData.pan || ""}
                onChange={handleChange}
                placeholder="PAN Number"
                className="border rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-5 py-2 border rounded-xl"
            >
              Cancel
            </button>
          </div>

        </div>
      </div>

      {/* Reset Password Dropdown */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isPasswordOpen ? "max-h-75 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4"}`}>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mt-4">

          <h2 className="text-lg font-bold text-gray-900 mb-4">Reset Password</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="password"
              placeholder="Old Password"
              value={passwordData.oldPassword}
              onChange={(e) => setPasswordData({ ...passwordData, oldPassword: e.target.value })}
              className="input border border-gray-400 rounded-lg px-2 py-2"
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              className="input border border-gray-400 rounded-lg px-2 py-2"
            />

          </div>

          <div className="flex gap-3 pt-4">
            <button
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Reset Password
            </button>

            <button
              onClick={() => setIsPasswordOpen(false)}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>

        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Card Wrapper Style */}
        {[
          {
            title: "HR Information",
            items: [
              { icon: Mail, label: "Email", value: user.email },
              { icon: Phone, label: "Phone", value: user.phone },
              { icon: MapPin, label: "Location", value: user.location }
            ]
          },
          {
            title: "Company Details",
            items: [
              { icon: Building2, label: "Company", value: user.company },
              { icon: Briefcase, label: "Role", value: user.role },
              { icon: Calendar, label: "Joining", value: user.joiningDate }
            ]
          },
          {
            title: "Employee Management",
            items: [
              { icon: Users, label: "Total Employees", value: user.totalEmployees },
              { icon: ClipboardList, label: "Active Jobs", value: user.activeJobs },
              { icon: Calendar, label: "Interviews", value: user.interviewsScheduled }
            ]
          },
          {
            title: "Payroll",
            items: [
              { icon: DollarSign, label: "Payroll Cycle", value: user.payrollCycle },
              { icon: DollarSign, label: "Salary Processed", value: user.salaryProcessed }
            ]
          },
          {
            title: "Compliance",
            items: [
              { icon: ShieldCheck, label: "Status", value: user.complianceStatus },
              { icon: IdCard, label: "Documents Verified", value: user.documentsVerified }
            ]
          },
          {
            title: "Documents",
            items: [
              { icon: IdCard, label: "Aadhar Number", value: user.aadhar },
              { icon: IdCard, label: "PAN Number", value: user.pan }
            ]
          }
        ].map((section, idx) => (
          <div
            key={idx}
            className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 
            transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative overflow-hidden"
          >
            {/* Top Gradient Line */}
            <div className="absolute top-0 left-0 w-full h-1 "></div>

            {/* Title */}
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {section.title}
            </h2>

            {/* Items */}
            <ul className="space-y-4 text-sm">
              {section.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li
                    key={i}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 text-gray-600">

                      {/* Icon Circle */}
                      <div className="p-2 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 transition">
                        <Icon size={16} className="text-indigo-600" />
                      </div>

                      {item.label}
                    </div>

                    <span className="font-medium text-gray-900">
                      {item.value || "-"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Profile;