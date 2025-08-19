import React from "react";

export default function Testimonials() {
  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <p>"This platform transformed my trading experience!"</p>
          <h4 className="mt-4 font-semibold">- Jane Doe</h4>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <p>"Referral bonuses are amazing and easy to track."</p>
          <h4 className="mt-4 font-semibold">- John Smith</h4>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <p>"Live charts and analytics help me make smarter trades."</p>
          <h4 className="mt-4 font-semibold">- Alice Brown</h4>
        </div>
      </div>
    </section>
  );
}
