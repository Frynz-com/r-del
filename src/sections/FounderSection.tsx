import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '../components/SectionLabel';
import AnimatedRule from '../components/AnimatedRule';
import WaveSVG from '../components/WaveSVG';

gsap.registerPlugin(ScrollTrigger);

const FounderSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rightColRef.current || !imageRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Right column text stagger
    const rightItems = rightColRef.current.querySelectorAll('.animate-item');
    gsap.set(rightItems, { opacity: 0, y: 30 });
    gsap.to(rightItems, {
      opacity: 1,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    });

    // Left column portrait
    gsap.set(imageRef.current, { opacity: 0, scale: 1.03 });
    gsap.to(imageRef.current, {
      opacity: 1,
      scale: 1,
      duration: prefersReducedMotion ? 0.3 : 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    });

    // Parallax on portrait
    if (!prefersReducedMotion) {
      gsap.to(imageRef.current.querySelector('img'), {
        yPercent: -3,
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
      ref={sectionRef}
      className="bg-cream py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          {/* Left Column - Portrait */}
          <div ref={imageRef} className="relative order-2 lg:order-1" style={{ opacity: 0 }}>
            <div className="overflow-hidden aspect-[4/3]">
              <img
                src="/assets/portrait.jpg"
                alt="Dieter Rödel - Gründer"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Wave curve overlapping top-right */}
            <div className="absolute -top-6 -right-6 hidden lg:block">
              <WaveSVG width={180} height={60} color="#1C3A5F" />
            </div>
          </div>

          {/* Right Column - Text */}
          <div
            ref={rightColRef}
            className="order-1 lg:order-2 relative"
          >
            <div className="animate-item">
              <SectionLabel text="DER GRÜNDER" />
            </div>

            {/* Wave decoration between label and heading */}
            <div className="animate-item my-4 hidden lg:block">
              <WaveSVG width={120} height={30} color="#1C3A5F" />
            </div>

            <h2 className="animate-item font-display text-navy text-[36px] md:text-[48px] leading-[1.1] mb-6">
              Dieter Rödel
            </h2>

            <div className="animate-item font-body text-navy text-[15px] leading-[1.7] max-w-[520px] space-y-4">
              <p className="font-semibold">
                Immobilienkauf und -verkauf sind Vertrauenssache. Es zählt die Qualität und nicht die Quantität.
              </p>
              <p>
                Wenn Sie einen kompetenten Ansprechpartner für Ihre Immobilien suchen, dann sprechen Sie mit mir. Sie gewinnen mit mir einen Partner mit nationalen und internationalen Erfahrungen.
              </p>
              <p>
                Durch meine mehrjährige, erfolgreiche Leitung eines der ältesten Makler Unternehmen auf Sylt bin ich mit den Strukturen und Immobilien auf der Insel Sylt bestens vertraut und lege dabei großen Wert auf absolute Unabhängigkeit und Diskretion, die meine Kunden stets ausdrücklich zu schätzen wissen.
              </p>
              <p>
                Profitieren Sie von meinem Wissen als Bankkaufmann und Fachwirt für Industrie und Immobilien und meinen nationalen und internationalen Netzwerken.
              </p>
              <p>
                Vertrauen Sie auf meine Kompetenz und vereinbaren Sie ein unverbindliches Beratungsgespräch. Ich freue mich darauf Sie kennen zu lernen.
              </p>
              <p className="italic">
                Herzliche Grüße von Ihrer Insel Sylt
              </p>
            </div>

            <div className="animate-item mt-6">
              <AnimatedRule width={80} color="#1C3A5F" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
