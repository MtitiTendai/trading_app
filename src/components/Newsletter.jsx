import React, { useState } from "react";
import { FaEnvelope, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const { width, height } = useWindowSize();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setMessage("Subscribed successfully!");
    setEmail("");
    setShowConfetti(true);

    setTimeout(() => setShowConfetti(false), 3000);
  };

  // Sparkle animation variants
  const sparkleVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: [0, 1, 0.5, 1],
      opacity: [0, 1, 0.5, 0],
      rotate: [0, 45, 0],
      transition: { repeat: Infinity, duration: 1 }
    }
  };

  return (
    <motion.section
      className="py-16 px-6 md:px-16 bg-gradient-to-r from-indigo-600 to-blue-600 flex justify-center relative"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {showConfetti && <Confetti width={width} height={height} recycle={false} />}

      <div className="max-w-lg w-full bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20 text-center relative z-10">
        <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-2">
          <FaEnvelope className="text-yellow-400 animate-bounce" />
          Subscribe to Our Newsletter
        </h2>
        <p className="text-gray-200 mb-6">
          Get the latest trading tips, market updates, and exclusive bonuses.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-4"
          onSubmit={handleSubscribe}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition duration-300 hover:bg-white/30"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition transform hover:-translate-y-1 hover:scale-105"
          >
            Subscribe
          </button>
        </form>

        {message && (
          <div className="relative mt-4 inline-block">
            <p className="text-yellow-400 font-medium animate-pulse">{message}</p>

            {/* Sparkle icons */}
            <motion.div
              className="absolute -top-2 -left-2"
              variants={sparkleVariants}
              initial="initial"
              animate="animate"
            >
              <FaStar className="text-yellow-300" />
            </motion.div>
            <motion.div
              className="absolute -top-2 -right-2"
              variants={sparkleVariants}
              initial="initial"
              animate="animate"
            >
              <FaStar className="text-yellow-300" />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
              variants={sparkleVariants}
              initial="initial"
              animate="animate"
            >
              <FaStar className="text-yellow-300" />
            </motion.div>
          </div>
        )}
      </div>
    </motion.section>
  );
}
