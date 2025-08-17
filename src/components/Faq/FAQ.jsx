import React from "react";
import SectionTitle from "../Shared/SectionTitle";
import FAQItem from "./FaqItem";

const FAQ = () => {
  const faqs = [
  {
    q: "What is the Quantum X Indicator?",
    a: "Quantum X Indicator is a smart trading tool that helps identify high-probability trade setups directly on charts using institutional-level strategies."
  },
  {
    q: "Do I need prior trading experience to use it?",
    a: "No, the Quantum X Indicator is beginner-friendly. Even if you have no prior trading experience, the indicator will guide you with clear signals."
  },
  {
    q: "How accurate is the Quantum X Indicator?",
    a: "The indicator is designed to filter out noise and show only high-probability trades. While no tool guarantees 100% accuracy, Quantum X has consistently delivered strong results in backtests and live sessions."
  },
  {
    q: "Does it work on all markets and timeframes?",
    a: "Yes, you can use it for stocks, forex, commodities, and crypto. It also works on multiple timeframes, depending on your trading style (scalping, intraday, or swing)."
  },
  {
    q: "Will I need to do technical analysis myself?",
    a: "No. The Quantum X Indicator automatically highlights entry and exit levels, making trading simple without spending hours on manual chart analysis."
  },
  {
    q: "How will I get access to the indicator?",
    a: "Once you register, you will receive detailed installation instructions along with a walkthrough session on how to set it up and start using it effectively."
  },
  {
    q: "Is there any support if I face issues?",
    a: "Yes, you get access to dedicated support as well as community groups where you can ask doubts and learn from other traders."
  },
  {
    q: "Why is it offered at such an affordable price?",
    a: "Our goal is to make institutional-level trading strategies accessible to everyone. Pricing is kept low so that more people can benefit from this tool without financial burden."
  }
];


  return (
    <section className="py-12 bg-black text-white">
      <SectionTitle title="FAQ's" />
      <div className="max-w-3xl mx-auto">
        {faqs.map((f, i) => (
          <FAQItem key={i} question={f.q} answer={f.a} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
