import { CircleX, ClipboardClock } from "lucide-react";
import React, { useState, useEffect } from "react";
import axios from "axios";

const CreateMeeting = () => {
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [employee, setEmployee] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [meetingLink, setMeetingLink] = useState("");

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/employee/show")
      .then(res => {
        console.log(res.data);

        const empNames = res.data.map(item => item.name);

        setEmployees(empNames);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  const addEmployee = () => {
    if (employee && !selectedEmployees.includes(employee)) {
      setSelectedEmployees([...selectedEmployees, employee]);
      setEmployee("");
    }
  };

  const removeEmployee = (emp) => {
    setSelectedEmployees(selectedEmployees.filter(e => e !== emp));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newMeeting = {
      title,
      start,
      end,
      employees: selectedEmployees,
      link: meetingLink,
    };

    const existingMeetings =
      JSON.parse(localStorage.getItem("meetings")) || [];

    const updatedMeetings = [...existingMeetings, newMeeting];

    localStorage.setItem("meetings", JSON.stringify(updatedMeetings));

    setTitle("");
    setStart("");
    setEnd("");
    setEmployee("");
    setSelectedEmployees([]);
    setMeetingLink("");

    alert("Meeting Created ✅");
  };

  return (
    <div className="mt-10 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-10 border border-gray-200">

        <h2 className="flex items-center justify-center gap-2 text-2xl font-semibold text-gray-800 mb-6">
          <ClipboardClock className="text-indigo-600 w-6 h-6" />
          Schedule New Meeting
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Meeting Title
            </label>
            <input
              type="text"
              placeholder="Enter meeting title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="border rounded-lg px-3 py-2"
              required
            />
            <input
              type="time"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="border rounded-lg px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Add Employees
            </label>

            <div className="flex gap-2">
              <select
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Choose employee</option>
                {employees.map((emp, index) => (
                  <option key={index} value={emp}>
                    {emp}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={addEmployee}
                className="bg-indigo-600 text-white px-4 rounded-lg"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
              {selectedEmployees.map((emp, i) => (
                <span
                  key={i}
                  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {emp}
                  <button onClick={() => removeEmployee(emp)}>
                    <CircleX />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Meeting Link (Google Meet / Zoom)
            </label>

            <input
              type="url"
              placeholder="Paste meeting link here"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Create Meeting
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateMeeting;