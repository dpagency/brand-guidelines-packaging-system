import React from 'react';

export function LogoSystem() {
  return (
    <div className="space-y-12">
      <div className="pb-4 border-b border-obsidian/10">
        <h3 className="font-serif text-2xl">O Logotipo</h3>
        <p className="text-sm text-obsidian/50 mt-1">Variações projetadas para multi-plataformas estruturadas em SVG Vetorial (Canvas/AI ready).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Principal */}
        <div className="bg-white p-12 rounded-2xl flex flex-col items-center justify-center min-h-[300px] border border-obsidian/5 relative group">
          <span className="absolute top-4 left-4 text-[10px] tracking-widest text-obsidian/30 uppercase font-semibold">Priincipal (Vertical)</span>
          <div className="flex flex-col items-center gap-6 text-obsidian">
            <svg width="64" height="64" viewBox="0 0 100 100" fill="none" className="transition-transform group-hover:scale-105 duration-500">
               <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
               <circle cx="50" cy="50" r="16" fill="currentColor" opacity="0.15" />
            </svg>
            <div className="text-center">
              <div className="font-serif text-5xl tracking-tighter font-medium">VÉRSA</div>
              <div className="text-[10px] tracking-[0.4em] mt-2 font-medium">BOTANICALS</div>
            </div>
          </div>
        </div>

        {/* Horizontal */}
        <div className="bg-obsidian text-sand p-12 rounded-2xl flex flex-col items-center justify-center min-h-[300px] relative group">
          <span className="absolute top-4 left-4 text-[10px] tracking-widest text-sand/40 uppercase font-semibold">Secundária (Horizontal)</span>
          <div className="flex items-center gap-6">
            <svg width="48" height="48" viewBox="0 0 100 100" fill="none" className="transition-transform group-hover:scale-105 duration-500">
               <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
               <circle cx="50" cy="50" r="14" fill="currentColor" opacity="0.2" />
            </svg>
            <div>
              <div className="font-serif text-4xl tracking-tighter">VÉRSA</div>
              <div className="text-[9px] tracking-[0.4em] font-medium opacity-80">BOTANICALS</div>
            </div>
          </div>
        </div>

        {/* Icon / Reduced */}
        <div className="bg-clay text-sand p-12 rounded-2xl flex flex-col items-center justify-center min-h-[300px] relative group">
          <span className="absolute top-4 left-4 text-[10px] tracking-widest text-sand/40 uppercase font-semibold">Reduzida (Ícone/Avatar)</span>
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" className="transition-transform group-hover:scale-110 duration-500">
             <path d="M15 15 L50 85 L85 15" stroke="currentColor" strokeWidth="8" strokeLinejoin="miter" />
             <circle cx="50" cy="50" r="24" fill="currentColor" opacity="0.2" />
          </svg>
        </div>

        {/* Monocromatica */}
        <div className="bg-flora text-white p-12 rounded-2xl flex flex-col items-center justify-center min-h-[300px] relative group overflow-hidden">
          <span className="absolute top-4 left-4 text-[10px] tracking-widest text-white/50 uppercase font-semibold">Monocromática (Carimbos/Hot Stamping)</span>
          {/* subtle pattern bg */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 2px, transparent 0)', backgroundSize: '16px 16px' }}></div>
          
          <div className="flex flex-col items-center gap-4 relative z-10">
            <svg width="56" height="56" viewBox="0 0 100 100" fill="currentColor">
               <path d="M20 20 L50 80 L80 20 Z" fill="currentColor" />
               <circle cx="50" cy="35" r="12" fill="var(--color-flora)" />
            </svg>
            <div className="font-serif text-4xl tracking-tighter font-semibold">VÉRSA</div>
          </div>
        </div>
      </div>
    </div>
  );
}
