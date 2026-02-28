
import React from 'react';

const steps = [
  {
    number: "01",
    text: "Você configura seus dias, horários e serviços"
  },
  {
    number: "02",
    text: "Gera seu link de agendamento"
  },
  {
    number: "03",
    text: "Envia o link para seus clientes"
  },
  {
    number: "04",
    text: "O cliente escolhe o serviço, o dia e o horário"
  },
  {
    number: "05",
    text: "Você recebe o agendamento organizado e confirmado"
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Como funciona na prática</h2>
          <div className="h-1.5 w-24 bg-brand-gradient mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-[#00E6A8]/30 transition-all h-full">
                <div className="text-4xl font-black text-brand-gradient opacity-40 mb-4 group-hover:opacity-100 transition-opacity">
                  {step.number}
                </div>
                <p className="text-white font-medium text-lg leading-snug">
                  {step.text}
                </p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-white/10 z-0"></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-2xl font-bold text-brand-gradient italic">Simples assim.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
