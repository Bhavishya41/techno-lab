import React from 'react';
import { TechBackground } from './components/TechBackground';
import { HeroSection } from './components/HeroSection';
import { TeamSection } from './components/TeamSection';
import { MemoriesSection } from './components/MemoriesSection';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Tech background with glass cubes and neural networks */}
      <TechBackground />
      
      {/* Smooth scroll container */}
      <div className="relative z-10">
        <HeroSection />
        <TeamSection />
        <MemoriesSection />
        <EventsSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;