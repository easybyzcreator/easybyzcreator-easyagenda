
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-10 border-t border-white/5 bg-[#0A1E29]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-8">
          
          {/* Left Side: Logo and Copyright */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <img 
              src="https://i.ibb.co/84fBL30r/patitour-43.png" 
              alt="Easy Byz Creator Logo" 
              className="h-8 w-auto object-contain"
            />
            <div className="text-white/40 text-sm md:text-base font-medium">
              &copy; 2026 Easy Byz Creator. Todos os direitos reservados.
            </div>
          </div>

          {/* Right Side: Support and Contact */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <span className="text-white/60 text-sm font-medium tracking-wide">
              Suporte & Consultoria
            </span>
            <a 
              href="mailto:contato@easybyzcreator.com" 
              className="text-[#00CFFF] text-lg md:text-xl font-bold hover:opacity-80 transition-opacity"
            >
              contato@easybyzcreator.com
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
