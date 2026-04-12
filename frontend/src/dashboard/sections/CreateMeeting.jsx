import { CircleX, ClipboardClock } from "lucide-react";
import React, { useEffect, useState } from "react";
import axios from "axios";

const CreateMeeting = () => {
  const [title, setTitle] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [employee, setEmployee] = useState("");
  const [employees, setEmployees] = useState([]); // ✅ from backend
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [meetingLink, setMeetingLink] = useState("");

  const token = localStorage.getItem("token");

  // ✅ FETCH EMPLOYEES FROM BACKEND
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:3000/employee/show", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ✅ ADD EMPLOYEE (store full object)
  const addEmployee = () => {
    if (
      employee &&
      !selectedEmployees.find((e) => e._id === employee._id)
    ) {
      setSelectedEmployees([...selectedEmployees, employee]);
      setEmployee("");
    }
  };

  const removeEmployee = (id) => {
    setSelectedEmployees(
      selectedEmployees.filter((e) => e._id !== id)
    );
  };

  // ✅ SUBMIT TO BACKEND
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        title,
        start,
        end,
        employees: selectedEmployees.map((e) => e._id), // ✅ send IDs
        link: meetingLink,
      };

      await axios.post(
        "http://localhost:3000/api/meetings/create",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // ✅ RESET FORM
      setTitle("");
      setStart("");
      setEnd("");
      setEmployee("");
      setSelectedEmployees([]);
      setMeetingLink("");

      alert("Meeting Created ✅");

    } catch (err) {
      console.log(err.response?.data || err);
    }
  };

  return (
    <div className="mt-10 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-10 border border-gray-200">

        <h2 className="flex items-center justify-center gap-2 text-2xl font-semibold text-gray-800 mb-6">
          <ClipboardClock className="text-indigo-600 w-6 h-6" />
          Schedule New Meeting
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Meeting Title
            </label>
            <input
              type="text"
              placeholder="Enter meeting title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Employees */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Participants
            </label>

            <div className="flex gap-2">
              <select
                value={employee?._id || ""}
                onChange={(e) => {
                  const selected = employees.find(
                    (emp) => emp._id === e.target.value
                  );
                  setEmployee(selected);
                }}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Choose employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name}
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

            <div className="flex flex-wrap gap-2 mt-3">
              {selectedEmployees.map((emp) => (
                <span
                  key={emp._id}
                  className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {emp.name}
                  <button onClick={() => removeEmployee(emp._id)}>
                    <CircleX size={16} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Meeting Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Meeting Link
            </label>
            <input
              type="url"
              placeholder="Enter meeting link"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Submit */}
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