import React from "react";
import Button from "../Shared/Button";

const Hero = () => {
  return (
    <section className="bg-black text-white py-16 px-6 text-center"> 
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Trade Smarter with{" "}
          <span className="text-cyan-400">Quantum X Indicator</span>
        </h1>
        <p className="mt-6 text-lg text-gray-300">
          Unlock institutional-level accuracy with real-time buy/sell signals.
          Quantum X filters out market noise and highlights only
          high-probability setups — so you can trade confidently across stocks,
          forex, crypto & more.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#get-access"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Get Instant Access
          </a>
          <a
            href="#learn-more"
            className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl font-semibold transition"
          >
            Learn More
          </a>
        </div>
        <div className="mt-10 flex justify-center gap-8 text-gray-400 text-sm">
          <div>✅ Works on Stocks, Forex & Crypto</div>
          <div>✅ Beginner-Friendly, No Prior Experience Needed</div>
          <div>✅ Real-Time Buy & Sell Signals</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
