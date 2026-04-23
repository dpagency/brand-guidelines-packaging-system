import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Layers } from 'lucide-react';

const labels = [
  {
    id: 1,
    name: 'Sérum Revitalizante',
    line: 'FACIAL',
    volume: '30ml | 1.0 fl oz',
    colorBox: 'bg-clay',
    textColor: 'text-sand',
    accentColor: 'text-sand/70',
    hotStampLines: true,
  },
  {
    id: 2,
    name: 'Óleo Corporal Relaxante',
    line: 'CORPO',
    volume: '150ml | 5.0 fl oz',
    colorBox: 'bg-flora',
    textColor: 'text-white',
    accentColor: 'text-sand/80',
    hotStampLines: false,
  },
  {
    id: 3,
    name: 'Bruma Hidratante',
    line: 'FACIAL',
    volume: '100ml | 3.4 fl oz',
    colorBox: 'bg-sand',
    textColor: 'text-obsidian',
    accentColor: 'text-clay',
    hotStampLines: true,
  },
  {
    id: 4,
    name: 'Máscara Purificante',
    line: 'DETOX',
    volume: '50g | 1.7 oz',
    colorBox: 'bg-obsidian',
    textColor: 'text-sand',
    accentColor: 'text-flora',
    hotStampLines: false,
  },
  {
    id: 5,
    name: 'Esfoliante Botânico',
    line: 'CORPO',
    volume: '200g | 7.0 oz',
    colorBox: 'bg-white',
    textColor: 'text-obsidian',
    accentColor: 'text-obsidian/50',
    hotStampLines: true,
  }
];

export function LabelDesigns() {
  const [showTechLines, setShowTechLines] = useState(false);

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 max-w-4xl border-b border-obsidian/10 pb-6">
        <div>
           <span className="text-clay text-sm font-semibold tracking-widest uppercase mb-4 block">Capítulo 02</span>
           <h2 className="font-serif text-4xl lg:text-5xl text-obsidian mb-4 tracking-tight">Sistema de Rótulos</h2>
           <p className="text-obsidian/60 leading-relaxed font-light max-w-2xl text-lg">
             Layouts modulares desenhados para fácil alteração de texto e cores no Canva, mantendo alinhamento automático. Base com 5 variações para família de produtos.
           </p>
        </div>
        <button 
          onClick={() => setShowTechLines(!showTechLines)}
          className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all border ${
            showTechLines 
              ? 'bg-clay text-white border-clay ring-4 ring-clay/20' 
              : 'bg-white text-obsidian border-obsidian/10 hover:border-obsidian hover:bg-obsidian/5'
          }`}
        >
          <Layers size={16} />
          {showTechLines ? 'Ocultar Máscaras' : 'Ver Linhas de Corte & Verniz'}
        </button>
      </header>

      {/* Tech Legend */}
      <AnimatePresence>
        {showTechLines && (
          <motion.div 
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             exit={{ opacity: 0, height: 0 }}
             className="flex flex-wrap gap-4 text-xs font-mono uppercase bg-white p-4 rounded-xl border border-obsidian/10"
          >
            <div className="flex items-center gap-2"><div className="w-3 h-3 border-2 border-red-500 border-dashed rounded-sm"></div> Sangria (3mm)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Faca de Corte</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 border border-green-500 border-dotted rounded-sm"></div> Margem Segurança</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-400 opacity-60 rounded-sm"></div> Hot Stamping (Dourado)</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {labels.map((label) => (
          <div key={label.id} className="relative flex flex-col items-center">
             
             {/* The Label Physical Mockup Area */}
             <div className="w-full aspect-[4/5] bg-obsidian/5 rounded-2xl flex items-center justify-center p-8 relative overflow-hidden shadow-inner">
                {/* Tech Base Layout Container mimicking physical print setup */}
                <div 
                  className={`relative w-full h-full shadow-lg ${label.colorBox}`}
                  style={{
                    /* Physical boundaries styling logic */
                    outline: showTechLines ? '1px dashed red' : 'none',
                    outlineOffset: '6px', // Fake bleed
                  }}
                >
                  
                  {/* Tech layers overlay */}
                  {showTechLines && (
                    <div className="absolute inset-0 pointer-events-none z-50">
                      {/* Sangria */}
                      <div className="absolute inset-[-6px] border border-red-500 border-dashed bg-red-500/5"></div>
                      {/* Faca de Corte */}
                      <div className="absolute inset-0 border border-blue-500"></div>
                      {/* Margem de Securanca */}
                      <div className="absolute inset-3 border border-green-500 border-dotted"></div>
                    </div>
                  )}

                  {/* Label Inner Content */}
                  <div className={`p-5 w-full h-full flex flex-col justify-between ${label.textColor} relative z-10 font-sans`}>
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <svg width="24" height="24" viewBox="0 0 100 100" fill="currentColor">
                        <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="8" strokeLinejoin="miter" fill="none"/>
                      </svg>
                      <div className={`${label.accentColor} text-[8px] font-bold tracking-widest`}>TESTADO DERMATOLOGICAMENTE</div>
                    </div>

                    {/* Hot Stamping Elements */}
                    <div className="text-center absolute w-full top-1/4 left-0 right-0">
                       <span className={`text-[9px] uppercase tracking-[0.3em] font-semibold mb-2 block ${label.accentColor}`}>
                         LINHA {label.line}
                       </span>
                       <h3 className={`font-serif text-2xl font-semibold px-4 pt-1 pb-1 leading-tight inline-block ${
                         showTechLines && label.hotStampLines ? 'bg-yellow-400/40 outline outline-yellow-400' : ''
                       }`}>
                         {label.name}
                       </h3>
                    </div>

                    {/* Bottom layout - flex row for barcodes and vol */}
                    <div className="mt-auto flex justify-between items-end border-t border-current/20 pt-3">
                      <div className="max-w-[120px]">
                        <p className="text-[6px] opacity-80 leading-[1.4] mb-2 font-medium">Aplicar suavemente massageando até total absorção. Evite contato com os olhos.</p>
                        <div className={`font-mono text-[8px] tracking-wide font-bold`}>{label.volume}</div>
                      </div>

                      {/* Barcode Placeholder */}
                      <div className="w-12 h-6 flex flex-col gap-0.5 opacity-60">
                         {Array.from({length: 12}).map((_, i) => (
                           <div key={i} className="h-full bg-current" style={{ width: i % 2 === 0 ? '1px' : '2px', marginLeft: i % 3 === 0 ? '2px' : '1px' }}></div>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>
             </div>
             <p className="mt-4 text-sm font-semibold tracking-wide text-obsidian uppercase">0{label.id}. Rótulo Principal {label.line}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
