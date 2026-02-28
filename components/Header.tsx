
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappLink = `https://wa.me/18038889018?text=${encodeURIComponent('Oi, Pati! Gostaria de falar com você para entender melhor como funciona o Easy Agenda e ver se ele faz sentido para o meu negócio.')}`;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Fecha o menu ao clicar em um link ou no backdrop
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-[100] bg-[#0A1E29] border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between relative z-[101]">
        {/* Logo principal */}
        <div className="text-xl md:text-2xl font-black tracking-tighter text-white">
          EASY <span className="text-brand-gradient">AGENDA</span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#solucoes" className="text-white font-semibold hover:text-[#00E6A8] transition-colors">
              Soluções
            </a>
            <a href="#sobre-nos" className="text-white font-semibold hover:text-[#00E6A8] transition-colors">
              Sobre Nós
            </a>
          </nav>
          
          {/* Botão CTA Desktop */}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block px-6 py-2.5 rounded-full font-bold text-[#0A1E29] bg-brand-gradient hover:opacity-90 transition-all text-sm whitespace-nowrap"
          >
            Falar com uma especialista
          </a>

          {/* Botão Hamburguer Mobile */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-white p-2 hover:text-[#00E6A8] transition-colors"
            aria-label="Menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Backdrop (Fundo escurecido para dar destaque ao menu) */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-[105] md:hidden transition-opacity duration-300"
          onClick={closeMenu}
        />
      )}

      {/* Menu Mobile Dropdown (Seguindo o modelo da imagem) */}
      <div 
        className={`fixed top-0 left-0 w-full bg-[#0A1E29] z-[110] md:hidden transition-all duration-300 ease-in-out border-b border-white/10 shadow-2xl ${
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="p-6">
          {/* Topo do Menu Mobile */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-xl font-black tracking-tighter text-white">
              EASY <span className="text-brand-gradient">AGENDA</span>
            </div>
            <button 
              onClick={closeMenu}
              className="text-[#00E6A8] p-1"
            >
              <X size={32} />
            </button>
          </div>

          {/* Itens do Menu com Divisores */}
          <nav className="flex flex-col mb-8">
            <a 
              href="#solucoes" 
              onClick={closeMenu}
              className="text-xl font-bold text-white py-5 border-b border-white/5"
            >
              Soluções
            </a>
            <a 
              href="#sobre-nos" 
              onClick={closeMenu}
              className="text-xl font-bold text-white py-5 border-b border-white/5"
            >
              Sobre Nós
            </a>
          </nav>

          {/* Botão CTA Mobile em destaque */}
          <div className="pb-4">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center py-5 rounded-2xl font-black text-lg text-[#0A1E29] bg-brand-gradient"
            >
              Falar com Especialista
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
