import { motion } from 'motion/react';
import React, { useState } from 'react';
import { Palette, Type, Grid, Tag, Layers, Info } from 'lucide-react';
import { LogoSystem } from './components/LogoSystem';
import { ColorGrid } from './components/ColorGrid';
import { TypographySystem } from './components/TypographySystem';
import { LabelDesigns } from './components/LabelDesigns';
import { StickerDesigns } from './components/StickerDesigns';
import { TechSpecs } from './components/TechSpecs';

export default function App() {
  const [activeTab, setActiveTab] = useState<'brand' | 'labels' | 'stickers' | 'tech'>('brand');

  const tabs = [
    { id: 'brand', label: 'Identidade Visual', icon: <Palette size={18} /> },
    { id: 'labels', label: 'Rótulos & Embalagem', icon: <Tag size={18} /> },
    { id: 'stickers', label: 'Adesivos & Promocional', icon: <Grid size={18} /> },
    { id: 'tech', label: 'Exportação / Canva / Print', icon: <Layers size={18} /> },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-sand text-obsidian font-sans selection:bg-clay selection:text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-white border-r border-obsidian/5 flex flex-col z-10 shrink-0 shadow-sm relative">
        <div className="p-10 border-b border-obsidian/5">
          <div className="flex items-end gap-2 mb-3">
             {/* Logo Icon inline */}
             <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 20 L50 80 L80 20" stroke="currentColor" strokeWidth="6" strokeLinejoin="miter" />
                <circle cx="50" cy="50" r="12" fill="currentColor" opacity="0.3" />
             </svg>
             <h1 className="font-serif text-3xl font-semibold tracking-tighter text-obsidian">VÉRSA</h1>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-obsidian/40 font-semibold">Brandbook & Assets</p>
        </div>
        
        <nav className="flex-1 p-6 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all text-[13px] font-semibold tracking-wide
                ${activeTab === tab.id 
                  ? 'bg-obsidian text-sand shadow-lg shadow-obsidian/10' 
                  : 'text-obsidian/50 hover:bg-obsidian/5 hover:text-obsidian'}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>
        
        <div className="p-8 text-[11px] text-obsidian/40 border-t border-obsidian/5 flex items-start gap-3 bg-obsidian/5 m-4 rounded-xl">
          <Info size={16} className="shrink-0 mt-0.5" />
          <span className="leading-snug font-medium">As diretrizes aqui apresentadas visam padronização modular, escalabilidade visual e alto padrão de acabamento.</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative">
        <div className="max-w-6xl mx-auto p-8 lg:p-16 lg:pt-24">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'brand' && (
              <div className="space-y-24 pb-24">
                <header className="max-w-3xl">
                  <span className="text-clay text-sm font-semibold tracking-widest uppercase mb-4 block">Capítulo 01</span>
                  <h2 className="font-serif text-5xl lg:text-6xl text-obsidian mb-8 tracking-tight leading-[1.1]">Evolução, Equilíbrio &amp; Natureza.</h2>
                  <p className="text-lg text-obsidian/60 leading-relaxed font-light">
                    O sistema visual da VÉRSA combina uma estética <i>clean</i> com toques quentes e orgânicos. Projetada para flexibilidade total, permite exportação rápida de canais de mídia social via Canva, enquanto preserva os arquivos <i>premium</i> (Illustrator) para impressão gráfica.
                  </p>
                </header>
                
                <section>
                  <LogoSystem />
                </section>
                
                <section>
                  <ColorGrid />
                </section>

                <section>
                  <TypographySystem />
                </section>
              </div>
            )}

            {activeTab === 'labels' && <LabelDesigns />}
            {activeTab === 'stickers' && <StickerDesigns />}
            {activeTab === 'tech' && <TechSpecs />}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
