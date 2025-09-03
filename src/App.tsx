// src/App.tsx
import React from 'react';
import Navbar from './components/Navbar/navbar';
import HeroSection from './components/Herosection/hero'
const App: React.FC = () => {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
    </div>
  );
};

export default App;