import React from "react";
import SectionTitle from "../Shared/SectionTitle";

const features = [
  {
    title: "Real-Time Buy/Sell Signals",
    desc: "Never second guess your trades again. Quantum X gives you instant entry and exit levels with high accuracy."
  },
  {
    title: "Works on All Markets",
    desc: "Whether you trade stocks, forex, commodities, or crypto — Quantum X adapts across multiple markets and timeframes."
  },
  {
    title: "Beginner-Friendly",
    desc: "No prior trading knowledge required. The clean interface and direct signals make it easy for anyone to trade confidently."
  },
  {
    title: "Noise-Free Strategy",
    desc: "Quantum X filters out false moves and only highlights high-probability setups, giving you an institutional edge."
  }
];

const Features = () => {
  return (
    <section className="py-16 bg-black text-white text-center">
      <SectionTitle title="Why Choose Quantum X Indicator?" />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
        {features.map((f, i) => (
          <div key={i} className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h3 className="text-lg font-bold text-black">{f.title}</h3>
            <p className="text-gray-600 mt-3">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
