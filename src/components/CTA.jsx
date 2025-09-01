import React from "react";

export default function CTA() {
  return (
    <section className="py-20 bg-indigo-700 text-white text-center relative overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-bounce">
        Ready to Take Your Investments to the Next Level?
      </h2>
      <p className="text-lg md:text-xl mb-8">
        Join Ubuntu Botho Community today and start trading smarter!
      </p>
      <button className="px-8 py-4 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 hover:scale-105 transition transform shadow-lg">
        Create Demo Account
      </button>
    </section>
  );
}
