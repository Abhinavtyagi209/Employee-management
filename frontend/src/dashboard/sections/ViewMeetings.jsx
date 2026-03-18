import { ClipboardClock } from "lucide-react";
import React, { useEffect, useState } from "react";

const employeesList = ["Rahul", "Aman", "Priya", "Neha"];

const ViewMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const storedMeetings = JSON.parse(localStorage.getItem("meetings")) || [];
    setMeetings(storedMeetings);
  }, []);

  const handleDelete = (index) => {
    const updated = meetings.filter((_, i) => i !== index);
    setMeetings(updated);
    localStorage.setItem("meetings", JSON.stringify(updated));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(meetings[index]);
  };

  const handleSave = () => {
    const updated = [...meetings];
    updated[editIndex] = editData;

    setMeetings(updated);
    localStorage.setItem("meetings", JSON.stringify(updated));

    setEditIndex(null);
  };

  const toggleEmployee = (emp) => {
    let updatedEmployees = editData.employees || [];

    if (updatedEmployees.includes(emp)) {
      updatedEmployees = updatedEmployees.filter(e => e !== emp);
    } else {
      updatedEmployees.push(emp);
    }

    setEditData({ ...editData, employees: updatedEmployees });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-800 mb-8">
        <ClipboardClock className="text-indigo-600" size={28}/>
        Scheduled Meetings
      </h2>

      {meetings.length === 0 ? (
        <p className="text-gray-500 text-lg">No meetings scheduled</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {meetings.map((meeting, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition relative"
            >

              {editIndex === index ? (
                <>
                  {/* Edit Mode */}

                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    className="border w-full mb-2 p-2 rounded"
                  />

                  <div className="flex gap-2 mb-2">
                    <input
                      type="time"
                      value={editData.start}
                      onChange={(e) => setEditData({ ...editData, start: e.target.value })}
                      className="border p-2 rounded w-full"
                    />
                    <input
                      type="time"
                      value={editData.end}
                      onChange={(e) => setEditData({ ...editData, end: e.target.value })}
                      className="border p-2 rounded w-full"
                    />
                  </div>

                  {/* Employees */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {employeesList.map((emp, i) => (
                      <button
                        key={i}
                        onClick={() => toggleEmployee(emp)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          editData.employees?.includes(emp)
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200"
                        }`}
                      >
                        {emp}
                      </button>
                    ))}
                  </div>

                  {/* Link */}
                  <input
                    type="url"
                    value={editData.link || ""}
                    onChange={(e) => setEditData({ ...editData, link: e.target.value })}
                    className="border w-full p-2 rounded mb-2"
                    placeholder="Meeting link"
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="bg-green-600 text-white px-4 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditIndex(null)}
                      className="bg-gray-400 text-white px-4 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="absolute top-4 right-4 text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">
                    Scheduled
                  </span>

                  {/* View Mode */}
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {meeting.title}
                  </h3>

                  <p className="text-gray-500 mb-2">
                    Employees:
                    <span className="font-medium text-gray-700">
                      {" "} {meeting.employees?.join(", ")}
                    </span>
                  </p>

                  <p className="text-gray-600 font-medium mb-2">
                    {meeting.start} - {meeting.end}
                  </p>

                  {meeting.link && (
                    <a
                      href={meeting.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 text-sm underline"
                    >
                      Join Meeting
                    </a>
                  )}

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-indigo-600 text-white px-4 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-4 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default ViewMeetings;