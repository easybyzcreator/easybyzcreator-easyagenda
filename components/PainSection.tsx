
import React from 'react';

const PainSection: React.FC = () => {
  return (
    <section className="py-20 bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#0A1E29] p-10 md:p-16 rounded-[2.5rem] border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center gap-10 md:gap-20">
            
            {/* Content Side */}
            <div className="flex-1 relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-brand-gradient">
                O Easy Agenda é para quem quer simplicidade.
              </h2>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-medium">
                O Easy Agenda é um aplicativo simples de agendamento que ajuda você a organizar seus horários, serviços e clientes em um só lugar — sem excesso de funções e sem complicação.
              </p>
            </div>

            {/* Icon Container Side - "Fosco" style box */}
            <div className="shrink-0 relative z-10">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-[2rem] bg-white/[0.04] border border-white/5 flex items-center justify-center backdrop-blur-md relative group">
                {/* Subtle glow behind the icon */}
                <div className="absolute inset-0 bg-brand-gradient opacity-5 rounded-[2rem] group-hover:opacity-10 transition-opacity"></div>
                
                <img 
                  src="https://i.ibb.co/DgtZ9t2r/patitour-84.png" 
                  alt="Easy Agenda Icon" 
                  className="w-24 h-24 md:w-32 md:h-32 object-contain relative z-20 drop-shadow-[0_0_15px_rgba(0,230,168,0.3)]"
                />
              </div>
            </div>

            {/* Subtle background decoration to avoid empty spaces */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#00E6A8] opacity-5 blur-[100px] pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainSection;
