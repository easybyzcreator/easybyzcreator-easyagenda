
import React from 'react';

const audiences = [
  "Profissionais que trabalham por conta nos EUA",
  "Quem atende com hora marcada",
  "Quem quer parar de depender do WhatsApp e da memória",
  "Quem busca organização sem sistemas complicados"
];

const TargetAudience: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-brand-gradient p-1 rounded-[2.5rem]">
          <div className="bg-[#0A1E29] rounded-[2.3rem] p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-black mb-12">Para quem é o Easy Agenda</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {audiences.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <div className="w-2 h-2 bg-[#00E6A8] rounded-full shrink-0"></div>
                  <p className="text-lg font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
