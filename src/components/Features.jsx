/* Features.jsx
import React from "react";

export default function Features() {
  const featureList = [
    { title: "Real-time Market Data", desc: "Stay ahead of trends with live updates and analytics." },
    { title: "Secure Investments", desc: "Your funds are protected with our top-tier security measures." },
    { title: "Referral Bonuses", desc: "Invite friends and earn 5% of their investment as a bonus." },
  ];

  return (
    <section className="py-16 px-6 md:px-16">
      <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {featureList.map((feature, idx) => (
          <div key={idx} className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

*/
