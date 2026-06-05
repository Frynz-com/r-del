import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SectionLabel from '../components/SectionLabel';
import AnimatedRule from '../components/AnimatedRule';
import AnchorSVG from '../components/AnchorSVG';
import WaveSVG from '../components/WaveSVG';

gsap.registerPlugin(ScrollTrigger);

const Tippgeber: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Hero animation
    if (heroRef.current) {
      const heroItems = heroRef.current.querySelectorAll('.hero-animate');
      gsap.set(heroItems, { opacity: 0, y: 40 });
      gsap.to(heroItems, {
        opacity: 1,
        y: 0,
        duration: prefersReducedMotion ? 0.3 : 1.0,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3,
      });
    }

    // Content sections
    contentRefs.current.forEach((ref) => {
      if (!ref) return;
      const items = ref.querySelectorAll('.animate-item');
      gsap.set(items, { opacity: 0, y: 30 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: prefersReducedMotion ? 0.3 : 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref,
          start: 'top 80%',
          once: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const steps = [
    {
      number: '01',
      title: 'Kontakt aufnehmen',
      description:
        'Sie nennen uns diskret den Eigentümer und das Objekt. Alle Informationen werden selbstverständlich vertraulich behandelt.',
    },
    {
      number: '02',
      title: 'Vermittlung erfolgt',
      description:
        'Wir kontaktieren den Eigentümer professionell und führen das Verkaufsverfahren mit unserer langjährigen Expertise durch.',
    },
    {
      number: '03',
      title: 'Prämie erhalten',
      description:
        'Nach erfolgreichem Abschluss des Verkaufs erhalten Sie eine attraktive Tippgeber-Prämie als Anerkennung für Ihre Empfehlung.',
    },
  ];

  return (
    <div className="bg-cream">
      <Navigation />

      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center bg-navy overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/tippgeber-hero.jpg"
            alt="Professioneller Handschlag"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/50" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px] py-32">
          <div className="max-w-[700px]">
            <div className="hero-animate">
              <SectionLabel text="TIPPGEBER-PROGRAMM" light />
            </div>
            <h1 className="hero-animate font-display text-white text-[36px] md:text-[52px] lg:text-[64px] leading-[1.05] mt-6 mb-6">
              Ihr Hinweis kann
              <br />
              wertvoll sein
            </h1>
            <p className="hero-animate font-body text-cream/85 text-[16px] md:text-[18px] leading-[1.7] max-w-[540px]">
              Kennen Sie einen Eigentümer, der seine Immobilie auf Sylt verkaufen
              möchte? Wir honorieren Ihre Empfehlung mit einer attraktiven Prämie.
            </p>
            <div className="hero-animate mt-8">
              <AnimatedRule width={80} color="#C8A96E" />
            </div>
          </div>
        </div>

        {/* Wave decoration bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <WaveSVG width={1200} height={40} color="rgba(242,237,230,0.2)" animate={false} />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-sand-tan py-10">
        <div
          ref={(el) => { contentRefs.current[0] = el; }}
          className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-item">
              <p className="font-display text-navy text-[32px] md:text-[40px]">100%</p>
              <p className="font-ui text-navy/80 text-[13px] uppercase tracking-[0.1em] mt-1">
                Diskretion garantiert
              </p>
            </div>
            <div className="animate-item">
              <p className="font-display text-navy text-[32px] md:text-[40px]">25+</p>
              <p className="font-ui text-navy/80 text-[13px] uppercase tracking-[0.1em] mt-1">
                Jahre Erfahrung
              </p>
            </div>
            <div className="animate-item">
              <p className="font-display text-navy text-[32px] md:text-[40px]">€€€</p>
              <p className="font-ui text-navy/80 text-[13px] uppercase tracking-[0.1em] mt-1">
                Attraktive Prämie
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-cream py-24 md:py-32">
        <div
          ref={(el) => { contentRefs.current[1] = el; }}
          className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]"
        >
          <div className="text-center mb-16">
            <div className="animate-item flex justify-center">
              <SectionLabel text="SO FUNKTIONIERT'S" />
            </div>
            <h2 className="animate-item font-display text-navy text-[32px] md:text-[44px] lg:text-[52px] leading-[1.1] mt-4">
              Drei Schritte zur Prämie
            </h2>
            <p className="animate-item font-body text-navy/75 text-[15px] md:text-[16px] leading-[1.7] max-w-[560px] mx-auto mt-4">
              Der Prozess ist einfach, diskret und für alle Beteiligten
              vorteilhaft. Vertrauen Sie auf unsere professionelle Abwicklung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="animate-item relative bg-white/50 border border-navy/10 p-8 lg:p-10"
              >
                <span className="font-display text-sand-tan text-[48px] leading-none opacity-60">
                  {step.number}
                </span>
                <h3 className="font-display text-navy text-[22px] md:text-[24px] mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-navy/75 text-[15px] leading-[1.7]">
                  {step.description}
                </p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2 z-10">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-sand-tan">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-navy py-24 md:py-32">
        <div
          ref={(el) => { contentRefs.current[2] = el; }}
          className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-[60px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="animate-item">
                <SectionLabel text="IHR VORTEIL" light />
              </div>
              <h2 className="animate-item font-display text-white text-[30px] md:text-[40px] lg:text-[48px] leading-[1.1] mt-4 mb-6">
                Warum Rödel
                <br />
                Immobilien Sylt?
              </h2>
              <div className="animate-item space-y-5">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <AnchorSVG size={20} variant="filled" color="#C8A96E" />
                  </div>
                  <div>
                    <h4 className="font-ui font-medium text-white text-[15px] mb-1">
                      Absolute Diskretion
                    </h4>
                    <p className="font-body text-cream/75 text-[14px] leading-[1.6]">
                      Ihre Identität und alle Informationen werden streng
                      vertraulich behandelt.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <AnchorSVG size={20} variant="filled" color="#C8A96E" />
                  </div>
                  <div>
                    <h4 className="font-ui font-medium text-white text-[15px] mb-1">
                      Langjährige Expertise
                    </h4>
                    <p className="font-body text-cream/75 text-[14px] leading-[1.6]">
                      Als Bankkaufmann und Immobilienfachwirt kenne ich den
                      Sylter Markt seit Jahrzehnten.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <AnchorSVG size={20} variant="filled" color="#C8A96E" />
                  </div>
                  <div>
                    <h4 className="font-ui font-medium text-white text-[15px] mb-1">
                      Attraktive Prämie
                    </h4>
                    <p className="font-body text-cream/75 text-[14px] leading-[1.6]">
                      Bei erfolgreichem Verkauf erhalten Sie eine
                      marktgerechte Tippgeber-Prämie.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <AnchorSVG size={20} variant="filled" color="#C8A96E" />
                  </div>
                  <div>
                    <h4 className="font-ui font-medium text-white text-[15px] mb-1">
                      Nationales & internationales Netzwerk
                    </h4>
                    <p className="font-body text-cream/75 text-[14px] leading-[1.6]">
                      Unsere Käuferdatbank umfasst qualifizierte Interessenten
                      aus aller Welt.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-item">
              <div className="bg-cream/5 border border-cream/20 p-8 lg:p-10">
                <AnchorSVG size={40} variant="outline" color="#C8A96E" className="mb-6" />
                <blockquote className="font-display text-white text-[22px] md:text-[26px] leading-[1.4] italic">
                  "Die besten Immobilien werden oft nicht öffentlich angeboten.
                  Als Tippgeber helfen Sie uns, diese verborgenen Schätze zu
                  entdecken."
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-[1px] h-8 bg-sand-tan" />
                  <div>
                    <p className="font-ui font-medium text-white text-[14px]">
                      Dieter Rödel
                    </p>
                    <p className="font-ui text-cream/60 text-[12px] uppercase tracking-[0.1em]">
                      Gründer & Geschäftsführer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-cream py-24 md:py-32">
        <div
          ref={(el) => { contentRefs.current[3] = el; }}
          className="max-w-[800px] mx-auto px-6 md:px-10"
        >
          <div className="text-center mb-12">
            <div className="animate-item flex justify-center">
              <SectionLabel text="JETZT TIPPGEBER WERDEN" />
            </div>
            <h2 className="animate-item font-display text-navy text-[30px] md:text-[40px] lg:text-[48px] leading-[1.1] mt-4 mb-4">
              Kontaktieren Sie uns diskret
            </h2>
            <p className="animate-item font-body text-navy/75 text-[15px] leading-[1.7] max-w-[520px] mx-auto">
              Füllen Sie das Formular aus oder kontaktieren Sie uns direkt.
              Alle Informationen werden selbstverständlich vertraulich behandelt.
            </p>
          </div>

          <div className="animate-item bg-white/60 border border-navy/10 p-8 md:p-12">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="font-ui font-medium text-navy text-[12px] uppercase tracking-[0.1em] block mb-2">
                    Ihr Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-navy/30 text-navy py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                  />
                </div>
                <div>
                  <label className="font-ui font-medium text-navy text-[12px] uppercase tracking-[0.1em] block mb-2">
                    Ihre E-Mail
                  </label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-navy/30 text-navy py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="font-ui font-medium text-navy text-[12px] uppercase tracking-[0.1em] block mb-2">
                    Ihr Telefon
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-transparent border-b border-navy/30 text-navy py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                  />
                </div>
                <div>
                  <label className="font-ui font-medium text-navy text-[12px] uppercase tracking-[0.1em] block mb-2">
                    Ort der Immobilie
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-navy/30 text-navy py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="font-ui font-medium text-navy text-[12px] uppercase tracking-[0.1em] block mb-2">
                  Ihre Nachricht
                </label>
                <textarea
                  rows={4}
                  placeholder="Beschreiben Sie die Immobilie und den Kontakt zum Eigentümer..."
                  className="w-full bg-transparent border-b border-navy/30 text-navy placeholder:text-navy/40 py-3 font-body text-[15px] focus:outline-none focus:border-sand-tan transition-colors resize-none"
                />
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-sand-tan text-navy font-ui font-medium text-[14px] py-4 hover:brightness-110 transition-all duration-250 hover:shadow-[0_4px_16px_rgba(200,169,110,0.3)]"
                >
                  Diskrete Anfrage senden
                </button>
                <p className="font-ui text-navy/50 text-[12px] text-center mt-4">
                  Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                </p>
              </div>
            </form>
          </div>

          {/* Direct Contact */}
          <div className="animate-item mt-12 text-center">
            <p className="font-body text-navy/70 text-[15px] mb-4">
              Oder kontaktieren Sie uns direkt:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="tel:+494651990990"
                className="font-ui text-navy text-[14px] hover:text-sand-tan transition-colors"
              >
                +49 (0) 4651 990990
              </a>
              <span className="hidden sm:block w-[1px] h-4 bg-navy/30" />
              <a
                href="mailto:info@roedel-immobilien-sylt.de"
                className="font-ui text-navy text-[14px] hover:text-sand-tan transition-colors"
              >
                info@roedel-immobilien-sylt.de
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <section className="bg-navy py-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-3 font-ui text-cream text-[14px] hover:text-sand-tan transition-colors group"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-hover:-translate-x-1 transition-transform"
            >
              <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Zurück zur Startseite
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tippgeber;
