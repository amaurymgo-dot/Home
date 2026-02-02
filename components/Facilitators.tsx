import React from 'react';
import { FacilitatorProps } from '../types';

const FacilitatorCard: React.FC<FacilitatorProps> = ({ name, role, description, image }) => (
  <div className="flex flex-col md:flex-row gap-8 items-start p-8 bg-white/40 backdrop-blur-sm rounded-3xl border border-white/60 hover:border-gold/30 transition-all duration-500 group">
    <div className="w-full md:w-1/3 flex-shrink-0">
      <div className="aspect-[3/4] overflow-hidden rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 relative">
         <img src={image} alt={name} className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-gold/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
    </div>
    <div className="w-full md:w-2/3 flex flex-col justify-center h-full pt-2">
      <h3 className="font-display text-2xl font-bold mb-1 text-dark">{name}</h3>
      <p className="font-sans text-gold text-sm uppercase tracking-widest mb-4">{role}</p>
      <p className="font-sans font-light text-gray-600 leading-relaxed text-lg">
        {description}
      </p>
    </div>
  </div>
);

export const Facilitators: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gold/5 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-12">
          <FacilitatorCard 
            name="Jessica"
            role="Tanatóloga & Facilitadora"
            description="Tanatóloga, facilitadora de Access Consciousness, experta en Semiología de la Vida Cotidiana. Una apasionada exploradora de la consciencia a través de la meditación y las técnicas de Joe Dispenza, guiando a otros a transformar el duelo en una herramienta de vida."
            image="https://picsum.photos/400/500?random=1"
          />
          <FacilitatorCard 
            name="Amaury"
            role="Terapeuta Transpersonal & Psicólogo"
            description="Terapeuta Transpersonal Integral (EDT), Psicólogo y Paqo iniciado en la cultura Q'ero. Con más de 13 años como instructor de meditación, experto en Logoterapia, Constelaciones Familiares y Sanación Energética, fusionando la psicología moderna con la sabiduría ancestral."
            image="https://picsum.photos/400/500?random=2"
          />
        </div>
      </div>
    </section>
  );
};