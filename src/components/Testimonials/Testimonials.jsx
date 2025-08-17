import React from "react";
import SectionTitle from "../Shared/SectionTitle";
import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
  const testimonials = [
  { name: "Amit P.", text: "Quantum X simplified my trading. The signals are super clear and accurate." },
  { name: "Neha S.", text: "I no longer waste hours on analysis. The indicator points out the trades instantly." },
  { name: "Rohit K.", text: "Best decision ever! Works perfectly for intraday and even crypto trading." },
];

  return (
    <section className="py-12 bg-black text-white text-center">
      <SectionTitle title="Trained Over 1 Lakh People With 100+ Live Sessions" />
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
