import React, { useEffect, useState } from "react";
import {
  Mail, Phone, MapPin, Briefcase, Calendar, Pencil, Lock,
  GraduationCap, Building2, Clock, Landmark, CreditCard,
  Hash, User, IdCard
} from "lucide-react";
import axios from "axios";

const Profile = () => {

  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", location: "",
    employeeID: "", department: "", joiningDate: "",
    course: "", college: "", passingYear: "",
    company: "", roleExp: "", experienceYears: "",
    bankName: "", accountNumber: "", ifsc: "", accountHolder: "",
    aadhar: "", pan: ""
  });

  // ✅ FETCH USER
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/emp/me", {
          withCredentials: true
        });

        const data = res.data.user || res.data;

        setUser(data);

        // ✅ IMPORTANT: fill ALL fields
        setFormData({
          name: data?.name || "",
          email: data?.email || "",
          phone: data?.phone || "",
          location: data?.location || "",
          employeeID: data?.employeeID || "",
          department: data?.department || "",
          joiningDate: data?.joiningDate || "",
          course: data?.course || "",
          college: data?.college || "",
          passingYear: data?.passingYear || "",
          company: data?.company || "",
          roleExp: data?.roleExp || "",
          experienceYears: data?.experienceYears || "",
          bankName: data?.bankName || "",
          accountNumber: data?.accountNumber || "",
          ifsc: data?.ifsc || "",
          accountHolder: data?.accountHolder || "",
          aadhar: data?.aadhar || "",
          pan: data?.pan || ""
        });

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // ✅ INPUT CHANGE
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // ✅ SAVE PROFILE
  const handleSave = async () => {
    try {
      const res = await axios.patch(
        "http://localhost:3000/emp/updateProfile",
        formData,
        { withCredentials: true }
      );

      // ✅ IMPORTANT FIX: use backend response
      const updatedUser = res.data.user;

      setUser(updatedUser);
      setFormData(updatedUser);

      setIsEditing(false);

    } catch (err) {
      console.error("Save Error:", err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found</p>;

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="bg-gray-100 p-6 rounded-xl flex justify-between">
        <h1 className="text-xl font-bold">{user.name}</h1>

        <button onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Close" : "Edit"}
        </button>
      </div>

      {/* EDIT FORM */}
      {isEditing && (
        <div className="bg-white p-4 rounded shadow space-y-4">

          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
          <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
          <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" />

          <input name="employeeID" value={formData.employeeID} onChange={handleChange} placeholder="Employee ID" />
          <input name="department" value={formData.department} onChange={handleChange} placeholder="Department" />
          <input name="joiningDate" value={formData.joiningDate} onChange={handleChange} placeholder="Joining Date" />

          <input name="course" value={formData.course} onChange={handleChange} placeholder="Course" />
          <input name="college" value={formData.college} onChange={handleChange} placeholder="College" />
          <input name="passingYear" value={formData.passingYear} onChange={handleChange} placeholder="Passing Year" />

          <input name="company" value={formData.company} onChange={handleChange} placeholder="Company" />
          <input name="roleExp" value={formData.roleExp} onChange={handleChange} placeholder="Role" />
          <input name="experienceYears" value={formData.experienceYears} onChange={handleChange} placeholder="Experience" />

          <input name="bankName" value={formData.bankName} onChange={handleChange} placeholder="Bank Name" />
          <input name="accountNumber" value={formData.accountNumber} onChange={handleChange} placeholder="Account Number" />
          <input name="ifsc" value={formData.ifsc} onChange={handleChange} placeholder="IFSC" />
          <input name="accountHolder" value={formData.accountHolder} onChange={handleChange} placeholder="Account Holder" />

          <input name="aadhar" value={formData.aadhar} onChange={handleChange} placeholder="Aadhar" />
          <input name="pan" value={formData.pan} onChange={handleChange} placeholder="PAN" />

          <button onClick={handleSave} className="bg-blue-500 text-white px-4 py-2">
            Save
          </button>
        </div>
      )}

      {/* ✅ DISPLAY SEPARATELY (FIXED) */}

      <div className="grid grid-cols-2 gap-6">

        {/* PERSONAL */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Personal</h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Location: {user.location}</p>
        </div>

        {/* WORK */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Work</h2>
          <p>ID: {user.employeeID}</p>
          <p>Dept: {user.department}</p>
          <p>Joining: {user.joiningDate}</p>
        </div>

        {/* EDUCATION */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Education</h2>
          <p>Course: {user.course}</p>
          <p>College: {user.college}</p>
          <p>Year: {user.passingYear}</p>
        </div>

        {/* EXPERIENCE */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Experience</h2>
          <p>Company: {user.company}</p>
          <p>Role: {user.roleExp}</p>
          <p>Years: {user.experienceYears}</p>
        </div>

        {/* BANK */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Bank</h2>
          <p>Bank: {user.bankName}</p>
          <p>Account: {user.accountNumber}</p>
          <p>IFSC: {user.ifsc}</p>
        </div>

        {/* DOCUMENTS */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-bold">Documents</h2>
          <p>Aadhar: {user.aadhar}</p>
          <p>PAN: {user.pan}</p>
        </div>

      </div>

    </div>
  );
};

export default Profile;