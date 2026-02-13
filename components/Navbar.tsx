
import React from 'react';
import { LOGO_URL, handleImageError } from '../constants';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-zinc-950/95 backdrop-blur-md py-3 border-b border-zinc-800' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-500 rounded-lg overflow-hidden border-2 border-yellow-400 shadow-lg shadow-yellow-500/20 flex items-center justify-center">
             <img 
               src={LOGO_URL} 
               alt="Gru Garage Logo" 
               className="w-full h-full object-cover scale-110" 
               onError={handleImageError}
             />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-2xl font-display font-bold tracking-tighter text-yellow-500 uppercase italic leading-none">
              Gru
            </span>
            <span className="text-lg font-display font-bold tracking-tighter text-white uppercase italic leading-none">
              Garage
            </span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#inicio" className="text-sm font-bold hover:text-yellow-500 transition-colors uppercase italic">Início</a>
          <a href="#servicos" className="text-sm font-bold hover:text-yellow-500 transition-colors uppercase italic">Serviços</a>
          <a href="#contato" className="px-6 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-black rounded font-black text-sm transition-all uppercase italic shadow-lg shadow-yellow-500/10">
            Agendar Agora
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
