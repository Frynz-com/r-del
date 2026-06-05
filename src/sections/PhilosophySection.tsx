import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import AnimatedRule from '../components/AnimatedRule';
import AnchorSVG from '../components/AnchorSVG';

gsap.registerPlugin(ScrollTrigger);

const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leftColRef.current || !imageRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Left column stagger
    const leftItems = leftColRef.current.querySelectorAll('.animate-item');
    gsap.set(leftItems, { opacity: 0, y: 40 });
    gsap.to(leftItems, {
      opacity: 1,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    // Right column image
    gsap.set(imageRef.current, { opacity: 0, scale: 1.05 });
    gsap.to(imageRef.current, {
      opacity: 1,
      scale: 1,
      duration: prefersReducedMotion ? 0.3 : 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    // Parallax on image
    if (!prefersReducedMotion) {
      gsap.to(imageRef.current.querySelector('img'), {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="bg-cream py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div ref={leftColRef} className="relative">
            <div className="animate-item">
              <SectionLabel text="UNSERE PHILOSOPHIE" />
            </div>

            <h2 className="animate-item font-display text-navy text-[36px] md:text-[48px] lg:text-[48px] leading-[1.1] mt-4 mb-6">
              Immobilien
              <br />
              mit Weitblick
            </h2>

            <p className="animate-item font-body text-navy text-[15px] leading-[1.7] max-w-[500px]">
              Seit über 25 Jahren begleiten wir Käufer und Verkäufer auf der
              Insel Sylt. Unser Familienunternehmen steht für persönliche
              Beratung, diskrete Vermittlung und ein tiefes Verständnis für die
              lokale Immobilienlandschaft.
            </p>

            <div className="animate-item mt-6">
              <AnimatedRule width={80} color="#1C3A5F" />
            </div>

            <div className="animate-item mt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block bg-sand-tan text-navy font-ui font-medium text-[14px] px-9 py-3.5 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-[250ms] hover:shadow-[0_4px_16px_rgba(200,169,110,0.3)]"
              >
                Über uns
              </a>
            </div>

            {/* Decorative Anchor */}
            <div className="absolute -bottom-8 -left-4 opacity-20 hidden lg:block">
              <AnchorSVG size={70} variant="outline" color="#1C3A5F" />
            </div>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="relative" style={{ opacity: 0 }}>
            <div className="overflow-hidden aspect-[3/4]">
              <img
                src="/assets/frisian-house.jpg"
                alt="Traditionelles Friesenhaus auf Sylt"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Anchor ornament overlapping top-right */}
            <div className="absolute -top-4 -right-4">
              <AnchorSVG size={50} variant="filled" color="#C8A96E" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
