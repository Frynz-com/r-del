import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import imagesLoaded from 'imagesloaded';
import AnchorSVG from '../components/AnchorSVG';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ctaBarRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!heroRef.current || !imageLoaded) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    if (prefersReducedMotion) {
      gsap.set([bgRef.current, panelRef.current, ctaBarRef.current, scrollIndicatorRef.current], {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      });
      if (headingRef.current) {
        headingRef.current.style.opacity = '1';
      }
      return;
    }

    // 1. Background image scale
    tl.fromTo(
      bgRef.current,
      { scale: 1.05, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5 }
    );

    // 2. Split-panel slide in
    tl.fromTo(
      panelRef.current,
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.0 },
      '-=0.8'
    );

    // 3. Heading characters stagger
    if (headingRef.current) {
      const chars = headingRef.current.querySelectorAll('.char');
      tl.fromTo(
        chars,
        { opacity: 0 },
        { opacity: 1, stagger: 0.02, duration: 0.8 },
        '-=0.5'
      );
    }

    // 4. CTA bar slide up
    tl.fromTo(
      ctaBarRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.3'
    );

    // 5. Scroll indicator
    tl.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 0.6, duration: 0.6 },
      '-=0.2'
    );
  }, [imageLoaded]);

  useEffect(() => {
    const img = heroRef.current?.querySelector('img');
    if (img) {
      imagesLoaded(img, () => setImageLoaded(true));
    }
  }, []);

  const splitTextToChars = (text: string) => {
    return text.split('').map((char, i) => (
      <span
        key={i}
        className="char inline-block"
        style={{ opacity: 0 }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[100dvh] overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{ opacity: 0 }}
      >
        <img
          src="/assets/sylt-hero.jpg"
          alt="Sylt Küstenlandschaft"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Split-Panel Overlay */}
      <div
        ref={panelRef}
        className="absolute left-[5%] md:left-[10%] lg:left-[15%] top-1/2 -translate-y-1/2 flex flex-col md:flex-row"
        style={{ opacity: 0 }}
      >
        {/* Left Panel - Navy with Heading */}
        <div className="bg-navy p-6 md:p-8 lg:p-10 w-[300px] md:w-[380px] lg:w-[420px]">
          <h1
            ref={headingRef}
            className="font-display text-white text-[48px] md:text-[64px] lg:text-[80px] leading-[1.0] mb-6"
          >
            <span className="block">{splitTextToChars('Immobilien')}</span>
            <span className="block">{splitTextToChars('auf Sylt')}</span>
          </h1>
          <div className="w-[120px] h-[1px] bg-cream/60 mb-4" />
          <span className="font-ui font-bold text-cream text-[13px] uppercase tracking-[0.3em]">
            SYLT
          </span>
        </div>

        {/* Right Panel - Cream with Text */}
        <div className="bg-cream p-6 md:p-8 lg:p-10 w-[300px] md:w-[400px] lg:w-[480px] relative">
          {/* Vertical Anchor Ornament */}
          <div className="absolute top-6 right-6">
            <AnchorSVG size={40} variant="outline" color="#1C3A5F" />
          </div>

          <p className="font-body text-navy text-[16px] leading-relaxed mb-4 mt-8 md:mt-0">
            <span className="font-body font-semibold">
              Herzlich willkommen bei Rödel Immobilien Sylt
            </span>
          </p>
          <p className="font-body text-navy/80 text-[15px] leading-[1.7]">
            Seit über 25 Jahren begleiten wir Käufer und Verkäufer auf der
            Insel Sylt. Unser Familienunternehmen steht für persönliche
            Beratung, diskrete Vermittlung und ein tiefes Verständnis für die
            lokale Immobilienlandschaft.
          </p>
          <div className="w-[60px] h-[1px] bg-navy/40 mt-6" />
        </div>
      </div>

      {/* Asymmetric CTA Bar */}
      <div
        ref={ctaBarRef}
        className="absolute left-[5%] md:left-[10%] lg:left-[15%] bottom-[15%] md:bottom-[12%]"
        style={{ opacity: 0 }}
      >
        <div
          className="bg-sand-tan flex items-center justify-center px-8 md:px-16 py-5 md:py-6"
          style={{
            clipPath: 'polygon(0 0, 85% 0, 100% 100%, 0 100%)',
          }}
        >
          <button
            onClick={() => {
              const el = document.querySelector('#philosophy');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-navy font-ui font-medium text-[14px] px-8 py-3 hover:bg-cream transition-all duration-[250ms]"
          >
            Mehr erfahren
          </button>
        </div>
        <p className="font-ui text-white/80 text-[12px] text-center mt-3">
          ( Erfahrung & Vertrauen )
        </p>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-pulse"
        style={{ opacity: 0 }}
      >
        <AnchorSVG size={24} variant="outline" color="#FFFFFF" />
      </div>
    </section>
  );
};

export default HeroSection;
