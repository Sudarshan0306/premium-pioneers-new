import React from "react";

const FeatureCard = ({ title, desc }) => (
  <div className="bg-white shadow-md rounded-xl p-6 text-center">
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-gray-600 mt-2">{desc}</p>
  </div>
);


export default FeatureCard;
