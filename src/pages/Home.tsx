import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../sections/HeroSection';
import PhilosophySection from '../sections/PhilosophySection';
import FounderSection from '../sections/FounderSection';
import PropertiesSection from '../sections/PropertiesSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="bg-cream">
      <Navigation />
      <main>
        <HeroSection />
        <PhilosophySection />
        <FounderSection />
        <PropertiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
