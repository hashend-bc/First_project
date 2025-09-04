import React from "react";

export const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">LOGO</div>

        {/* Navigation Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="text-blue-600 relative cursor-pointer">
            Home
            {/* Dot above Home */}
            <span className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full"></span>
          </li>
          <li className="hover:text-blue-600 cursor-pointer">About us</li>
          <li className="hover:text-blue-600 cursor-pointer">Services</li>
          <li className="hover:text-blue-600 cursor-pointer">Blog</li>
        </ul>

        {/* Contact Us Button */}
        <button className="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition">
          Contact us
        </button>
      </div>
    </nav>
  );
};
export default Navbar;


