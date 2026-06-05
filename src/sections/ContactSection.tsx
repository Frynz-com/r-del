import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import AnchorSVG from '../components/AnchorSVG';

gsap.registerPlugin(ScrollTrigger);

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leftColRef.current || !rightColRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Left column stagger
    const leftItems = leftColRef.current.querySelectorAll('.animate-item');
    gsap.set(leftItems, { opacity: 0, y: 30 });
    gsap.to(leftItems, {
      opacity: 1,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    // Right column fade + slide
    gsap.set(rightColRef.current, { opacity: 0, x: 30 });
    gsap.to(rightColRef.current, {
      opacity: 1,
      x: 0,
      duration: prefersReducedMotion ? 0.3 : 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-navy py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Form */}
          <div ref={leftColRef}>
            <div className="animate-item">
              <SectionLabel text="KONTAKT" light />
            </div>

            <h2 className="animate-item font-display text-white text-[36px] md:text-[48px] leading-[1.1] mt-4 mb-4">
              Wir freuen uns auf Sie
            </h2>

            <p className="animate-item font-body text-cream/90 text-[15px] leading-[1.7] mb-8 max-w-[480px]">
              Besuchen Sie uns in unserem Büro in Westerland oder vereinbaren
              Sie einen persönlichen Beratungstermin.
            </p>

            {/* Contact Details */}
            <div className="animate-item font-body text-cream text-[15px] leading-[1.8] mb-8">
              <p>Rödel Immobilien Sylt</p>
              <p>Bahnweg 24</p>
              <p>25980 Sylt / Westerland</p>
              <p className="mt-3">Telefon: +49 (0) 4651 990990</p>
              <p>Mobil: +49 (0) 171 3157447</p>
              <p>E-Mail: info@roedel-immobilien-sylt.de</p>
            </div>

            {/* Decorative Anchor */}
            <div className="animate-item">
              <AnchorSVG size={50} variant="outline" color="#C8A96E" />
            </div>

            {/* Form */}
            <form className="animate-item mt-10 max-w-[400px] space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-cream/50 text-white placeholder:text-cream/50 py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-Mail"
                  className="w-full bg-transparent border-b border-cream/50 text-white placeholder:text-cream/50 py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Telefon"
                  className="w-full bg-transparent border-b border-cream/50 text-white placeholder:text-cream/50 py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Ihre Nachricht"
                  rows={3}
                  className="w-full bg-transparent border-b border-cream/50 text-white placeholder:text-cream/50 py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-sand-tan text-navy font-ui font-medium text-[14px] py-3.5 hover:brightness-110 transition-all duration-[250ms] hover:shadow-[0_4px_16px_rgba(200,169,110,0.3)]"
              >
                Absenden
              </button>
            </form>
          </div>

          {/* Right Column - Map Image */}
          <div
            ref={rightColRef}
            className="hidden lg:block"
            style={{ opacity: 0 }}
          >
            <div className="overflow-hidden h-full min-h-[500px]">
              <img
                src="/assets/sylt-map.jpg"
                alt="Karte der Insel Sylt"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
