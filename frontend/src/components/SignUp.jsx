import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await fetch("http://localhost:3000/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      alert(data.message || "Registration failed");
      return;
    }

    alert("Registration successful!");
    navigate("/signin");

  } catch (error) {
    console.error("Register error:", error);
    alert("Server error");
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div style={styles.navLogo}>StackCart and Makers</div>
        <div style={styles.navButtons}>
          <button style={styles.navButton} onClick={() => navigate("/")}>Home</button>
          <button style={styles.navButton} onClick={() => navigate("/signin")}>Sign In</button>
        </div>
      </nav>
      <section style={styles.formSection}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Sign Up</h2>

          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              style={styles.input}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              style={styles.input}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              style={styles.input}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              style={{ ...styles.submitButton, opacity: loading ? 0.7 : 1 }}
              disabled={loading}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <p style={styles.linkText}>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signin")}>Sign In</span>
          </p>
        </div>
      </section>
    </div>
  );
}
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    minHeight: "100vh",
    width: "100vw",
    color: "#fff",
    display: "flex",
    flexDirection: "column"
  },
  navbar: {
    position: "fixed",
    top: 0,
    width: "100%",
    background: "rgba(0,0,0,0.3)",
    backdropFilter: "blur(10px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    zIndex: 1000
  },
  navLogo: { fontSize: "1.5rem", fontWeight: "bold" },
  navButtons: { display: "flex", gap: "15px" },
  navButton: {
    padding: "10px 20px",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "25px",
    cursor: "pointer"
  },
  formSection: {
    padding: "120px 20px 60px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flex: 1
  },
  formCard: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px",
    borderRadius: "15px",
    width: "90%",
    maxWidth: "400px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
  },
  formTitle: { fontSize: "2rem", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "1rem",
    color: "#000",
    background: "rgba(255,255,255,0.9)"
  },
  submitButton: {
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "all 0.3s"
  },
  linkText: { marginTop: "15px", fontSize: "0.9rem" },
  link: { textDecoration: "underline", cursor: "pointer" }
};

export default SignUp;
