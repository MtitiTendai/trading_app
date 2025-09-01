// Login.jsx

import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import bgImage from "../assets/background2.jpg";
import { login } from "../services/authService";

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    let valid = true;
    let tempErrors = { email: "", password: "" };

    if (!email) {
      tempErrors.email = "Email is required";
      valid = false;
    } else if (!validateEmail(email)) {
      tempErrors.email = "Invalid email format";
      valid = false;
    }

    if (!password) {
      tempErrors.password = "Password is required";
      valid = false;
    }

    setErrors(tempErrors);
    if (!valid) return;

    try {
      const data = await login({ email, password });

      if (data?.token) {
        // ✅ Save token
        localStorage.setItem("token", data.token);

        // ✅ Save user info (profile, email, etc.)
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        setIsLoggedIn(true);

        // ✅ redirect to dashboard/home after login
        navigate("/");
      } else {
        setServerError(data?.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setServerError("Server error. Please try again later.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative z-10 bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl shadow-lg max-w-md w-full border border-white/20">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Login to Your Account
        </h2>

        {serverError && (
          <p className="text-red-400 text-center mb-4">{serverError}</p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-300" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 border ${
                errors.email ? "border-red-500" : "border-white/30"
              } text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-300" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 border ${
                errors.password ? "border-red-500" : "border-white/30"
              } text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* ✅ Forgot Password link */}
          <div className="text-right">
            <Link
              to="/reset-password"
              className="text-yellow-400 hover:underline text-sm"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-2 rounded-lg hover:bg-yellow-300 transition font-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-200 mt-4">
          Don’t have an account?{" "}
          <a href="/signup" className="text-yellow-400 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
