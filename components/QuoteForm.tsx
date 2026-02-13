
import React, { useState } from 'react';
import { ServiceRequest, AIDiagnosisResult } from '../types';
import { getAIDiagnosis } from '../services/gemini';
import { LOGO_URL, handleImageError } from '../constants';

const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<ServiceRequest>({
    name: '',
    phone: '',
    vehicleBrand: '',
    vehicleModel: '',
    vehicleYear: '',
    problemDescription: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<AIDiagnosisResult | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await getAIDiagnosis(formData);
    setDiagnosis(result);
    setIsLoading(false);
  };

  const confirmSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
        setIsSubmitted(false);
        setDiagnosis(null);
        setFormData({
            name: '',
            phone: '',
            vehicleBrand: '',
            vehicleModel: '',
            vehicleYear: '',
            problemDescription: '',
        });
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-zinc-900 border border-yellow-500/30 p-12 rounded-3xl text-center shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-yellow-500/20">
          <svg className="w-12 h-12 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-display font-bold text-white uppercase italic mb-2">Enviado com Sucesso!</h3>
        <p className="text-zinc-400">Obrigado {formData.name}, o Mestre Gru já recebeu seu pedido.</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 blur-[100px] rounded-full"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">Seu Nome</label>
            <input
              required name="name" value={formData.name} onChange={handleInputChange}
              type="text" placeholder="João Silva"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all placeholder:text-zinc-700"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">WhatsApp</label>
            <input
              required name="phone" value={formData.phone} onChange={handleInputChange}
              type="tel" placeholder="(11) 99999-9999"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all placeholder:text-zinc-700"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">Marca</label>
            <input
              required name="vehicleBrand" value={formData.vehicleBrand} onChange={handleInputChange}
              type="text" placeholder="Volkswagen"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all placeholder:text-zinc-700"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">Modelo</label>
            <input
              required name="vehicleModel" value={formData.vehicleModel} onChange={handleInputChange}
              type="text" placeholder="Golf GTI"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all placeholder:text-zinc-700"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">Ano</label>
            <input
              required name="vehicleYear" value={formData.vehicleYear} onChange={handleInputChange}
              type="text" placeholder="2022"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all placeholder:text-zinc-700"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">O que está acontecendo?</label>
            <textarea
              required name="problemDescription" value={formData.problemDescription} onChange={handleInputChange}
              rows={4} placeholder="Descreva os barulhos ou falhas..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-yellow-500 transition-all resize-none placeholder:text-zinc-700"
            ></textarea>
          </div>
        </div>

        <button
          disabled={isLoading}
          type="submit"
          className="w-full mt-10 py-5 bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-black rounded-2xl font-black text-xl transition-all shadow-xl shadow-yellow-900/20 uppercase italic flex items-center justify-center gap-3"
        >
          {isLoading ? (
            <div className="w-6 h-6 border-4 border-black/30 border-t-black rounded-full animate-spin"></div>
          ) : (
            'Análise do Mestre Gru'
          )}
        </button>
      </form>

      {diagnosis && (
        <div className="bg-zinc-800 border-2 border-yellow-500/50 p-8 md:p-12 rounded-[40px] animate-in slide-in-from-bottom-8 duration-500 shadow-3xl">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-yellow-500 shadow-xl flex-shrink-0 bg-zinc-900 flex items-center justify-center">
               <img src={LOGO_URL} className="w-full h-full object-cover" alt="Gru Avatar" onError={handleImageError} />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-display font-bold text-white uppercase italic leading-none mb-2">Relatório do Mestre</h3>
              <p className="text-sm text-yellow-500 font-black uppercase tracking-widest">Análise baseada em inteligência artificial</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-700">
              <span className="text-[10px] text-zinc-500 uppercase font-black block mb-2 tracking-widest">Gravidade</span>
              <span className={`text-xl font-black uppercase italic ${diagnosis.severity === 'Alta' ? 'text-red-500' : diagnosis.severity === 'Média' ? 'text-yellow-500' : 'text-emerald-500'}`}>
                {diagnosis.severity}
              </span>
            </div>
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-700">
              <span className="text-[10px] text-zinc-500 uppercase font-black block mb-2 tracking-widest">Complexidade</span>
              <span className="text-xl font-black text-white uppercase italic">{diagnosis.estimatedComplexity}</span>
            </div>
            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-700">
              <span className="text-[10px] text-zinc-500 uppercase font-black block mb-2 tracking-widest">Causas</span>
              <span className="text-sm text-zinc-300 font-bold">{diagnosis.possibleCauses.join(', ')}</span>
            </div>
          </div>

          <div className="bg-yellow-500/5 border-l-8 border-yellow-500 p-8 rounded-r-2xl mb-10">
            <p className="italic text-zinc-100 leading-relaxed text-xl">
              &quot;{diagnosis.advice}&quot;
            </p>
          </div>

          <button
            onClick={confirmSubmit}
            className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-lg transition-all uppercase italic shadow-lg"
          >
            Confirmar e Conversar com a Oficina
          </button>
        </div>
      )}
    </div>
  );
};

export default QuoteForm;
