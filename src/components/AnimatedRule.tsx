import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedRuleProps {
  width?: number;
  color?: string;
  className?: string;
}

const AnimatedRule: React.FC<AnimatedRuleProps> = ({
  width = 80,
  color = '#1C3A5F',
  className = '',
}) => {
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ruleRef.current) return;

    gsap.set(ruleRef.current, { scaleX: 0, transformOrigin: 'left center' });

    gsap.to(ruleRef.current, {
      scaleX: 1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ruleRef.current,
        start: 'top 85%',
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === ruleRef.current) t.kill();
      });
    };
  }, []);

  return (
    <div
      ref={ruleRef}
      className={className}
      style={{
        width,
        height: 1,
        backgroundColor: color,
      }}
    />
  );
};

export default AnimatedRule;
