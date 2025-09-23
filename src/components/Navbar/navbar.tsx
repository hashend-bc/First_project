import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About us" }, // this connects to VRSection.tsx (give VRSection wrapper <section id="about">)
    { id: "services", label: "Services" },
    { id: "company", label: "Blog" },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    return () => {
      sections.forEach((sec) => sec && observer.unobserve(sec));
    };
  }, []);

  return (
    <>
      <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
        <div className="max-w-[1536px] mx-auto flex items-center justify-between py-4 px-6">
          <div className="text-2xl font-bold text-[#1090CB] cursor-pointer">
            <a href="#home">LOGO</a>
          </div>


          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-8 text-gray-700 font-medium relative">
              {navItems.map((item) => (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    className={`cursor-pointer ${
                      active === item.id
                        ? "text-[#1090CB]"
                        : "hover:text-[#1090CB]"
                    }`}
                  >
                    {item.label}
                  </a>
                  {active === item.id && (
                    <span
                      className="absolute w-2 h-2 bg-[#08D3BB] rounded-full"
                      style={{
                        top: "-10px", // fine-tuned vertical position
                        left: "-4px", // sits above first letter
                      }}
                    ></span>
                  )}
                </li>
              ))}
            </ul>
            <a
              href="#footer"
              className="bg-[#1090CB] text-white px-5 py-2 rounded-md hover:bg-[#0d7aad] transition cursor-pointer"
            >
              Contact us
            </a>
          </div>


          <button
            className="md:hidden text-gray-700 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>


        {menuOpen && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-md z-40 md:hidden">
            <ul className="flex flex-col items-center space-y-6 py-10 text-gray-700 font-medium">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`cursor-pointer ${
                      active === item.id
                        ? "text-[#1090CB]"
                        : "hover:text-[#1090CB]"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#footer"
                  className="bg-[#1090CB] text-white px-5 py-2 rounded-md hover:bg-[#0d7aad] transition cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>


      <style>
        {`
          html {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </>
  );
};

export default Navbar;
