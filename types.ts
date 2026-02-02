import React from 'react';

export interface FacilitatorProps {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}