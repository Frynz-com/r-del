import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setMoreOpen(false);
    setMenuOpen(false);
  }, [location]);

  const mainItems = [
    { label: 'Startseite', href: '/', scrollTo: '#hero' },
    { label: 'Immobilien Angebote', href: '/#properties', scrollTo: '#properties' },
    { label: 'Tippgeber', href: '/tippgeber' },
    { label: 'Kontakt', href: '/#contact', scrollTo: '#contact' },
  ];

  const moreItems = [
    { label: 'Sie wollen verkaufen?', href: '/#philosophy', scrollTo: '#philosophy' },
    { label: 'Referenzen', href: '/#properties', scrollTo: '#properties' },
    { label: 'Anfrage', href: '/#contact', scrollTo: '#contact' },
    { label: 'Ferienvermietung', href: '/#properties', scrollTo: '#properties' },
  ];

  const handleMainClick = (item: typeof mainItems[0]) => {
    setMenuOpen(false);
    if ((item.href === '/' || item.href.startsWith('/#')) && item.scrollTo && isHome) {
      setTimeout(() => {
        const el = document.querySelector(item.scrollTo!);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleMoreClick = (item: typeof moreItems[0]) => {
    setMoreOpen(false);
    if ((item.href === '/' || item.href.startsWith('/#')) && item.scrollTo && isHome) {
      setTimeout(() => {
        const el = document.querySelector(item.scrollTo!);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const headerBg = scrolled
    ? 'bg-cream/95 backdrop-blur-[8px] shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
    : 'bg-transparent';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-out ${headerBg}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-[60px] h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0"
            onClick={() => {
              setMenuOpen(false);
              setMoreOpen(false);
            }}
          >
            <img
              src="/assets/logo.png"
              alt="Rödel Immobilien Sylt"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {mainItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => handleMainClick(item)}
                className="font-ui font-medium text-navy text-[14px] relative group whitespace-nowrap"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-sand-tan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
              </Link>
            ))}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="font-ui font-medium text-navy text-[14px] relative group flex items-center gap-1.5 whitespace-nowrap"
              >
                Mehr
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={`transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M1 1L5 5L9 1" stroke="#1C3A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-sand-tan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center" />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full right-0 mt-3 w-56 bg-cream/95 backdrop-blur-[8px] border border-navy/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] py-2 transition-all duration-300 ${
                  moreOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                {moreItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => handleMoreClick(item)}
                    className="block font-ui font-medium text-navy text-[13px] px-5 py-3 hover:bg-sand-tan/20 hover:text-navy transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <Link
            to="/#contact"
            onClick={() => {
              if (isHome) {
                setTimeout(() => {
                  const el = document.querySelector('#contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="hidden lg:inline-block bg-sand-tan text-navy font-ui font-medium text-[13px] px-5 py-2.5 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-250 hover:shadow-[0_4px_16px_rgba(200,169,110,0.3)] whitespace-nowrap"
          >
            Termin vereinbaren
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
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
        className={`fixed inset-0 z-40 bg-cream transition-all duration-500 lg:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-6 pt-20">
          {[...mainItems, ...moreItems].map((item, i) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => handleMainClick(item as typeof mainItems[0])}
              className="font-display text-navy text-[28px] md:text-[32px]"
              style={{
                transitionDelay: menuOpen ? `${i * 60}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateX(0)' : 'translateX(-30px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-sand-tan text-navy font-ui font-medium text-[14px] px-8 py-3 mt-4"
            style={{
              transitionDelay: menuOpen ? '480ms' : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            Termin vereinbaren
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navigation;
