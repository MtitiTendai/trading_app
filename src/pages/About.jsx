import React from "react";
import { Link } from "react-router-dom";
import tradingBg from "../assets/about.jpg";
import teamImg from "../assets/trading-team.jpg";
import secureImg from "../assets/secure.png";
import growthImg from "../assets/growth-icon.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      {/* Hero Section */}
      <section className="flex flex-col bg-inherit items-center justify-center px-6 md:px-16 py-20 text-center text-gray-900">
        <div className="max-w-5xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
            About Ubuntu Botho Community Investment
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 text-left ">
           <strong> We’re building the future of investment and trading. <Link to= '/' className="text-blue-600 hover:text-blue-800 transition-colors duration-300">Our platform</Link> gives you access to secure deposits, real-time analytics, and seamless withdrawals, all designed to help you grow your wealth. <br />

            Whether you’re a first-time investor or a seasoned trader, we provide intuitive tools and resources to make smarter decisions. Track market trends in real time, monitor your portfolio’s performance, and take advantage of tailored insights to maximize your returns. <br />

            Security is at the heart of everything we do — your funds and personal data are protected with top-tier encryption and fraud detection. With our platform, investing is not only efficient but also safe and transparent. <br />

          <br />  <b>Join a growing Community</b> of investors who are leveraging technology to create financial freedom and sustainable growth. From easy deposits to streamlined withdrawals and comprehensive analytics, we empower you to achieve your financial goals with confidence and clarity. <br />
          </strong>
          </p>

          {/* Image below text */}
          <div className="mt-10">
            <img
              src={tradingBg}
              alt="Trading dashboard"
              className="rounded-2xl shadow-2xl w-full max-w-6xl h-auto mx-auto hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Back to Home Button below image */}
          <div className="mt-8">
            <Link
              to="/"
              className="px-6 py-3 my-0 bg-yellow-400 text-black font-semibold rounded-lg shadow hover:bg-yellow-300 hover:scale-105 transition-transform duration-300"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Security */}
      <section className="py-20 px-6 md:px-16 bg-sky-400">
        <h2 className="text-4xl font-bold text-center mb-16 text-white">
          Why We Exist
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-8 bg-blue-900 text-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-500">
            <img
              src={growthImg}
              alt="Mission"
              className="w-32 h-32 object-cover rounded-lg border-4 border-yellow-400 mx-auto mb-6"
            />
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p>
                To make investing accessible, secure, and profitable for everyone — whether beginner or pro. 
                We provide intuitive tools, educational resources, and expert insights to empower users at every step. 
                Our platform ensures seamless transactions, instant updates, and personalized guidance so that everyone 
                can confidently grow their wealth and achieve their financial goals.
            </p>
          </div>
          <div className="p-8 bg-blue-900 text-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-500">
            <img
              src={teamImg}
              alt="Vision"
              className="w-32 h-32 object-cover rounded-lg border-4 border-yellow-400 mx-auto mb-6"
            />
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p>
                Building a global community of smart investors, guided by transparency and innovation. 
                We aim to connect like-minded individuals, foster collaboration, and share knowledge, 
                so that every user can make informed investment decisions. Our vision is a platform where 
                technology, insight, and community come together to redefine modern investing.
            </p>
          </div>
          <div className="p-8 bg-blue-900 text-white rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-transform duration-500">
            <img
              src={secureImg}
              alt="Security"
              className="w-32 h-32 object-cover rounded-lg border-4 border-yellow-400 mx-auto mb-6"
            />
            <h3 className="text-2xl font-semibold mb-4">Security First</h3>
            <p>
              Every transaction is protected with top-tier encryption and
              real-time fraud detection.
            </p>
          </div>
        </div>
      </section>

      {/* Ready to Join Section */}
      <section className="py-20 px-6 md:px-16 text-center bg-black/80">
        <div className="flex flex-col items-center">
          <img
            src={teamImg}
            alt="Team working"
            className="w-full max-w-3xl rounded-lg shadow-lg mb-8"
          />
          <h2 className="text-4xl font-bold mb-6 text-yellow-400">
            Ready to Join Us?
          </h2>
          <p className="text-lg text-yellow-300 mb-8 max-w-2xl">
            Take the first step toward smarter trading today and become part of a
            growing global network.
          </p>
          <img
            src={growthImg}
            alt="Growth"
            className="w-full max-w-3xl rounded-lg shadow-lg mt-8"
          />
        </div>
      </section>
    </div>
  );
};

export default About;
