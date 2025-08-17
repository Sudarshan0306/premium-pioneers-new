import React from "react";
import SectionTitle from "../Shared/SectionTitle";

const audience = [
  "Beginner Traders", 
  "Stock Market Enthusiasts", 
  "Crypto Investors", 
  "Forex Traders", 
  "Swing & Intraday Traders", 
  "Busy Professionals who need clear signals"
];

const Audience = () => {
  return (
    <section className="py-16 bg-black text-white">
      <SectionTitle title="Who Should Use Quantum X Indicator?" />
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {audience.map((a, i) => (
          <div key={i} className="bg-white text-black p-4 rounded-lg shadow text-center">
            {a}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Audience;
