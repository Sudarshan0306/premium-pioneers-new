import React from "react";
import SectionTitle from "../Shared/SectionTitle";

const About = () => {
  return (
    <section className="py-16 bg-black text-white">
      <SectionTitle title="Meet the Creator" />
      <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6 gap-8">
        <img
          src="/assets/images/mentor.png"
          alt="Creator"
          className="w-52 h-52 rounded-full shadow-md"
        />
        <div>
          <h3 className="text-2xl font-bold">Prithviraj G Bedre</h3>
          <p className="mt-4 text-gray-400">
            Prithviraj is a stock market educator, investor, and founder of Premium pioneers. 
            With years of trading experience, he developed the **Quantum X Indicator** — 
            India’s first smart trading tool built to simplify chart analysis and give traders an institutional edge.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
