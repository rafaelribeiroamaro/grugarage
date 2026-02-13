
import React from 'react';
import { LOGO_URL, handleImageError } from '../constants';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-yellow-500 rounded-xl overflow-hidden border-2 border-yellow-400 flex items-center justify-center">
                <img src={LOGO_URL} alt="Gru Garage Logo" className="w-full h-full object-cover scale-110" onError={handleImageError} />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-3xl font-display font-bold tracking-tighter text-yellow-500 uppercase italic leading-none">
                  Gru
                </span>
                <span className="text-xl font-display font-bold tracking-tighter text-white uppercase italic leading-none">
                  Garage
                </span>
              </div>
            </div>
            <p className="text-zinc-500 max-w-sm mb-8 text-lg leading-relaxed">
              Precisão de mestre em cada parafuso. Especialistas dedicados a manter seu motor e suspensão em estado de novo.
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-yellow-500 cursor-pointer transition-all group">
                 <span className="text-xl group-hover:scale-125 transition-transform">📸</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-yellow-500 cursor-pointer transition-all group">
                 <span className="text-xl group-hover:scale-125 transition-transform">💬</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8 italic">Navegação</h4>
            <ul className="space-y-4 text-zinc-500 text-base">
              <li><a href="#inicio" className="hover:text-yellow-500 transition-colors">Página Inicial</a></li>
              <li><a href="#servicos" className="hover:text-yellow-500 transition-colors">Nossos Serviços</a></li>
              <li><a href="#contato" className="hover:text-yellow-500 transition-colors">Agendamento</a></li>
              <li><button onClick={onAdminClick} className="hover:text-yellow-500 transition-colors text-left uppercase text-[10px] font-black tracking-widest mt-4">⚙️ Painel Interno</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8 italic">Atendimento</h4>
            <ul className="space-y-4 text-zinc-500 text-base">
              <li className="flex gap-3">📍 <span>São Paulo, SP - Brasil</span></li>
              <li className="flex gap-3">📞 <span>(11) 97717-5017</span></li>
              <li className="flex gap-3">⏰ <span>08:00 - 18:00</span></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-900 text-center text-zinc-700 text-[10px] uppercase font-black tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Gru Garage. O Motor que você ama nas mãos de quem entende.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
