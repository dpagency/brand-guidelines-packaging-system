import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function StickerDesigns() {
  const [showCutlines, setShowCutlines] = useState(false);

  // Helper for magenta cut path
  const cutlineClass = showCutlines ? "ring-2 ring-[#FF00FF] ring-offset-4 ring-offset-stone-100 border-[#FF00FF]" : "border-transparent";

  return (
    <div className="space-y-16 pb-20">
      <header className="max-w-4xl border-b border-obsidian/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-clay text-sm font-semibold tracking-widest uppercase mb-4 block">Capítulo 03</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-obsidian mb-4 tracking-tight">Adesivos & Cartelas</h2>
          <p className="text-obsidian/60 leading-relaxed font-light max-w-2xl text-lg">
            Peças versáteis para unboxing, promoções e fechamento de pacotes. Desenhadas com sangria para evitar margens brancas indesejadas no corte especial (Plotter/Faca).
          </p>
        </div>
        <button 
          onClick={() => setShowCutlines(!showCutlines)}
          className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all border ${
            showCutlines 
              ? 'bg-[#FF00FF]/10 text-obsidian border-[#FF00FF]' 
              : 'bg-white text-obsidian border-obsidian/10 hover:border-obsidian hover:bg-obsidian/5'
          }`}
        >
          <Layers size={16} color={showCutlines ? "#FF00FF" : "currentColor"} />
          {showCutlines ? 'Ocultar Faca de Corte' : 'Ver Faca de Corte Magenta'}
        </button>
      </header>

      {/* 5 Distinct Stickers grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {/* Adesivo 1 - Redondo Logo */}
        <div className="aspect-square bg-indigo-50/50 rounded-2xl flex items-center justify-center p-8 border border-obsidian/5">
          <div className={`w-32 h-32 bg-obsidian text-sand rounded-full flex items-center justify-center transition-all ${cutlineClass}`}>
            <span className="font-serif text-3xl font-medium tracking-tighter">VÉRSA</span>
          </div>
        </div>

        {/* Adesivo 2 - Oval Texto */}
        <div className="aspect-square bg-indigo-50/50 rounded-2xl flex items-center justify-center p-8 border border-obsidian/5">
          <div className={`w-36 h-28 bg-clay text-white rounded-full flex items-center justify-center text-center p-4 transition-all ${cutlineClass}`}>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold leading-tight">100%<br/>Natural &<br/>Vegano</span>
          </div>
        </div>

        {/* Adesivo 3 - Hexagono */}
        <div className="aspect-square bg-indigo-50/50 rounded-2xl flex items-center justify-center p-8 border border-obsidian/5">
          <div className={`w-32 h-32 bg-sand text-obsidian flex flex-col items-center justify-center transition-all ${cutlineClass}`} style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
             <svg width="24" height="24" viewBox="0 0 100 100" fill="none" className="mb-2">
               <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
             </svg>
             <span className="text-[8px] tracking-[0.2em] font-semibold border-t border-obsidian/20 pt-1">CRUELTY FREE</span>
          </div>
        </div>

        {/* Adesivo 4 - Selo de Qualidade */}
        <div className="aspect-square bg-indigo-50/50 rounded-2xl flex items-center justify-center p-8 border border-obsidian/5">
           <div className={`w-28 h-32 bg-flora text-white flex flex-col items-center justify-center p-2 text-center rounded-[8px] transition-all relative overflow-hidden ${cutlineClass}`}>
              <div className="absolute inset-1 border border-white/30 rounded-[4px]"></div>
              <span className="font-serif text-2xl mb-1 mt-2 font-style-italic">Crafted</span>
              <span className="text-[6px] tracking-widest uppercase mb-2">with Care</span>
           </div>
        </div>

         {/* Adesivo 5 - Arco */}
        <div className="aspect-square bg-indigo-50/50 rounded-2xl flex items-center justify-center p-8 border border-obsidian/5">
           <div className={`w-28 h-36 bg-obsidian text-sand flex flex-col items-center justify-end pb-8 rounded-t-full transition-all ${cutlineClass}`}>
              <span className="font-sans text-[9px] uppercase tracking-widest font-semibold px-4 text-center">Para<br/>Você.</span>
           </div>
        </div>
      </div>

      {/* Cartela de Adesivos (Sticker Sheet) */}
      <div className="mt-16 pt-8 border-t border-obsidian/10">
        <h3 className="font-serif text-3xl mb-8">Cartela Promocional (A5)</h3>
        
        <div className="w-full max-w-2xl mx-auto bg-stone-100 p-8 md:p-12 shadow-sm rounded-lg flex justify-center border border-obsidian/5 relative overflow-hidden">
           {/* Folha A5 Branca / Background */}
           <div className="w-[380px] h-[550px] bg-white relative shadow-xl transform origin-top hover:scale-[1.02] transition-transform duration-500 rounded-sm">
              <div className="absolute inset-4 border max-w-full m-auto" 
                   style={{ borderColor: showCutlines ? '#FF00FF' : 'transparent', borderStyle: 'dashed', borderWidth: '1px' }}>
              </div>
              
              <div className="absolute top-6 left-6 right-6 flex justify-between items-center text-obsidian">
                 <h4 className="font-serif text-2xl font-bold">VÉRSA</h4>
                 <p className="text-[8px] tracking-[0.2em] uppercase font-bold">Sticker Pack Vol.1</p>
              </div>

              {/* Distribuicao da cartela */}
              <div className="absolute top-24 left-8 max-w-[200]">
                 <div className={`w-28 h-28 bg-clay rounded-full mb-8 flex items-center justify-center transition-all ${cutlineClass}`}>
                    <span className="font-serif text-white text-2xl font-medium tracking-tighter">VÉRSA</span>
                 </div>
                 
                 <div className={`w-36 h-12 bg-obsidian rounded-md flex items-center justify-center transition-all shadow-md ${cutlineClass}`}>
                    <span className="font-sans text-sand text-[10px] tracking-widest uppercase font-semibold">Self-care Club</span>
                 </div>
              </div>

              <div className="absolute top-28 right-8">
                <div className={`w-24 h-24 bg-flora rounded-xl rotate-12 flex items-center justify-center transition-all shadow-sm ${cutlineClass}`}>
                    <span className="font-serif text-white italic text-lg">Breathe.</span>
                </div>
              </div>

              <div className="absolute bottom-[100px] left-8 flex gap-4">
                 <div className={`w-20 h-20 bg-sand text-obsidian border border-obsidian/10 rounded-full flex flex-col items-center justify-center transition-all ${cutlineClass}`}>
                    <span className="font-bold text-[18px]">%</span>
                    <span className="text-[6px] tracking-widest uppercase">off</span>
                 </div>
                 <div className={`w-32 h-32 bg-clay rounded-t-full rotate-[-10deg] flex items-end justify-center pb-4 transition-all ${cutlineClass}`}>
                     <svg width="24" height="24" viewBox="0 0 100 100" fill="none" className="text-white">
                        <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
                     </svg>
                 </div>
              </div>
              
              <div className="absolute bottom-6 left-6 right-6 text-[8px] text-center text-obsidian/40 uppercase tracking-widest font-mono">
                 www.versabotanicals.com | @versabotanicals
              </div>

           </div>
        </div>
      </div>
    </div>
  );
}
