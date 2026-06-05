import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
  distance?: number;
  stagger?: number;
  triggerStart?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 40,
  stagger = 0,
  triggerStart = 'top 80%',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const elements = stagger > 0
      ? containerRef.current.children
      : [containerRef.current];

    const fromX =
      direction === 'left' ? -distance : direction === 'right' ? distance : 0;
    const fromY =
      direction === 'up' ? distance : direction === 'down' ? -distance : 0;

    gsap.set(elements, {
      opacity: 0,
      x: fromX,
      y: fromY,
    });

    gsap.to(elements, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: prefersReducedMotion ? 0.3 : duration,
      delay,
      ease: 'power3.out',
      stagger: prefersReducedMotion ? 0 : stagger,
      scrollTrigger: {
        trigger: containerRef.current,
        start: triggerStart,
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === containerRef.current) t.kill();
      });
    };
  }, [direction, delay, duration, distance, stagger, triggerStart]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};

export default ScrollReveal;
