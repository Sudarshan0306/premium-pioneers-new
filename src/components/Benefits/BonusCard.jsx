import React from "react";

const BonusCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="text-yellow-500 font-semibold mt-2">Value: {value}</p>
  </div>
);

export default BonusCard;
