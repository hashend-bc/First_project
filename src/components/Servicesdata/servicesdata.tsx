import WebIcon from "../../assets/WEB.png";
import SeoIcon from "../../assets/SEO.png";
import ArvrIcon from "../../assets/AR.png";
import MobileIcon from "../../assets/mobile.png";

const images = [WebIcon, SeoIcon, ArvrIcon, MobileIcon];

const Servicesdata = () => {
  return (
    <section className="bg-white py-4 mt-[20px]">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="flex justify-center transition-transform duration-300 hover:scale-110 hover:shadow-lg hover:shadow-gray-300 rounded-xl p-4"
          >
            <img src={img} alt={`Feature ${i + 1}`} />
          </div>
        ))}
      </div>

      <div className="top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent pointer-events-none" />

      <hr className="border-t-2 border-gray-300 my-8 -mx-6 sm:-mx-10 md:-mx-16 lg:-mx-24" />
    </section>
  );
};

export default Servicesdata;
