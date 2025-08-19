import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import logo from "../assets/tr_logo.jpg"; // replace with your logo

export default function Footer() {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Comment:", comment);
    setComment(""); // Clear textarea after submission
    // You can later connect this to your backend API
  };

  return (
    <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-auto rounded-full" />
            <span className="text-xl font-bold text-yellow-400">Ubuntu Botho Community</span>
          </div>
          <p className="text-gray-400 text-sm">
            Invest smarter, track your portfolio, and earn referral bonuses effortlessly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-yellow-400 transition"><a href="/">Home</a></li>
            <li className="hover:text-yellow-400 transition"><a href="/investments">Investments</a></li>
            <li className="hover:text-yellow-400 transition"><a href="/referrals">Referrals</a></li>
            <li className="hover:text-yellow-400 transition"><a href="/profile">Profile</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 hover:text-yellow-400 transition">
              <FaEnvelope /> support@ubuntubotho.com
            </li>
            <li className="flex items-center gap-2 hover:text-yellow-400 transition">
              <FaLinkedin /> LinkedIn
            </li>
            <li className="flex items-center gap-2 hover:text-yellow-400 transition">
              <FaTwitter /> Twitter
            </li>
            <li className="flex items-center gap-2 hover:text-yellow-400 transition">
              <FaFacebook /> Facebook
            </li>
          </ul>
        </div>

        {/* Comments Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Leave a Comment</h3>
          <p className="text-gray-400 text-sm mb-2">
            Share your thoughts or feedback with us.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comment here..."
              className="w-full px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
              rows={4}
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 transition font-semibold"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Ubuntu Botho Community Investment. All rights reserved.
      </div>
    </footer>
  );
}
