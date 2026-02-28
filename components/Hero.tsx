
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const whatsappLink = `https://wa.me/18038889018?text=${encodeURIComponent('Oi, Pati! Quero organizar minha agenda com o Easy Agenda e entender como funciona para começar a usar.')}`;

  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Até quando você vai organizar seus clientes pelo <span className="text-brand-gradient">WhatsApp?</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed max-w-3xl mx-auto">
            Organize seus agendamentos sem complicação. Se você trabalha por conta e ainda organiza seus horários pela memória e pelo Whatsapp, o Easy Agenda foi feito para você.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 rounded-xl font-bold text-lg text-[#0A1E29] bg-brand-gradient hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Quero organizar minha agenda
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative elements to mirror reference style */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00E6A8] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00CFFF] rounded-full blur-[120px]"></div>
      </div>
    </section>
  );
};

export default Hero;
