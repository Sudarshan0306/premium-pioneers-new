import React, { useState } from "react";

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b py-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between w-full text-left font-semibold"
      >
        {question}
        <span>{open ? "-" : "+"}</span>
      </button>
      {open && <p className="mt-2 text-gray-400">{answer}</p>}
    </div>
  );
};

export default FAQItem;
