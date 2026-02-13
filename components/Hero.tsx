
import React from 'react';
import { HERO_VIDEO_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-yellow-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-yellow-500/5 blur-[100px] rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block mb-6 px-4 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-yellow-500 text-xs font-black tracking-widest uppercase">
              Mecânica de Alta Performance
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 uppercase tracking-tighter italic leading-[0.9]">
              CUIDADO DE <br /> <span className="text-yellow-500">MESTRE</span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
              Na Gru Garage, não apenas consertamos carros, elevamos a performance. Especialistas em motores e suspensão com precisão absoluta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#contato" 
                className="px-10 py-5 bg-yellow-500 hover:bg-yellow-600 text-black rounded-xl font-black text-xl transition-all transform hover:scale-105 uppercase italic shadow-2xl shadow-yellow-500/20"
              >
                Agendar Reparo
              </a>
              <a 
                href="#servicos" 
                className="px-10 py-5 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 rounded-xl font-black text-xl transition-all uppercase italic"
              >
                Ver Serviços
              </a>
            </div>
          </div>

          <div className="flex-1 relative group max-w-lg lg:max-w-none">
            <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full scale-75 group-hover:scale-90 transition-transform duration-700"></div>
            <div className="relative border-4 border-yellow-500/30 rounded-[40px] overflow-hidden shadow-2xl bg-zinc-900 aspect-square flex items-center justify-center">
              <video 
                src={HERO_VIDEO_URL} 
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover transform transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-zinc-900 border-2 border-yellow-500 p-5 rounded-2xl shadow-2xl rotate-3 hidden sm:block z-20">
              <div className="text-yellow-500 font-display font-bold text-3xl italic tracking-tighter leading-none">100%</div>
              <div className="text-white text-[10px] font-black uppercase tracking-widest">Comprometimento</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-yellow-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
