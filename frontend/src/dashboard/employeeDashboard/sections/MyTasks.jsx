import React, { useEffect, useState } from "react";
import axios from "axios";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/emp/getTasks",
          { withCredentials: true }
        );

        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleComplete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading tasks...</h3>;
  }

  return (
    <div style={{ padding: "30px", minHeight: "100vh", background: "#f5f6fa" }}>
      <h2 style={{ marginBottom: "20px" }}>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks assigned</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {tasks.map((task, index) => (
            <div
              key={index}
              style={{
                width: "250px",
                padding: "20px",
                background: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <h4 style={{ marginBottom: "15px" }}>{task}</h4>

              <button
                onClick={() => handleComplete(index)}
                style={{
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Completed
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTasks; 