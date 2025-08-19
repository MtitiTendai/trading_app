import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaPhone, FaGift } from "react-icons/fa";
import bgImage from "../assets/background2.jpg";
import { signup } from "../services/authService";

export default function Signup({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [referral, setReferral] = useState("");
  const [photo, setPhoto] = useState(null); // New state for photo
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState("");

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validatePhone = (value) => /^\+?\d{7,15}$/.test(value); 
  const validatePassword = (value) => value.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();
    let tempErrors = {};
    let isValid = true;

    if (!fullName) {
      tempErrors.fullName = "Full Name is required";
      isValid = false;
    }
    if (!email) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(email)) {
      tempErrors.email = "Invalid email format";
      isValid = false;
    }
    if (!phone) {
      tempErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!validatePhone(phone)) {
      tempErrors.phone = "Invalid phone number";
      isValid = false;
    }
    if (!password) {
      tempErrors.password = "Password is required";
      isValid = false;
    } else if (!validatePassword(password)) {
      tempErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setErrors(tempErrors);
    setBackendError("");

    if (isValid) {
      try {
        const formData = new FormData();
        formData.append("fullName", fullName);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("password", password);
        formData.append("referral", referral);
        if (photo) formData.append("photo", photo); // Append photo if provided

        const data = await signup(formData, true); // true indicates FormData

        // Store token in localStorage
        localStorage.setItem("token", data.token);
        setIsLoggedIn(true);
        navigate("/");
      } catch (error) {
        setBackendError(error.message || "Server error. Please try again later.");
      }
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
          Create Your Account
        </h2>

        {backendError && (
          <p className="text-red-400 text-center mb-4">{backendError}</p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-300" />
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 border ${
                errors.fullName ? "border-red-500" : "border-white/30"
              } text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            />
            {errors.fullName && (
              <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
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

          {/* Phone */}
          <div className="relative">
            <FaPhone className="absolute left-3 top-3 text-gray-300" />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 border ${
                errors.phone ? "border-red-500" : "border-white/30"
              } text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400`}
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Password */}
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

          {/* Referral Code */}
          <div className="relative">
            <FaGift className="absolute left-3 top-3 text-gray-300" />
            <input
              type="text"
              placeholder="Referral Code (Optional)"
              value={referral}
              onChange={(e) => setReferral(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Photo Upload */}
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files[0])}
              className="w-full py-2 text-white placeholder-gray-300 focus:outline-none"
            />
          </div>

          <button className="w-full bg-yellow-400 text-black py-2 rounded-lg hover:bg-yellow-300 transition font-semibold">
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-200 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-yellow-400 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
