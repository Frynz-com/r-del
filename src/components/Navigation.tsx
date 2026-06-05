import React, { useState, useEffect } from 'react';
import AnchorSVG from './AnchorSVG';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Start', href: '#hero' },
    { label: 'Über uns', href: '#philosophy' },
    { label: 'Angebote', href: '#properties' },
    { label: 'Kontakt', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[400ms] ease-out ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-[8px] shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-[60px] h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            className="flex items-center gap-2"
          >
            <AnchorSVG
              size={16}
              variant="outline"
              color={scrolled ? '#C8A96E' : '#C8A96E'}
            />
            <div className="flex flex-col">
              <span
                className={`font-script text-[28px] leading-none ${
                  scrolled ? 'text-sand-tan' : 'text-sand-tan'
                }`}
              >
                Rödel
              </span>
              <span
                className={`font-ui font-medium text-[11px] uppercase tracking-[0.1em] ${
                  scrolled ? 'text-navy' : 'text-navy'
                }`}
              >
                Immobilien Sylt
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="font-ui font-medium text-navy text-[14px] relative group"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-sand-tan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
              </a>
            ))}
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-sand-tan text-navy font-ui font-medium text-[14px] px-6 py-2.5 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-[250ms] hover:shadow-[0_4px_16px_rgba(200,169,110,0.3)]"
            >
              Termin vereinbaren
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü öffnen"
          >
            <span
              className={`block w-6 h-[2px] bg-navy transition-transform duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[5px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-navy transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-navy transition-transform duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[5px]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-cream transition-all duration-500 md:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className="font-display text-navy text-[36px]"
              style={{
                transitionDelay: menuOpen ? `${i * 80}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen
                  ? 'translateX(0)'
                  : 'translateX(-30px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Navigation;
