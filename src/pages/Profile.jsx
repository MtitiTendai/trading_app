// src/pages/Profile.jsx
import React, { useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    country: "Zimbabwe",
    phone: "+263 774 123 456",
  });

  const countries = [
    { name: "Zimbabwe", code: "+263" },
    { name: "South Africa", code: "+27" },
    { name: "United States", code: "+1" },
    { name: "United Kingdom", code: "+44" },
    { name: "Nigeria", code: "+234" },
    // Add more countries as needed
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    // If country is changed, update phone code prefix
    if (name === "country") {
      const selected = countries.find((c) => c.name === value);
      setUser((prev) => ({
        ...prev,
        country: value,
        phone: `${selected.code} ${prev.phone.split(" ")[1] || ""}`.trim(),
      }));
    } else {
      setUser((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = () => {
    // Here you can call your backend API to update user profile
    alert("Profile saved successfully!");
    console.log(user);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-lg mx-auto">
        <img
          src="https://source.unsplash.com/150x150/?person"
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
        />
        <h2 className="text-2xl font-semibold text-center">{user.name}</h2>
        <p className="text-gray-600 text-center mb-6">{user.email}</p>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block font-semibold text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-700"
            />
          </div>

          {/* Country */}
          <div>
            <label className="block font-semibold text-gray-700">Country</label>
            <select
              name="country"
              value={user.country}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-700"
            >
              {countries.map((c, idx) => (
                <option key={idx} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Phone */}
          <div>
            <label className="block font-semibold text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              value={user.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-700"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}
