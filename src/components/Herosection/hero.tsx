import React from "react";
import heroImg from "../../assets/hero-illustration.png";
import vectorImg from "../../assets/Vector1.png";

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-r from-white to-blue-50">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid md:grid-cols-2 items-center gap-10">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Experienced{" "}
            <span className="text-blue-500">mobile and web</span>{" "}
            applications and website builders measuring.
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
            applications and website builders measuring dozens of completed
            projects. We build and develop mobile applications for several top
            platforms, including Android & IOS.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition">
              Contact us
            </button>
            <button className="px-6 py-3 rounded-xl border border-gray-300 bg-white text-gray-800 font-semibold hover:bg-gray-50 transition">
              View more
            </button>
          </div>
        </div>
        <div className="flex md:w-1/2 mb-8 md:mb-0 d:justify-end relative">
          <img src={vectorImg} alt="Frame"/>
        </div>
        <div className="md:w-1/2 mb-8 md:mb-0 d:justify-end relative">
          <img src={heroImg} alt="Person working" className="md:w-200px"/>
        </div>
        


      </div>
    </section>
  );
};

export default HeroSection;