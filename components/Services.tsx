
import React from 'react';

const services = [
  {
    title: "Reparo de Motores",
    description: "Diagnóstico completo, retífica, troca de componentes internos e ajuste fino de performance.",
    icon: "⚙️"
  },
  {
    title: "Suspensão Ativa",
    description: "Amortecedores, molas, bandejas e buchas. Segurança e conforto para sua dirigibilidade.",
    icon: "🛠️"
  },
  {
    title: "Diagnóstico Computadorizado",
    description: "Scanner de última geração para identificar falhas eletrônicas e otimizar o consumo.",
    icon: "💻"
  },
  {
    title: "Sistemas de Freio",
    description: "Pastilhas, discos e fluidos. Garantimos a potência de parada que seu veículo precisa.",
    icon: "🛑"
  }
];

const Services: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase italic tracking-tighter leading-none">
            Nossos <br /><span className="text-yellow-500">Serviços</span>
          </h2>
        </div>
        <p className="text-zinc-400 max-w-md text-lg border-l-4 border-yellow-500 pl-6">
          Trabalhamos com as melhores ferramentas do mercado para garantir a máxima precisão em cada detalhe.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group p-8 bg-zinc-950 border border-zinc-800 rounded-3xl hover:bg-zinc-900 hover:border-yellow-500/50 transition-all duration-300 transform hover:-translate-y-2 shadow-xl"
          >
            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform filter drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]">{service.icon}</div>
            <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">{service.title}</h3>
            <div className="w-12 h-1 bg-yellow-500 mb-6 group-hover:w-full transition-all duration-500"></div>
            <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-300">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
