import React from 'react';

interface ShieldIconProps {
  className?: string;
}

const ShieldIcon: React.FC<ShieldIconProps> = ({ className = "w-8 h-8" }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <path 
        d="M12 2L3 7V12C3 17.55 6.84 22.74 12 24C17.16 22.74 21 17.55 21 12V7L12 2Z" 
        fill="currentColor"
      />
      <path 
        d="M10 14L8 12L9.41 10.59L10 11.17L14.59 6.58L16 8L10 14Z" 
        fill="white"
      />
    </svg>
  );
};

export default ShieldIcon;