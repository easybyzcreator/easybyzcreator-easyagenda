
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import TargetAudience from './components/TargetAudience';
import AboutUs from './components/AboutUs';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0A1E29]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <PainSection />
        <HowItWorks />
        <Benefits />
        <TargetAudience />
        <AboutUs />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
