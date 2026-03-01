import { Briefcase } from "lucide-react";
import React, { useState } from "react";

const CreateJob = () => {
    const [formData, setFormData] = useState({
        title: "",
        department: "",
        location: "",
        type: "",
        salary: "",
        deadline: "",
        description: "",
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Validation Logic
    const validate = () => {
        const newErrors = {};

        if (!formData.title.trim()) newErrors.title = "Job title is required";
        if (!formData.department.trim())
            newErrors.department = "Department is required";
        if (!formData.location.trim())
            newErrors.location = "Location is required";
        if (!formData.type) newErrors.type = "Select job type";
        if (!formData.salary) newErrors.salary = "Salary is required";
        if (!formData.deadline) newErrors.deadline = "Application deadline required";
        if (!formData.description.trim())
            newErrors.description = "Job description required";

        return newErrors;
    };

    // Handle Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const existingJobs =
            JSON.parse(localStorage.getItem("jobs")) || [];

        const newJob = {
            id: Date.now(),
            ...formData,
            createdAt: new Date().toISOString(),
        };

        localStorage.setItem(
            "jobs",
            JSON.stringify([...existingJobs, newJob])
        );

        setSuccess("Job created successfully!");
        setErrors({});
        setFormData({
            title: "",
            department: "",
            location: "",
            type: "",
            salary: "",
            deadline: "",
            description: "",
        });

        setTimeout(() => setSuccess(""), 3000);
    };

    return (
        <section className="space-y-8">
            {/* Header */}
            <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-3 rounded-xl">
                    <Briefcase className="text-indigo-600" size={28} />
                </div>

                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900">
                        Create New Job
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Fill the details to post a new job opening
                    </p>
                </div>
            </div>

            {/* Success Message */}
            {success && (
                <div className="bg-green-100 text-green-700 px-4 py-3 rounded-xl">
                    {success}
                </div>
            )}

            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Job Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Job Title
                            </label>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Frontend Developer"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.title && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.title}
                                </p>
                            )}
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Department
                            </label>
                            <input
                                type="text"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.department && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.department}
                                </p>
                            )}
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                placeholder="e.g. Delhi, Remote, Bangalore"
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.location && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.location}
                                </p>
                            )}
                        </div>

                        {/* Job Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Job Type
                            </label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="">Select Type</option>
                                <option value="Full-Time">Full-Time</option>
                                <option value="Part-Time">Part-Time</option>
                                <option value="Internship">Internship</option>
                            </select>
                            {errors.type && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.type}
                                </p>
                            )}
                        </div>

                        {/* Salary */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Salary
                            </label>
                            <input
                                type="number"
                                name="salary"
                                placeholder="e.g. 500000 (Annual Salary in INR)"
                                value={formData.salary}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.salary && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.salary}
                                </p>
                            )}
                        </div>

                        {/* Deadline */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Application Deadline
                            </label>
                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.deadline && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.deadline}
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Job Description
                        </label>
                        <textarea
                            rows="5"
                            name="description"
                            placeholder="Describe responsibilities, required skills, experience level, and benefits..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-400 rounded-xl focus:ring-2 focus:ring-indigo-500"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-indigo-700 transition"
                        >
                            Create Job
                        </button>
                    </div>

                </form>
            </div>
        </section>
    );
};

export default CreateJob;