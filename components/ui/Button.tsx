import React from 'react';
import { ButtonProps } from '../../types';

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseStyles = "rounded-full px-8 py-3 transition-all duration-300 font-sans text-sm tracking-wide font-medium flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white",
    secondary: "bg-white border border-gold/40 text-gray-900 shadow-sm hover:shadow-md",
    outline: "border border-gray-300 text-gray-600 hover:border-gold hover:text-gold"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};