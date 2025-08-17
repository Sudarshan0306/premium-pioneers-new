import React from "react";
import Button from "../Shared/Button";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 shadow-md py-4 px-6 flex justify-between items-center fixed w-full top-0 z-50">
      <h1 className="text-xl font-bold text-cyan-400">
        Premium Pioneers
      </h1>
      <Button text="Register Now" />
    </nav>
  );
};

export default Navbar;
