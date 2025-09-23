import type { FC } from "react";
import { useState } from "react";
import Bell from "../../assets/Bell.png";
import Yelloweclipse from "../../assets/yello.png";
import beneoshopImage from "../../assets/beneoshop.png";
import caspioImage from "../../assets/caspio.png";
import HyperGridImage from "../../assets/HyperGrid.png";
import leotrippiImage from "../../assets/leotrippi.png";

const CompanySection: FC = () => {
  const [bellClicked, setBellClicked] = useState(false);

  const handleBellClick = () => {
    setBellClicked(true);
    setTimeout(() => setBellClicked(false), 700);
  };

  return (
    <section className="relative w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-12 py-12 md:py-16">
      {/* Background Image */}
      <img
        src={Yelloweclipse}
        alt="Yellow Eclipse"
        className="absolute -bottom-0 left-0 w-[180px] sm:w-[250px] md:w-[300px] h-auto opacity-60 pointer-events-none"
      />

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full max-w-6xl mb-16 px-2 sm:px-4">
        {/* Left Card */}
        <div className="bg-gray-100 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-md flex flex-col justify-between 
                        transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-6">
              Lorem Ipsum is simply dummy text.
            </h2>
            <p className="text-[#545454] text-sm sm:text-base leading-relaxed text-center mb-6 sm:mb-8">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects. We build and develop mobile applications for several top
              platforms, including Android & IOS.
            </p>
          </div>
          <button className="bg-[#1090CB] text-white h-[45px] w-[140px] sm:h-[49px] sm:w-[153px] rounded-lg text-sm font-medium 
                             mx-auto block hover:bg-sky-700 transition">
            View More
          </button>
        </div>


        <div className="relative">

          <div
            className="absolute -left-10 top-1/4 w-32 sm:w-40 h-48 sm:h-60 rounded-full blur-3xl z-0"
            style={{
              background: "radial-gradient(circle, #FFD9EB 0%, transparent 70%)",
              opacity: 1,
            }}
          />

          <div
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 sm:w-56 md:w-72 h-40 sm:h-56 md:h-72 rounded-full blur-3xl z-0"
            style={{
              background: "radial-gradient(circle, #FFD9EB 0%, transparent 70%)",
              opacity: 0.8,
            }}
          />

          <div className="relative z-10 bg-[#1090CB] text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-md flex flex-col justify-between 
                          transition-transform duration-300 hover:scale-105 hover:shadow-xl">
    
            <div
              onClick={handleBellClick}
              className={`absolute -top-10 -right-5 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 cursor-pointer 
                         transition-transform duration-300 
                         ${bellClicked ? "animate-bounce" : ""}`}
            >
              <img src={Bell} alt="Bell" className="w-full h-full" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-center mb-4 sm:mb-6">
                Lorem Ipsum is simply dummy text.
              </h2>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed text-center mb-6 sm:mb-8">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                applications and website builders measuring dozens of completed
                projects. We build and develop mobile applications for several top
                platforms, including Android & IOS.
              </p>
            </div>
            <button className="bg-white text-[#1090CB] h-[45px] w-[140px] sm:h-[49px] sm:w-[153px] rounded-lg text-sm font-medium 
                               mx-auto block hover:bg-gray-100 transition">
              View More
            </button>
          </div>
        </div>
      </div>

      <div className="relative text-center w-full max-w-6xl">
        <h3 className="text-lg sm:text-xl md:text-2xl font-medium mb-6 sm:mb-8 relative z-10">
          You will be in good Company
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-12 px-4 sm:px-8 lg:px-12 relative z-10">
          {[beneoshopImage, caspioImage, HyperGridImage, leotrippiImage].map(
            (img, i) => (
              <img
                key={i}
                src={img}
                alt={`company-${i}`}
                className="object-contain h-[90px] sm:h-[120px] md:h-[160px] lg:h-[200px] xl:h-[225px] 
                           w-auto transition-transform duration-300 ease-in-out hover:scale-110 cursor-pointer"
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default CompanySection;
