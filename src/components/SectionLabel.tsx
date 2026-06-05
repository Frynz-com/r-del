import React from 'react';
import AnchorSVG from './AnchorSVG';

interface SectionLabelProps {
  text: string;
  light?: boolean;
  className?: string;
}

const SectionLabel: React.FC<SectionLabelProps> = ({
  text,
  light = false,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <AnchorSVG
        size={14}
        variant="filled"
        color={light ? '#C8A96E' : '#C8A96E'}
      />
      <span
        className={`font-ui font-bold text-[13px] uppercase tracking-[0.15em] ${
          light ? 'text-sand-tan' : 'text-sand-tan'
        }`}
      >
        {text}
      </span>
    </div>
  );
};

export default SectionLabel;
