import React from "react";
import SectionTitle from "../Shared/SectionTitle";

const benefits = [
  { title: "Lifetime Access & Free Updates", desc: "Stay ahead with the latest improvements at no extra cost." },
  { title: "Dedicated Support", desc: "Our team is here to assist you with setup and queries." },
  { title: "Private Community Access", desc: "Learn, share, and grow with fellow Quantum X traders." },
  { title: "Step-by-Step Setup Guide", desc: "Easy installation and usage tutorials to get you started instantly." },
];

const Benefits = () => {
  return (
    <section className="py-16 bg-black text-white text-center">
      <SectionTitle title="What You Get With Quantum X" />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {benefits.map((b, i) => (
          <div key={i} className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-semibold text-lg text-black">{b.title}</h3>
            <p className="text-gray-600 mt-2">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
