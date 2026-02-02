import React from 'react';
import { User, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-cream/90 backdrop-blur-sm border-b border-gray-100/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-display font-bold text-xl tracking-tight text-dark">
            Cuestionándote
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-12">
          <a href="#" className="text-sm font-sans text-gray-600 hover:text-gold transition-colors">Inicio</a>
          <a href="#" className="text-sm font-sans text-gray-600 hover:text-gold transition-colors">Terapias</a>
          <a href="#" className="text-sm font-sans text-gray-600 hover:text-gold transition-colors">Comunidad</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-700">
            <User size={20} strokeWidth={1.5} />
          </button>
          <button className="md:hidden p-2 text-gray-700">
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
};