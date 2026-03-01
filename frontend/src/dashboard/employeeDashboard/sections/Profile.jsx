import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Briefcase, Calendar, Pencil } from "lucide-react";
import axios from "axios";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3000/emp/me", { withCredentials: true });
        console.log("User data fetched:", res.data);
        setUser(res.data);
        setFormData({
          name: res.data.user.name,
          email: res.data.user.email,
          phone: res.data.user.phone || "",
          location: res.data.user.location || "",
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
      const res = await axios.patch("http://localhost:3000/user/updateProfile", formData, {
        withCredentials: true
      });
      setUser(res.data.user);
      setIsEditing(false);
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
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-indigo-400 blur-md opacity-40 group-hover:opacity-70 transition duration-500"></div>
            <div className="relative w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white
              transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">{user.name}</h1>
            <p className="text-sm text-gray-600 mt-1">{user.role || "Employee"}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-green-700">Active Employee</span>
            </div>
          </div>
        </div>

        <button
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl border text-indigo-600 hover:bg-indigo-50 transition duration-300"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Pencil size={16} />
          {isEditing ? "Close Edit" : "Edit Profile"}
        </button>
      </div>

      {/* Edit Form */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isEditing ? "max-h-150 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4"}`}>
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Edit Your Profile</h2>
          <div className="grid grid-cols-1 gap-4">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
            <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 transition" />
            <div className="flex gap-3 pt-2">
              <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md hover:shadow-lg">Save Changes</button>
              <button onClick={() => setIsEditing(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition duration-300">Cancel</button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Personal Info */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Personal Information</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Mail size={16} />Email</div><span className="font-medium text-gray-900">{user.email}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Phone size={16} />Phone</div><span className="font-medium text-gray-900">{user.phone || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><MapPin size={16} />Location</div><span className="font-medium text-gray-900">{user.location || "-"}</span></li>
          </ul>
        </div>

        {/* Work Info */}
        <div className="group bg-white p-6 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Work Information</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Briefcase size={16} />Employee ID</div><span className="font-medium text-gray-900">{user.employeeID || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Briefcase size={16} />Department</div><span className="font-medium text-gray-900">{user.department || "-"}</span></li>
            <li className="flex items-center justify-between"><div className="flex items-center gap-3 text-gray-500"><Calendar size={16} />Joining Date</div><span className="font-medium text-gray-900">{user.joiningDate?.slice(0, 10) || "-"}</span></li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Profile;