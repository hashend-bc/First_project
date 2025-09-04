import heroImg from "../assets/src/assets/hero-illustration.png"; // Hero image
import BlueCurve from "../assets/Vector1.png";
import GreenCurve from "../assets/green.png";
import WebIcon from "../assets/WEB.png";
import SeoIcon from "../assets/SEO.png";
import ArvrIcon from "../assets/AR.png";
import MobileIcon from "../assets/mobile.png";



// icons
// import { Monitor, Search, Code, Smartphone } from "lucide-react";

const HomePage = () => {
  const services = [
    {
      icon: <img src={WebIcon} alt="Web Application" className="w-8 h-8" />,
      title: "Web Application",
      description: "Lorem Ipsum is simply ",
      bgColor: "bg-purple-100",
    },
    {
      icon: <img src={SeoIcon} alt="SEO" className="w-8 h-8" />,
      title: "SEO",
      description: "Lorem Ipsum is simply ",
      bgColor: "bg-green-100",
    },
    {
      icon: <img src={ArvrIcon} alt="AR/VR" className="w-8 h-8" />,
      title: "AR/VR Solutions",
      description: "Lorem Ipsum is simply .",
      bgColor: "bg-blue-100",
    },
    {
      icon: <img src={MobileIcon} alt="Mobile Apps" className="w-8 h-8" />,
      title: "Mobile Applications",
      description: "Lorem Ipsum is simply ",
      bgColor: "bg-red-100",
    },
  ]; 
  


  return (
    <div>
      {/* ================= HERO SECTION ================= */}
  
      <section className="relative bg-blue-100 py-16 overflow-hidden">
        {/* Blue curve */}
        <img
          src={BlueCurve}
          alt=""
          aria-hidden
          className="pointer-events-none select-none absolute top-24 -right-2 w-10 md:w-14 opacity-90"
        />
        

         {/* <div className="relative h-0">
          <img
    src={GreenCurve}
    alt="Green Curve"
    className="pointer-events-none select-none absolute bottom-0 left-0 w-40 md:w-56"
  />
        </div>  */}

         
       {/* test 1 */}
           

        <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              <span className="whitespace-nowrap">
                Experienced <span className="text-blue-500">mobile and web</span>
              </span>
              <br />
              applications and website
              <br />
              builders measuring.
            </h1>

            <p className="mt-4 text-gray-600 text-lg">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web{" "}
              <br />
              application and website builders measuring dozens of completed
              projects. <br />
              We build and develop mobile applications for several top platforms,{" "}
              <br /> including Android & iOS.
            </p>

            <div className="mt-6 flex gap-4 justify-center md:justify-start">
              <button className="px-6 py-3 rounded-lg font-medium text-white bg-blue-500 hover:bg-blue-600 transition !text-white !bg-blue-500">
               Contact us
            </button>

              <button className="border border-blue-500 text-blue-500 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition">
                View more
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 mt-10 md:mt-0 flex justify-center">
            <img src={heroImg} alt="Hero" className="w-[400px] md:w-[500px]" />
          </div>
        </div>

        
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="py-12 bg-white">
       <div className="absolute left-0 top-160 z-80">
            <img src={GreenCurve} alt="icon" className="w-10 h-90" />
            </div> 


        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`p-4 rounded-xl ${service.bgColor}`}>
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;   //test 2
// test3
//test 4
//test 5