import React from "react";
import faceImage from "../../assets/happyface.png";
import vrImage from "../../assets/vr.svg";
import phoneImage from "../../assets/phone.png";
import mockupImg from "../../assets/mockup.png";

interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  iconBg: string;
  extra?: React.ReactNode;
}

const introSection = {
  id: "intro",
  title: "Lorem Ipsum is simply dummy text of the printing.",
  subtitle:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
};

const sections: SectionData[] = [
  {
    id: "feature1",
    title: "Lorem Ipsum is simply dummy text of the printing.",
    description:
      "KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.",
    image: phoneImage,
    imageAlt: "App Preview",
    imagePosition: "right",
    iconBg: "#08D3BB",
  },
  {
    id: "feature2",
    title: "Lorem Ipsum is simply dummy text of the printing.",
    description:
      "KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.",
    image: mockupImg,
    imageAlt: "Stacked Mockups",
    imagePosition: "left",
    iconBg: "#1090CB",
  },
  {
    id: "vr",
    title: "Lorem Ipsum is simply dummy text of the printing.",
    description:
      "KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.",
    image: vrImage,
    imageAlt: "VR Man",
    imagePosition: "right",
    iconBg: "#9208D3",
  },
];

const VRSection: React.FC = () => {
  return (
    <section className="w-full bg-white">
      {/* Intro Section */}
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 py-16 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
          {introSection.title}
        </h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
          {introSection.subtitle}
        </p>
      </div>


      {sections.map((section) => (
        <div
          key={section.id}
          className="py-10 relative w-full bg-white"
        >
          <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 grid md:grid-cols-2 gap-8 items-center relative">
            

            {section.imagePosition === "left" && (
              <div className="order-2 md:order-1 flex justify-center md:justify-start">
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  className="w-full max-w-[700px] h-auto"
                />
              </div>
            )}


            <div
              className={`space-y-4 sm:space-y-6 md:space-y-8 px-0 sm:px-4 md:px-6 lg:px-8 ${
                section.imagePosition === "right"
                  ? "order-1 md:order-1"
                  : "order-1 md:order-2"
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: section.iconBg }}
                >
                  <img src={faceImage} alt="Happy Face" className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Lorem Ipsum is simply dummy text
                  </p>
                  <p className="text-sm text-gray-500">
                    Lorem Ipsum is simply dummy text
                  </p>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900">
                <span className="text-[#1090CB]">Lorem Ipsum</span> is simply
                dummy text of the printing.
              </h3>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg">
                {section.description}
              </p>
            </div>


            {section.imagePosition === "right" && (
              <div className="order-2 md:order-2 flex justify-center md:justify-end">
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  className="relative z-10 w-full max-w-[1000px] h-auto"
                />
                {section.extra && section.extra}
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default VRSection;
