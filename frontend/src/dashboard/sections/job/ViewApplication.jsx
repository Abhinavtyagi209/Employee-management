import React from "react";
import { FileText, Mail, Phone, Briefcase, Award } from "lucide-react";

const ViewApplication = () => {
  const applications = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      position: "Frontend Developer",
      experience: "2 Years",
      skills: "React, JavaScript, Tailwind",
      resume: "resume_rahul.pdf",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya@gmail.com",
      phone: "6276543210",
      position: "Backend Developer",
      experience: "3 Years",
      skills: "Node.js, Express, MongoDB",
      resume: "resume_priya.pdf",
    },
  ];

  return (
    <section className="bg-gray-100 min-h-screen p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <FileText size={26} className="text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Job Applications
        </h2>
      </div>

      {/* Row Layout */}
      <div className="space-y-6">
        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">

              {/* Left Section */}
              <div className="space-y-3 flex-1">
                <h3 className="text-xl font-semibold text-gray-800">
                  {app.name}
                </h3>

                <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">

                  <p className="flex items-center gap-2">
                    <Mail size={16} className="text-indigo-500" />
                    {app.email}
                  </p>

                  <p className="flex items-center gap-2">
                    <Phone size={16} className="text-green-500" />
                    {app.phone}
                  </p>

                  <p className="flex items-center gap-2">
                    <Briefcase size={16} className="text-blue-500" />
                    {app.position}
                  </p>

                  <p className="flex items-center gap-2">
                    <Award size={16} className="text-yellow-500" />
                    {app.experience}
                  </p>
                </div>

                <p className="text-sm text-gray-600">
                  <span className="font-medium text-gray-700">
                    Skills:
                  </span>{" "}
                  {app.skills}
                </p>
              </div>

              {/* Right Section */}

                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                  View Resume
                </button>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ViewApplication;