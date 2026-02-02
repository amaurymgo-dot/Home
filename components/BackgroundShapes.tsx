import React from 'react';

export const OrganicCircle: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 200" className={`absolute opacity-20 pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
    <path fill="none" stroke="#D4AF37" strokeWidth="0.8" d="M100,20 A80,80 0 1,1 100,180 A80,80 0 1,1 100,20 M100,35 A65,65 0 1,0 100,165 A65,65 0 1,0 100,35 M100,50 A50,50 0 1,1 100,150 A50,50 0 1,1 100,50" />
  </svg>
);

export const ThoughtSpiral: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 300 200" className={`absolute opacity-10 pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
    <path 
      fill="none" 
      stroke="#666" 
      strokeWidth="1" 
      strokeLinecap="round"
      d="M20,100 C40,80 60,120 80,100 C100,80 100,140 120,120 C140,100 140,60 160,80 C180,100 200,150 220,130 C240,110 230,50 250,70 C270,90 280,100 290,100"
    />
  </svg>
);

export const ZenLines: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={`absolute opacity-10 pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
     <path d="M10,50 Q25,25 40,50 T70,50 T100,50" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
     <path d="M0,60 Q20,35 50,60 T90,60" fill="none" stroke="#000" strokeWidth="0.2" />
  </svg>
);