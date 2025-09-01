import React from "react";
import { Link } from "react-router-dom";
import dashboard2 from "../assets/dashboard2.png";

const Hero = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Your Gateway to Smarter Trading
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Invest with confidence. Track your portfolio. Earn referral bonuses.
          </p>
          <div className="flex gap-4">
            <Link
              to="/signup"
              className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-indigo-700 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="mt-8 md:mt-0">
          <img
            src={dashboard2}
            alt="Trading dashboard preview"
            className="rounded-lg shadow-lg max-w-100"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 md:px-16 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 relative overflow-hidden">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white/80 backdrop-blur rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-xl font-semibold mb-3 text-indigo-700">
              Real-time Market Data
            </h3>
            <p className="text-gray-700">
              Stay ahead of trends with live updates and analytics.
            </p>
          </div>
          <div className="p-6 bg-white/80 backdrop-blur rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-xl font-semibold mb-3 text-indigo-700">
              Secure Investments
            </h3>
            <p className="text-gray-700">
              Your funds are protected with our top-tier security measures.
            </p>
          </div>
          <div className="p-6 bg-white/80 backdrop-blur rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-500">
            <h3 className="text-xl font-semibold mb-3 text-indigo-700">
              Referral Bonuses
            </h3>
            <p className="text-gray-700">
              Invite friends and earn 5% of their investment as a bonus.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
