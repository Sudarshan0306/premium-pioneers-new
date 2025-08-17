// src/components/sections/Pricing.jsx
import React from "react";

const Pricing = () => {
  return (
    <section id="pricing" className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-400">
          Choose Your Plan
        </h2>
        <p className="mt-4 text-gray-500">
          Simple, transparent pricing. No hidden charges.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className="bg-gray-700 text-gray-300 rounded-2xl shadow-lg p-8 flex flex-col">
            <h3 className="text-xl font-semibold text-gray-300">Starter</h3>
            <p className="mt-4 text-gray-400">
              Perfect for beginners testing Quantum X.
            </p>
            <div className="mt-6 text-4xl font-bold text-cyan-600">₹999</div>
            <p className="text-sm text-gray-500">per month</p>
            <ul className="mt-6 space-y-3 text-gray-400 text-sm">
              <li>✔ Real-time Buy/Sell Signals</li>
              <li>✔ Works on Stocks, Forex & Crypto</li>
              <li>✔ 1 Device Access</li>
            </ul>
            <a
              href="#get-access"
              className="mt-auto bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Get Started
            </a>
          </div>

          {/* Pro Plan */}
          <div className="bg-gray-700 text-gray-300 border-2 border-cyan-500 rounded-2xl shadow-xl p-8 flex flex-col scale-105">
            <h3 className="text-xl font-semibold text-gray-300">Pro</h3>
            <p className="mt-4 text-gray-400">
              Best for serious traders who want consistent results.
            </p>
            <div className="mt-6 text-4xl font-bold text-cyan-600">₹2,499</div>
            <p className="text-sm text-gray-500">per month</p>
            <ul className="mt-6 space-y-3 text-gray-400 text-sm">
              <li>✔ All Starter Features</li>
              <li>✔ Multi-Device Access (3 devices)</li>
              <li>✔ Priority Support</li>
              <li>✔ Weekly Market Analysis Report</li>
            </ul>
            <a
              href="#get-access"
              className="mt-auto bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Go Pro
            </a>
          </div>

          {/* Premium Plan */}
          <div className="bg-gray-700 text-gray-300 rounded-2xl shadow-lg p-8 flex flex-col">
            <h3 className="text-xl font-semibold text-gray-300">Premium</h3>
            <p className="mt-4 text-gray-400">
              For advanced traders & professionals.
            </p>
            <div className="mt-6 text-4xl font-bold text-cyan-600">₹4,999</div>
            <p className="text-sm text-gray-500">per month</p>
            <ul className="mt-6 space-y-3 text-gray-400 text-sm">
              <li>✔ All Pro Features</li>
              <li>✔ Unlimited Device Access</li>
              <li>✔ 1-on-1 Strategy Sessions</li>
              <li>✔ Premium Trading Community Access</li>
            </ul>
            <a
              href="#get-access"
              className="mt-auto bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Get Premium
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
