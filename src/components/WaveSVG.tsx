import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WaveSVGProps {
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  animate?: boolean;
}

const WaveSVG: React.FC<WaveSVGProps> = ({
  width = 200,
  height = 60,
  color = '#1C3A5F',
  strokeWidth = 1.5,
  className = '',
  animate = true,
}) => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!animate || !pathRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: path,
        start: 'top 70%',
        once: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === path) t.kill();
      });
    };
  }, [animate]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        ref={pathRef}
        d={`M0 ${height / 2} C${width * 0.15} ${height * 0.1}, ${width * 0.35} ${height * 0.9}, ${width * 0.5} ${height / 2} S${width * 0.85} ${height * 0.1}, ${width} ${height / 2}`}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

export default WaveSVG;
