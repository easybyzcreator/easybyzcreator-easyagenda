
import React, { ReactNode } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const FinalCTA: React.FC = () => {
  const whatsappBase = "https://wa.me/18038889018?text=";
  
  const msgMensal = encodeURIComponent('Oi, Pati! Quero contratar o Easy Agenda no plano mensal. Pode me orientar sobre os próximos passos para gerar o contrato e o pagamento?');
  const msgAnual = encodeURIComponent('Oi, Pati! Quero contratar o Easy Agenda no plano anual. Pode me orientar sobre os próximos passos para gerar o contrato e o pagamento?');
  const msgFinal = encodeURIComponent('Oi, Pati! Quero parar de depender do WhatsApp para organizar meus agendamentos e entender como o Easy Agenda pode me ajudar.');

  return (
    <section id="cta" className="py-24 bg-[#0A1E29]">
      <div className="container mx-auto px-6">
        
        {/* Header Text */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            Pare de improvisar seus horários.
          </h2>
          <p className="text-xl md:text-2xl text-white/70 mx-auto font-medium">
            Organize sua agenda de forma simples e profissional with o <span className="text-[#00E6A8] font-bold">Easy Agenda</span>.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          
          {/* Card 1: Monthly (White) */}
          <div className="bg-white rounded-[3rem] p-10 md:p-14 text-[#0A1E29] flex flex-col items-center relative overflow-hidden shadow-2xl">
            <span className="text-sm font-bold tracking-widest opacity-50 uppercase mb-4">
              PLANO ANUAL - PARCELADO
            </span>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-6xl md:text-7xl font-black">US$ 33,90</span>
            </div>
            <span className="text-xs font-bold opacity-70 uppercase mb-12">
              COBRANÇA MENSAL
            </span>

            <div className="space-y-6 w-full mb-12">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00CFFF] shrink-0" size={24} />
                <span className="text-lg font-bold">Acesso total à estrutura do Easy Agenda</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00CFFF] shrink-0" size={24} />
                <span className="text-lg font-bold">Pagamento recorrente via PayPal</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00CFFF] shrink-0" size={24} />
                <span className="text-lg font-bold">+ Taxa de Setup inicial de apenas $59</span>
              </div>
            </div>

            <a 
              href={`${whatsappBase}${msgMensal}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#0A1E29] text-white py-6 rounded-2xl text-xl font-black uppercase tracking-tight hover:opacity-90 transition-opacity mt-auto flex items-center justify-center text-center"
            >
              Escolher plano mensal
            </a>
          </div>

          {/* Card 2: Yearly (Gradient) */}
          <div className="bg-brand-gradient rounded-[3rem] p-10 md:p-14 text-[#0A1E29] flex flex-col items-center relative overflow-hidden shadow-2xl">
            {/* "Melhor Valor" Badge */}
            <div className="absolute top-8 right-8 bg-[#0A1E29]/10 border border-[#0A1E29]/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
              MELHOR VALOR
            </div>

            <span className="text-sm font-bold tracking-widest opacity-50 uppercase mb-4">
              PLANO ANUAL - ECONOMIZE
            </span>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-6xl md:text-7xl font-black">US$ 339</span>
            </div>
            <span className="text-xs font-bold opacity-70 uppercase mb-12">
              PAGAMENTO ÚNICO À VISTA
            </span>

            <div className="space-y-6 w-full mb-12">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#0A1E29]/40 shrink-0" size={24} />
                <span className="text-lg font-bold">+ Taxa de Setup inicial de apenas $59</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#0A1E29]/40 shrink-0" size={24} />
                <span className="text-lg font-bold">Pagamento único via Zelle ou Venmo</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-[#0A1E29]/40 shrink-0" size={24} />
                <span className="text-lg font-bold">Economize 2 meses de mensalidade</span>
              </div>
            </div>

            <a 
              href={`${whatsappBase}${msgAnual}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white text-[#0A1E29] py-6 rounded-2xl text-xl font-black uppercase tracking-tight hover:bg-white/90 transition-colors mt-auto flex items-center justify-center text-center"
            >
              Escolher plano anual
            </a>
          </div>
        </div>

        {/* Footer Note matching the provided image layout */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <div className="text-white/50 italic text-base md:text-lg mb-6 leading-relaxed">
            <p>Sem taxas ocultas. Transparência total em sua jornada profissional. Planos anuais com cobrança recorrente.</p>
          </div>
        </div>

        {/* Final Large Button */}
        <div className="flex justify-center">
          <a 
            href={`${whatsappBase}${msgFinal}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-brand-gradient text-[#0A1E29] px-12 py-6 rounded-full text-xl font-black hover:scale-105 transition-transform shadow-[0_20px_40px_rgba(0,230,168,0.3)] group uppercase text-center"
          >
            Quero parar de depender do WhatsApp
            <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
