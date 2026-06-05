import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnchorSVG from './AnchorSVG';
import WaveSVG from './WaveSVG';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const colsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!colsRef.current) return;

    const cols = colsRef.current.children;
    gsap.set(cols, { opacity: 0, y: 20 });

    gsap.to(cols, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 90%',
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === footerRef.current) t.kill();
      });
    };
  }, []);

  return (
    <footer ref={footerRef} className="bg-navy pt-20 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]">
        <div
          ref={colsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16"
        >
          {/* Column 1: Logo & Social */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AnchorSVG size={16} variant="filled" color="#C8A96E" />
              <span className="font-script text-sand-tan text-[36px]">
                Rödel
              </span>
            </div>
            <p className="font-ui font-medium text-cream text-[14px] mb-6">
              Immobilien Sylt
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-sand-tan hover:text-cream transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#"
                className="text-sand-tan hover:text-cream transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-ui font-bold text-sand-tan text-[13px] uppercase tracking-[0.15em] mb-6">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              {['Start', 'Über uns', 'Angebote', 'Kontakt'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="font-body text-cream text-[15px] hover:text-sand-tan transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-ui font-bold text-sand-tan text-[13px] uppercase tracking-[0.15em] mb-6">
              Kontakt
            </h4>
            <div className="flex flex-col gap-2 font-body text-cream text-[15px]">
              <p>Bahnweg 24</p>
              <p>25980 Sylt / Westerland</p>
              <p className="mt-2">Telefon: +49 (0) 4651 990990</p>
              <p>Mobil: +49 (0) 171 3157447</p>
              <p>E-Mail: info@roedel-immobilien-sylt.de</p>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="flex justify-center mb-12">
          <WaveSVG width={600} height={40} color="rgba(242,237,230,0.4)" />
        </div>

        {/* Copyright */}
        <div className="border-t border-cream/30 pt-6">
          <p className="font-ui text-cream/70 text-[13px] text-center">
            © 2025 Rödel Immobilien Sylt. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
