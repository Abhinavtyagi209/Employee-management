import React, { useEffect, useState } from "react";
import { Search, Clock, RefreshCcw } from "lucide-react";
import axios from "axios";

const ActivityLog = () => {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState("");

  // 🔹 Fetch notifications
  const fetchActivities = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/notifications", {
        withCredentials: true,
      });

      const data = res.data;

      if (Array.isArray(data)) {
        setActivities(data);
      } else if (Array.isArray(data.notifications)) {
        setActivities(data.notifications);
      } else {
        setActivities([]);
      }
    } catch (err) {
      console.error(err);
      setActivities([]);
    }
  };

  // 🔹 Load on mount
  useEffect(() => {
    fetchActivities();
  }, []);

  // 🔹 Filter for search
  const filteredActivities = activities.filter((item) =>
    (item.title + item.desc)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="bg-white rounded-lg shadow-md p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">

        <h1 className="text-2xl font-bold text-gray-800">
          Activity Log
        </h1>

        <div className="flex items-center space-x-3">

          {/* 🔍 Search */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search activity..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* 🔄 Refresh */}
          <button
            onClick={fetchActivities}
            className="flex items-center bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <RefreshCcw size={18} className="mr-2" />
            Refresh
          </button>

        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-4">

        {filteredActivities.length === 0 ? (
          <p className="text-center text-gray-500">
            No activities found
          </p>
        ) : (
          filteredActivities.map((item) => (
            <div
              key={item._id}
              className={`border rounded-lg p-4 flex items-start space-x-3 transition hover:shadow-md ${
                !item.isRead ? "bg-indigo-50 border-indigo-200" : "border-gray-200"
              }`}
            >
              <Clock size={20} className="text-gray-500 mt-1" />

              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {item.title}
                </p>

                <p className="text-sm text-gray-600 mt-1">
                  {item.desc}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : ""}
                </p>
              </div>

              {/* 🔵 Unread indicator */}
              {!item.isRead && (
                <span className="h-2 w-2 bg-indigo-600 rounded-full mt-2"></span>
              )}
            </div>
          ))
        )}

      </div>
    </section>
  );
};

export default ActivityLog;