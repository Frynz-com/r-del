import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import PropertyCard from '../components/PropertyCard';

gsap.registerPlugin(ScrollTrigger);

const properties = [
  {
    image: '/assets/property-1.jpg',
    name: 'Kampener Heide',
    location: 'Kampen',
    price: 'Auf Anfrage',
  },
  {
    image: '/assets/property-2.jpg',
    name: 'Hörnumersand',
    location: 'Hörnum',
    price: 'Auf Anfrage',
  },
  {
    image: '/assets/property-3.jpg',
    name: 'Westerland Promenade',
    location: 'Westerland',
    price: 'Auf Anfrage',
  },
];

const PropertiesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current || !gridRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Header reveal
    const headerItems = headerRef.current.querySelectorAll('.animate-item');
    gsap.set(headerItems, { opacity: 0, y: 30 });
    gsap.to(headerItems, {
      opacity: 1,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    // Cards stagger
    const cards = gridRef.current.children;
    gsap.set(cards, { opacity: 0, y: 50 });
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current || t.trigger === gridRef.current)
          t.kill();
      });
    };
  }, []);

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="bg-cream py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <div className="animate-item flex justify-center">
            <SectionLabel text="UNSERE ANGEBOTE" />
          </div>
          <h2 className="animate-item font-display text-navy text-[36px] md:text-[48px] leading-[1.1] mt-4 mb-4">
            Außergewöhnliche Immobilien
          </h2>
          <p className="animate-item font-body text-navy/80 text-[15px] leading-[1.7] max-w-[600px] mx-auto">
            Vom reetgedeckten Friesenhaus bis zur modernen Strandvilla — wir
            führen Sie zu Sylts schönsten Immobilien.
          </p>
        </div>

        {/* Property Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {properties.map((property) => (
            <PropertyCard
              key={property.name}
              image={property.image}
              name={property.name}
              location={property.location}
              price={property.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
