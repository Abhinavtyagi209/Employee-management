import React, { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Pencil,
  Lock,
  GraduationCap,
  Building2,
  Clock,
  Landmark,
  CreditCard,
  Hash,
  User,
  IdCard
} from "lucide-react";
import axios from "axios";

const Profile = () => {
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [profilePic, setProfilePic] = useState(null);
  const [profilePicFile, setProfilePicFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    employeeID: "",
    department: "",
    joiningDate: "",
    course: "",
    college: "",
    passingYear: "",
    company: "",
    roleExp: "",
    experienceYears: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    accountHolder: "",
    aadhar: "",
    pan: ""
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3000/emp/me", { withCredentials: true });
        console.log("User data fetched:", res.data);
        const userData = res.data.user || res.data;

        setUser(userData);

        setFormData({
          name: userData?.name || "",
          email: userData?.email || "",
          phone: userData?.phone || "",
          location: userData?.location || "",
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    try {
      console.log("Form Data:", formData);
      // 1️⃣ Update UI immediately
      setUser(prev => ({ ...prev, ...formData }));

      // 2️⃣ Close edit mode
      setIsEditing(false);

      // 3️⃣ Send to backend
      await axios.patch("http://localhost:3000/user/updateProfile", formData, {
        withCredentials: true
      });

    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (!user) return <p className="text-red-500">User not found</p>;

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="relative bg-linear-to-br from-indigo-50 to-slate-300 p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-5">
          {/* Avatar + Upload */}
          <div className="relative flex flex-col items-center cursor-pointer"
            onClick={() => document.getElementById('profile-upload').click()}>

            {/* Avatar */}
            <div className="relative w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white
              transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 overflow-hidden">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : user.profilePic ? (
                <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : (
                user.name.slice(0, 2).toUpperCase()
              )}
            </div>

            {/* Nice styled text below avatar */}
            <span className="text-xs text-indigo-500 font-medium mt-2 hover:text-indigo-700 transition">
              Update Photo
            </span>

            {/* Hidden file input */}
            <input
              id="profile-upload"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setProfilePic(URL.createObjectURL(file)); // preview
                  setProfilePicFile(file); // for backend
                }
              }}
              className="hidden"
            />
          </div>

          {/* Name, role, and Active status */}
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">{user.name}</h1>
            <p className="text-sm text-gray-600 mt-1">{user.role || "Employee"}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-green-700">Active Employee</span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">

          {/* Edit Button */}
          <button
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border text-indigo-600 hover:bg-indigo-50 transition duration-300"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Pencil size={16} />
            {isEditing ? "Close Edit" : "Edit Profile"}
          </button>

          {/* Reset Password Button */}
          <button
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border text-red-600 hover:bg-red-50 transition duration-300"
            onClick={() => setIsPasswordOpen(!isPasswordOpen)}
          >
            <Lock size={18} /> {isPasswordOpen ? "Close" : "Reset Password"}
          </button>

        </div>

      </div>

      {/* Edit Form */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isEditing ? "max-h-300 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4"}`}>
        <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6">

          <h2 className="text-xl font-bold text-gray-900">Edit Your Profile</h2>

          {/* PERSONAL */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="input border border-gray-400 rounded-lg px-2 py-2" />
            </div>
          </div>

          {/* WORK */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Work Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                name="employeeID"
                value={formData.employeeID || ""}
                onChange={handleChange}
                placeholder="Employee ID"
                className="input border border-gray-400 rounded-lg px-2 py-2"
              />

              {/* Department Dropdown */}
              <select
                name="department"
                value={formData.department || ""}
                onChange={handleChange}
                className="input border border-gray-400 rounded-lg px-2 py-2"
              >
                <option value="">Select Department</option>
                <option value="HR">HR</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
              </select>

              <input
                name="joiningDate"
                value={formData.joiningDate || ""}
                onChange={handleChange}
                placeholder="Joining Date"
                className="input border border-gray-400 rounded-lg px-2 py-2"
              />

            </div>
          </div>

          {/* EDUCATION */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Course Dropdown */}
              <select
                name="course"
                value={formData.course || ""}
                onChange={handleChange}
                className="input border border-gray-400 rounded-lg px-2 py-2"
              >
                <option value="">Select Course</option>
                <option value="BCA">BCA</option>
                <option value="BTech">BTech</option>
                <option value="MCA">MCA</option>
                <option value="MBA">MBA</option>
                <option value="Other">Other</option>
              </select>

              <input
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="College"
                className="input border border-gray-400 rounded-lg px-2 py-2"
              />

              {/* Passing Year Dropdown */}
              <select
                name="passingYear"
                value={formData.passingYear || ""}
                onChange={handleChange}
                className="input border border-gray-400 rounded-lg px-2 py-2"
              >
                <option value="">Select Year</option>
                {Array.from({ length: 30 }, (_, i) => {
                  const year = new Date().getFullYear() - i;
                  return <option key={year} value={year}>{year}</option>;
                })}
              </select>

            </div>
          </div>

          {/* EXPERIENCE */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Experience</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="company" value={formData.company || ""} onChange={handleChange} placeholder="Company" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="roleExp" value={formData.roleExp || ""} onChange={handleChange} placeholder="Role" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="experienceYears" value={formData.experienceYears || ""} onChange={handleChange} placeholder="Experience (Years)" className="input border border-gray-400 rounded-lg px-2 py-2" />
            </div>
          </div>

          {/* BANK */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="bankName" value={formData.bankName || ""} onChange={handleChange} placeholder="Bank Name" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="accountNumber" value={formData.accountNumber || ""} onChange={handleChange} placeholder="Account Number" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="ifsc" value={formData.ifsc || ""} onChange={handleChange} placeholder="IFSC Code" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="accountHolder" value={formData.accountHolder || ""} onChange={handleChange} placeholder="Account Holder Name" className="input border border-gray-400 rounded-lg px-2 py-2" />
            </div>
          </div>

          {/* DOCUMENTS */}
          <div>
            <h3 className="text-md font-semibold text-indigo-600 mb-3">Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="aadhar" value={formData.aadhar || ""} onChange={handleChange} placeholder="Aadhar Number" className="input border border-gray-400 rounded-lg px-2 py-2" />
              <input name="pan" value={formData.pan || ""} onChange={handleChange} placeholder="PAN Number" className="input border border-gray-400 rounded-lg px-2 py-2" />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-md">
              Save Changes
            </button>
            <button onClick={() => setIsEditing(false)} className="px-5 py-2 border rounded-xl hover:bg-gray-100 transition">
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

        {/* Personal Info */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Personal Information</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Mail size={16} className="text-gray-500" />Email</div><span className="font-medium text-gray-900">{user.email}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Phone size={16} className="text-gray-500" />Phone</div><span className="font-medium text-gray-900">{user.phone || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><MapPin size={16} className="text-gray-500" />Location</div><span className="font-medium text-gray-900">{user.location || "-"}</span></li>
          </ul>
        </div>

        {/* Work Info */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Work Information</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Briefcase size={16} className="text-gray-500" />Employee ID</div><span className="font-medium text-gray-900">{user.employeeID || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Briefcase size={16} className="text-gray-500" />Department</div><span className="font-medium text-gray-900">{user.department || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Calendar size={16} className="text-gray-500" />Joining Date</div><span className="font-medium text-gray-900">{user.joiningDate?.slice(0, 10) || "-"}</span></li>
          </ul>
        </div>

        {/* Education */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Education</h2>
          <ul className="space-y-4 text-sm">

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <GraduationCap size={16} className="text-gray-500" />
                Course
              </div>
              <span className="font-medium text-gray-900">
                {user.course || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Building2 size={16} className="text-gray-500" />
                College
              </div>
              <span className="font-medium text-gray-900">
                {user.college || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Calendar size={16} className="text-gray-500" />
                Passing Year
              </div>
              <span className="font-medium text-gray-900">
                {user.passingYear || "-"}
              </span>
            </li>

          </ul>
        </div>

        {/* Experience */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Experience</h2>
          <ul className="space-y-4 text-sm">

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Building2 size={16} className="text-gray-500" />
                Company
              </div>
              <span className="font-medium text-gray-900">
                {user.company || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Briefcase size={16} className="text-gray-500" />
                Role
              </div>
              <span className="font-medium text-gray-900">
                {user.roleExp || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Clock size={16} className="text-gray-500" />
                Years
              </div>
              <span className="font-medium text-gray-900">
                {user.experienceYears || "-"}
              </span>
            </li>

          </ul>
        </div>

        {/* Bank Details */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Bank Details</h2>
          <ul className="space-y-4 text-sm">

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Landmark size={16} className="text-gray-500" />
                Bank Name
              </div>
              <span className="font-medium text-gray-900">
                {user.bankName || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <CreditCard size={16} className="text-gray-500" />
                Account Number
              </div>
              <span className="font-medium text-gray-900">
                {user.accountNumber || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <Hash size={16} className="text-gray-500" />
                IFSC Code
              </div>
              <span className="font-medium text-gray-900">
                {user.ifsc || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <User size={16} className="text-gray-500" />
                Account Holder
              </div>
              <span className="font-medium text-gray-900">
                {user.accountHolder || "-"}
              </span>
            </li>

          </ul>
        </div>

        {/* Documents */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Documents</h2>
          <ul className="space-y-4 text-sm">

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <IdCard size={16} className="text-gray-500" />
                Aadhar Number
              </div>
              <span className="font-medium text-gray-900">
                {user.aadhar || "-"}
              </span>
            </li>

            <li className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-gray-500">
                <IdCard size={16} className="text-gray-500" />
                PAN Number
              </div>
              <span className="font-medium text-gray-900">
                {user.pan || "-"}
              </span>
            </li>

          </ul>
        </div>

      </div>
    </div>
  );
};

export default Profile;