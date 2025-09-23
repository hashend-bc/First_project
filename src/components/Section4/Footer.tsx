import type { FC } from "react";
import facebookImage from "../../assets/facebook.png";
import instaImage from "../../assets/instagram.png";
import twitterImage from "../../assets/twitter.png"; 
import linkdinImage from "../../assets/linkedin.png";
import Pink from "../../assets/pink.svg";
import Star from "../../assets/star.svg";

const Footer: FC = () => {
  return (
    <footer className="w-full mt-16">
      {/* Subscribe Section */}
      <div className="bg-[#E8F4FA] relative px-6 md:px-12 lg:px-20 py-16 md:py-24 text-center overflow-hidden">
        
        {/* Decorative Elements */}
        <img
          src={Pink}
          alt="Pink"
          className="absolute z-0 top-10 right-10 w-10 sm:w-14 md:w-16 lg:w-20 animate-pulse"
        />
        <img
          src={Star}
          alt="Star"
          className="absolute z-0 -top-6 left-10 w-12 sm:w-16 md:w-20"
        />

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 relative z-10">
          Lorem Ipsum is simply dummy <br className="hidden sm:block" /> text of the printing.
        </h2>

        {/* Subscribe Input + Button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto relative z-10">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 w-full px-4 py-3 rounded-md border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
          <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition w-full sm:w-auto">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Footer Content */}
      <div className="bg-white px-6 md:px-12 lg:px-20 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto text-center md:text-left">
          
          {/* Logo + Description */}
          <div>
            <h3 className="font-bold text-[#00329B] mb-4">LOGO</h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="text-gray-500 text-sm cursor-pointer">@Lorem</p>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">About us</h4>
            <ul className="space-y-2 text-sm text-gray-600 cursor-pointer">
              <li>Lorem</li>
              <li>Portfolio</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Contact us</h4>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="text-gray-600 text-sm cursor-pointer">+908 89097 890</p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start items-center gap-3">
            {[facebookImage, instaImage, twitterImage, linkdinImage].map((icon, idx) => (
              <div
                key={idx}
                className="w-10 h-10 rounded-full bg-white flex justify-center items-center cursor-pointer transition-all duration-300 hover:bg-[#1090CB] hover:scale-110 hover:shadow-lg"
              >
                <img src={icon} alt="social-icon" className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white border-t py-4 text-center text-sm text-gray-500">
        Copyright © 2021 Lorem. All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
