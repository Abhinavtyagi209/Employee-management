import React, { useState } from "react";
import { LogIn, Mail, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const isFormValid = () => {
    return email.trim().length > 0 && password.trim().length >= 8;
  };
const handleForgotPassword = async () => {
  const email1 = prompt("Please enter your registered email address:");

  if (!email1) return;

  try {
    const res = await fetch("http://localhost:3000/user/forgotpassword", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // same as axios { withCredentials: true }
      body: JSON.stringify({ email: email1 }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Error occurred");
      return;
    }

    alert(data.message);
  } catch (error) {
    alert("Server error");
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ REQUIRED

    if (!isFormValid()) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      if (data.user.role === "HR") {
        navigate("/dashboard");
      } else {
          
        navigate("/employee/dashboard");
      }
    } catch (err) {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-center text-gray-900">
          Welcome Back
        </h2>
        <p className="mt-1 text-sm text-gray-600 text-center">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-indigo-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="password"
              placeholder="Password (min 8 chars)"
              className="w-full border rounded-lg px-10 py-2 focus:ring-2 focus:ring-indigo-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              Remember Me
            </label>

            <Link className="text-indigo-600 hover:underline" onClick={() => {
              console.log("ha");
              handleForgotPassword(); 
            }}>
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={!isFormValid() || loading}
            className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 text-white
              ${isFormValid()
                ? "bg-indigo-600 hover:bg-indigo-700"
                : "bg-indigo-300 cursor-not-allowed"}
            `}
          >
            <LogIn className="w-5 h-5" />
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-indigo-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
