import React from "react";

const TestimonialCard = ({ name, text }) => (
  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <p className="text-gray-600 italic mb-4">"{text}"</p>
    <h4 className="font-semibold text-black">{name}</h4>
  </div>
);

export default TestimonialCard;
