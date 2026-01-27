import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

function funct(){
      console.log(formData.email);
      axios.post("http://localhost:3000/user/forgotpassword", {
      email: formData.email ,})
      
  .then((response) => {
    alert(response.data.message);
  } ).catch((error) => {    
    alert(error.response.data.message || "Error occurred");
  });
    }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include", // IMPORTANT for cookies
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Role-based redirect
      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/employee/dashboard");
      }

    } catch (error) {
      alert("Server error");
    }
  };
  
  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div style={styles.navLogo}>
          <h1>StackCart and Makers</h1>
        </div>
        <div style={styles.navButtons}>
          <button style={styles.navButton} onClick={() => navigate("/")}>
            Home
          </button>
          <button style={styles.navButton} onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </nav>

      <section style={styles.formSection}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Sign In</h2>

          <form style={styles.form} onSubmit={handleSubmit}>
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

            <button type="submit" style={styles.submitButton}>
              Sign In
            </button>
          </form>

          <p style={styles.linkText}>
            Don't have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signup")}>
              Sign Up
            </span>
            <br />
            <br />
             <span style={styles.link} onClick={() =>{
             funct();
             alert("If the email exists, a password reset link has been sent.");  
             }}>
              Forgot Password?
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background:
      "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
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
    background: "rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(10px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    zIndex: 1000
  },
  navLogo: {
    fontSize: "1.5rem",
    fontWeight: "bold"
  },
  navButtons: {
    display: "flex",
    gap: "15px"
  },
  navButton: {
    padding: "10px 20px",
    background: "rgba(255, 255, 255, 0.2)",
    color: "#fff",
    border: "1px solid rgba(255, 255, 255, 0.3)",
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
    background: "rgba(255, 255, 255, 0.1)",
    padding: "40px",
    borderRadius: "15px",
    width: "400px",
    textAlign: "center"
  },
  formTitle: {
    fontSize: "2rem",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "1rem"
  },
  submitButton: {
    padding: "12px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem"
  },
  linkText: {
    marginTop: "15px",
    fontSize: "0.9rem"
  },
  link: {
    textDecoration: "underline",
    cursor: "pointer"
  }
};

export default SignIn;
