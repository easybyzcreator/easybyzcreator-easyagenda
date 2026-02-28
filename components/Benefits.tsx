
import React from 'react';
import { Link, Calendar, DollarSign, Users, Clock, Inbox } from 'lucide-react';

const benefitsData = [
  {
    title: "Link Personalizado",
    description: "Cria um link de agendamento personalizado para seus clientes",
    icon: <Link size={32} />
  },
  {
    title: "Horários Flexíveis",
    description: "Permite definir dias e horários de trabalho de forma simples",
    icon: <Calendar size={32} />
  },
  {
    title: "Gestão Financeira",
    description: "Organiza seus serviços e valores em um único lugar",
    icon: <DollarSign size={32} />
  },
  {
    title: "Histórico de Clientes",
    description: "Mantém o histórico completo de todos os clientes atendidos",
    icon: <Users size={32} />
  },
  {
    title: "Visão Semanal",
    description: "Mostra os agendamentos do dia e dos próximos 7 dias",
    icon: <Clock size={32} />
  },
  {
    title: "Gestão Centralizada",
    description: "Centraliza todos os agendamentos em um só lugar (sem mensagens perdidas no WhatsApp)",
    icon: <Inbox size={32} />
  }
];

const Benefits: React.FC = () => {
  return (
    <section id="solucoes" className="py-24 bg-[#0A1E29]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">
            O que o Easy Agenda faz por você
          </h2>
          <div className="h-1.5 w-24 bg-brand-gradient mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefitsData.map((benefit, idx) => (
            <div 
              key={idx} 
              className="bg-white/[0.03] p-8 rounded-3xl border border-white/5 hover:border-[#00E6A8]/30 transition-all flex flex-col h-full group"
            >
              <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] w-fit text-[#00E6A8] group-hover:bg-brand-gradient group-hover:text-[#0A1E29] transition-all">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                {benefit.title}
              </h3>
              <p className="text-lg text-white/70 leading-relaxed font-medium">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xl text-white/60 font-medium border-t border-white/5 pt-8">
            <span className="text-[#00CFFF]">|</span> Tudo isso em um painel simples, em português.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
