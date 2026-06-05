import React, { useEffect } from 'react';
import { useLocation } from 'react-router';
import Navigation from '../components/Navigation';
import HeroSection from '../sections/HeroSection';
import PhilosophySection from '../sections/PhilosophySection';
import FounderSection from '../sections/FounderSection';
import PropertiesSection from '../sections/PropertiesSection';
import ContactSection from '../sections/ContactSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    window.setTimeout(() => {
      document
        .querySelector(location.hash)
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [location.hash]);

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
