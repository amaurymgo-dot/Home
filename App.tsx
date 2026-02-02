import React from 'react';
import { Header } from './components/Header';
import { Facilitators } from './components/Facilitators';
import { Button } from './components/ui/Button';
import { OrganicCircle, ThoughtSpiral, ZenLines } from './components/BackgroundShapes';
import { ArrowRight, Heart } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream text-dark selection:bg-gold/30 selection:text-dark overflow-x-hidden">
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-40 pb-32 px-6 flex flex-col items-center justify-center min-h-[90vh]">
          <OrganicCircle className="w-[600px] h-[600px] -top-20 -left-20 rotate-12" />
          <ThoughtSpiral className="w-[400px] h-[200px] top-1/4 right-0 opacity-20" />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-dark tracking-tight leading-tight">
              Cuestionándote
            </h1>
            
            <div className="relative inline-block mb-10">
              <ThoughtSpiral className="w-full h-32 absolute -top-8 left-0 scale-110 opacity-15" />
              <p className="font-display font-semibold text-xl md:text-3xl text-gray-800 leading-snug max-w-3xl mx-auto">
                "No te damos la respuesta de nada, te enseñamos a cuestionarte para que tú tengas tus propias respuestas."
              </p>
            </div>

            <p className="font-sans font-light text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
              Facilitamos herramientas, espacios y acompañamiento para el despertar de la consciencia, permitiéndote habitar tu propia verdad.
            </p>

            <Button variant="primary" className="mx-auto transform hover:scale-105">
              Comienza aquí <ArrowRight size={16} />
            </Button>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-dark to-transparent"></div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION */}
        <section className="py-32 px-6 relative bg-white/30">
          <ZenLines className="w-full h-full absolute inset-0 opacity-5" />
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Nuestra Filosofía</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-dark">El arte de habitar la pregunta</h2>
            <div className="w-24 h-px bg-gold mx-auto mb-10"></div>
            <p className="font-sans font-light text-xl text-gray-600 leading-loose">
              En un mundo saturado de respuestas rápidas y soluciones externas, nosotros proponemos una pausa. Creemos profundamente que la sabiduría no se adquiere, se recuerda. No buscamos llenarte de información, sino vaciarte de certezas limitantes para que puedas escuchar la voz de tu propia intuición.
            </p>
          </div>
        </section>

        {/* FACILITATORS SECTION */}
        <Facilitators />

        {/* CLOSING SECTION */}
        <section className="py-32 px-6 relative bg-white">
          <OrganicCircle className="w-[500px] h-[500px] bottom-0 right-0 translate-y-1/2 translate-x-1/4 opacity-10" />
          
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl font-bold mb-6">¿Listo para comenzar tu proceso?</h2>
            <p className="font-sans font-light text-lg text-gray-500 max-w-2xl mx-auto mb-12">
              Una visión compartida donde la ciencia y el espíritu se encuentran. Jessica y Amaury unen la sabiduría ancestral y la psicología moderna para acompañarte en tu viaje interior.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-16 px-6 border-t border-gray-200 bg-cream relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-10">
          <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto">
             <Button variant="secondary" className="w-full md:w-auto justify-center">
                Únete a nuestra Comunidad
             </Button>
             <Button variant="primary" className="w-full md:w-auto justify-center">
                Agenda una Terapia
             </Button>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm mt-8">
            <span>Hecho con</span>
            <Heart size={14} className="fill-gold text-gold" />
            <span>para el despertar de la consciencia.</span>
          </div>
          
          <div className="text-xs text-gray-300 tracking-widest uppercase mt-4">
            © {new Date().getFullYear()} Cuestionándote
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;