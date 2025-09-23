
import React from 'react';
import { Navbar } from './components/Navbar/navbar';
import HeroSection from './components/Herosection/hero';
import Servicesdata from './components/Servicesdata/servicesdata';
import VRSection from './components/Section/VRSection';
import CompanySection from './components/Section3/CompanySection';
import Footer from './components/Section4/Footer';

const App: React.FC = () => {
  return (
    <div className="App scroll-smooth">
      <Navbar />
      <section id="home">
        <HeroSection />
      </section>
      <section id="services">
        <Servicesdata />
      </section>
      <section id="about">
        <VRSection />
      </section>
      <section id="company">
        <CompanySection />
      </section>
      <section id="footer">
        <Footer />
      </section>
    </div>
  );
};

export default App;