import React from "react";
import Hero from "../components/Hero";
import Newsletter from "../components/Newsletter";
/* import Features from "../components/Features"; */
import Statistics from "../components/Statistics";
import TradingCharts from "../components/TradingCharts";
import Testimonials from "../components/Testimonials";
import TradingTips from "../components/TradingTips";
import CTA from "../components/CTA";
import MoreCharts from "../components/MoreCharts";
/*import MaChart from "../components/MaChart"; */


export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero />
     { /* <Features/>*/ }
      <Statistics />
      <TradingCharts />
      <Testimonials />
      <TradingTips />      
      <MoreCharts />       
      <CTA />     
     

      {/* Newsletter Section */}
      <Newsletter/>

    </div>
  );
}
