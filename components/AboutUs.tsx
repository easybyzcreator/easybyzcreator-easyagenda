
import React from 'react';
import { TrendingUp } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <section id="sobre-nos" className="py-24 bg-white text-[#0A1E29] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Image Side (Left) */}
          <div className="lg:w-1/2 relative">
            <div className="relative max-w-lg mx-auto lg:mx-0">
              {/* Main Founder Image */}
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-100">
                <img 
                  src="https://i.ibb.co/n8QvpdYM/1767980597255.png" 
                  alt="Founder" 
                  className="w-full h-auto object-cover block"
                />
              </div>

              {/* Floating Quote Card */}
              <div className="absolute -bottom-10 right-[-5%] md:right-0 bg-[#0A1E29] p-6 md:p-8 rounded-3xl shadow-2xl max-w-[280px] md:max-w-[320px] border border-white/10">
                <div className="text-[#00E6A8] mb-4">
                  <TrendingUp size={32} />
                </div>
                <p className="text-white text-lg italic leading-relaxed font-medium">
                  "Organização não é luxo. É estratégia para quem quer faturar mais."
                </p>
              </div>
            </div>
          </div>

          {/* Text Side (Right) */}
          <div className="lg:w-1/2 mt-12 lg:mt-0">
            <span className="text-[#00CFFF] font-bold tracking-widest text-sm mb-4 block uppercase">
              SOBRE NÓS
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              A solução que nasceu da <span className="text-[#00E6A8]">experiência real</span> de quem empreende
            </h2>
            
            <div className="space-y-8 text-lg md:text-xl text-[#0A1E29]/70 leading-relaxed font-medium">
              <p>
                A <span className="font-extrabold text-[#0A1E29]">EASY BYZ CREATOR</span> surgiu porque eu vivi exatamente a dor que você enfrenta hoje...
              </p>
              <p>
                Ao organizar minha rotina com aplicativos simples, consegui economizar tempo, reduzir custos e abrir espaço para captar mais clientes.
              </p>
              <p>
                Criamos apps simples, acessíveis e totalmente em português, pensados exclusivamente para o brasileiro que trabalha por conta nos EUA.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-12 flex justify-end">
              <img 
                src="https://i.ibb.co/S4jqG9ZG/patitour-56.png" 
                alt="Assinatura" 
                className="h-16 md:h-20 object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
