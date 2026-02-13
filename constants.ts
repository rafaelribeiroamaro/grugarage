
import React from 'react';

export const LOGO_URL = "https://i.imgur.com/yNYK8H5.png";
export const HERO_VIDEO_URL = "https://i.imgur.com/fSOeTBu.mp4";

// Fix: Import React to provide the 'React' namespace for SyntheticEvent
// Função utilitária para lidar com erro de carregamento de imagem
export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  e.currentTarget.style.display = 'none';
  if (e.currentTarget.parentElement) {
    // Garante que o container mostre um fallback visual caso o link falhe
    e.currentTarget.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-yellow-500');
    
    // Verifica se já existe um fallback para não duplicar
    if (!e.currentTarget.parentElement.querySelector('.fallback-icon')) {
      const span = document.createElement('span');
      span.className = 'fallback-icon text-black font-display font-black text-2xl italic';
      span.innerText = 'G';
      e.currentTarget.parentElement.appendChild(span);
    }
  }
};