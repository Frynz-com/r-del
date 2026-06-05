import React from 'react';

interface AnchorSVGProps {
  size?: number;
  variant?: 'outline' | 'filled';
  color?: string;
  className?: string;
}

const AnchorSVG: React.FC<AnchorSVGProps> = ({
  size = 50,
  variant = 'outline',
  color,
  className = '',
}) => {
  const strokeColor = color || (variant === 'outline' ? '#1C3A5F' : 'none');
  const fillColor = variant === 'filled' ? (color || '#C8A96E') : 'none';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fillColor}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2V14M12 14C10.5 13 8.5 12 6 12C4.5 12 3 12.5 2 13.5C3.5 17.5 7.5 20 12 20C16.5 20 20.5 17.5 22 13.5C21 12.5 19.5 12 18 12C15.5 12 13.5 13 12 14ZM12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z"
        stroke={strokeColor}
        strokeWidth={variant === 'outline' ? 1.2 : 0}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={fillColor}
      />
    </svg>
  );
};

export default AnchorSVG;
