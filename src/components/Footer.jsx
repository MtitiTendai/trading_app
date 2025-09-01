import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import logo from "../assets/tr_logo.jpg"; // replace with your logo

export default function Footer() {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Comment:", comment);
    setComment("");
  };

  return (
    <footer className="bg-gray-900 text-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-6">
        
        {/* Logo + Description */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 w-8 rounded-full" />
            <span className="text-lg font-bold text-yellow-400">Ubuntu Botho</span>
          </div>
          <p className="text-gray-400 text-xs">
            Invest smarter, track your portfolio, and earn referral bonuses effortlessly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="/" className="hover:text-yellow-400">Home</a></li>
            <li><a href="/investments" className="hover:text-yellow-400">Investments</a></li>
            <li><a href="/referrals" className="hover:text-yellow-400">Referrals</a></li>
            <li><a href="/profile" className="hover:text-yellow-400">Profile</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold mb-3">Contact</h3>
          <ul className="space-y-1 text-sm">
            <li className="flex items-center gap-2"><FaEnvelope /> support@ubuntubotho.com</li>
            <li className="flex items-center gap-2"><FaLinkedin /> LinkedIn</li>
            <li className="flex items-center gap-2"><FaTwitter /> Twitter</li>
            <li className="flex items-center gap-2"><FaFacebook /> Facebook</li>
          </ul>
        </div>

        {/* Comment Box - Slimmer */}
        <div>
          <h3 className="text-md font-semibold mb-3">Feedback</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Your comment..."
              className="w-full px-3 py-2 rounded-md border border-gray-700 bg-gray-800 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-yellow-400 resize-none"
              rows={2} // 👈 reduced height
            />
            <button
              type="submit"
              className="px-3 py-2 bg-yellow-400 text-black rounded-md text-sm font-semibold hover:bg-yellow-300"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} Ubuntu Botho Community Investment. All rights reserved.
      </div>
    </footer>
  );
}
