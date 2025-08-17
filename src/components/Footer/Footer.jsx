import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-6">
      <p className="text-sm">
        © {new Date().getFullYear()} Premium Pioneers. All Rights Reserved.
      </p>
      <p className="text-xs mt-2">
        Privacy Policy | Refund Policy | Terms of Service
      </p>
    </footer>
  );
};

export default Footer;
