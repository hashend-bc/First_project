import React from "react";
import heroImg from "../../assets/hero-illustration.png";
import vectorImg from "../../assets/Vector1.png";
import Halfgreen from "../../assets/green.png";
import { motion } from "framer-motion";

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full bg-[#1090CB1A] min-h-screen flex items-center">
      <div className="max-w-[1536px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 py-12 md:py-16 grid md:grid-cols-2 items-center gap-10 top-[230px]">

        {/* Right Image */}
        <div className="flex justify-center md:justify-end relative order-1 md:order-2">
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #fcf3a9 0%, #faf3be 30%, transparent 70%)",
              opacity: 0.6,
            }}
          />
          <motion.img
            src={heroImg}
            alt="Person working"
            className="relative z-10 w-48 sm:w-64 md:w-80 lg:w-[28rem] xl:w-[32rem]"
          />
        </div>


        <div className="relative order-2 md:order-1 text-center md:text-left">
          <div
            className="absolute top-10 left-1/2 md:left-0 w-40 h-40 sm:w-56 sm:h-56 rounded-full blur-3xl -z-10 transform -translate-x-1/2 md:translate-x-0"
            style={{
              background:
                "radial-gradient(circle, #bda5fa 5%, #d1c0fc 70%, transparent 50%)",
              opacity: 0.5,
            }}
          />

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-snug">
            Experienced <span className="text-[#1090CB]">mobile and web</span> applications and website builders measuring.
          </h1>

          <p className="mt-4 sm:mt-6 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-full md:max-w-md">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders with dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <button className="px-6 py-3 rounded-xl w-40 sm:w-48 h-12 sm:h-14 bg-[#1090CB] text-white font-normal shadow-md hover:bg-white hover:text-[#1090CB] active:scale-95 transition transform duration-200 ease-out hover:scale-105">
              Contact us
            </button>
            <button className="px-6 py-3 w-40 sm:w-48 h-12 sm:h-14 rounded-xl border border-[#1090CB] bg-white text-[#1090CB] font-normal shadow-md hover:bg-[#1090CB] hover:text-white active:scale-95 transition transform duration-200 ease-out hover:scale-105">
              View more
            </button>
          </div>
        </div>

        <img
          src={vectorImg}
          alt="Frame"
          className="absolute top-65 right-0 w-3 sm:w-40 md:w-14 opacity-80"
        />
        <img
          src={Halfgreen}
          alt="Frame"
          className="absolute top-110 left-[0] w-12 sm:w-16 md:w-15 opacity-80 z-10"
        />
      </div>
    </section>
  );
};

export default HeroSection;
