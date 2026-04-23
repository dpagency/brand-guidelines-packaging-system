import React from 'react';
import { Download, Box, Layout, ArrowRight, ShieldCheck, CheckSquare } from 'lucide-react';

export function TechSpecs() {
  return (
    <div className="space-y-16 pb-24">
      <header className="max-w-4xl border-b border-obsidian/10 pb-6">
        <span className="text-clay text-sm font-semibold tracking-widest uppercase mb-4 block">Capítulo 04</span>
        <h2 className="font-serif text-4xl lg:text-5xl text-obsidian mb-4 tracking-tight">Viabilidade Gráfica & Canva</h2>
        <p className="text-obsidian/60 leading-relaxed font-light max-w-2xl text-lg">
          Este sistema foi arquitetado garantindo que a equipe de marketing tenha total autonomia no Canva, e a produção gráfica receba arquivos impecáveis no Illustrator.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Canva Setup Box */}
        <div className="p-10 bg-white rounded-2xl border border-obsidian/5 flex flex-col relative overflow-hidden group hover:border-[#1F82D3]/40 transition-colors">
           <div className="w-1 absolute inset-y-0 left-0 bg-[#1F82D3] opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl font-bold flex items-center gap-3"><Layout className="text-[#1F82D3]" /> Estrutura no Canva</h3>
              <span className="bg-[#1F82D3]/10 text-[#1F82D3] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">Marketing Hub</span>
           </div>

           <div className="space-y-6">
             <div className="flex items-start gap-3">
                <CheckSquare size={16} className="text-[#1F82D3] mt-1 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-obsidian">Uso de Fontes Nativas</h4>
                   <p className="text-xs text-obsidian/60 mt-1 leading-relaxed">As fontes primárias (Playfair e Montserrat) estão presentes na galeria gratuita do Canva, dispensando upload de OTF/TTF.</p>
                </div>
             </div>
             <div className="flex items-start gap-3">
                <CheckSquare size={16} className="text-[#1F82D3] mt-1 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-obsidian">Blocos Editáveis (Text Boxes)</h4>
                   <p className="text-xs text-obsidian/60 mt-1 leading-relaxed">Volume, Linha e Informações organizadas separadamente para que trocas rápidas de fragrância não afetem o peso tipográfico global.</p>
                </div>
             </div>
             <div className="flex items-start gap-3">
                <CheckSquare size={16} className="text-[#1F82D3] mt-1 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-obsidian">Elementos Gráficos como SVG</h4>
                   <p className="text-xs text-obsidian/60 mt-1 leading-relaxed">Todos ícones, logotipos e shapes devem ser importados para o Canva via formato SVG, garantindo troca de cores via "Paleta de Cores" nativa da ferramenta.</p>
                </div>
             </div>
           </div>
        </div>

        {/* Illustrator Setup Box */}
        <div className="p-10 bg-white rounded-2xl border border-obsidian/5 flex flex-col relative overflow-hidden group hover:border-[#FF7F18]/40 transition-colors">
           <div className="w-1 absolute inset-y-0 left-0 bg-[#FF7F18] opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl font-bold flex items-center gap-3"><Box className="text-[#FF7F18]" /> Finalização (Adobe AI)</h3>
              <span className="bg-[#FF7F18]/10 text-[#FF7F18] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">Gráfica Pro</span>
           </div>

           <div className="space-y-6">
             <div className="flex items-start gap-3">
                <ShieldCheck size={16} className="text-[#FF7F18] mt-1 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-obsidian">Camadas Obrigatorias (Layers)</h4>
                   <p className="text-xs text-obsidian/60 mt-1 leading-relaxed font-mono bg-obsidian/5 p-3 mt-2 rounded">
                     1. Verniz / Hot-Stamping (Masks/Pantone)<br/>
                     2. Faca de Corte & Vincos<br/>
                     3. Textos Convertidos em Curvas<br/>
                     4. Elementos Gráficos (Vetores)<br/>
                     5. Fundo + Sangria (3 a 5mm min)
                   </p>
                </div>
             </div>
             <div className="flex items-start gap-3">
                <ShieldCheck size={16} className="text-[#FF7F18] mt-1 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-obsidian">Fidelidade de Cor CMYK</h4>
                   <p className="text-xs text-obsidian/60 mt-1 leading-relaxed">Evitar o uso de recursos de transparência RGB nas cores base como Dark Charcoal e Terracotta, visando impedir oxidação no maquinário offset. Sempre basear-se nos valores CMYK propostos no Brandbook.</p>
                </div>
             </div>
           </div>
        </div>

      </div>

      <div className="mt-12 bg-obsidian p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between text-sand">
         <div>
           <h3 className="font-serif text-3xl font-bold mb-2">Exportação Automática</h3>
           <p className="text-sand/60 text-sm max-w-xl">
             Para desenvolvedores web, as cores e fontes já foram injetadas via CSS Custom Properties no padrão Tailwind V4. O site atual utiliza esse mesmo setup para garantir paridade 1:1 com o design aprovado.
           </p>
         </div>
         <button className="mt-6 md:mt-0 whitespace-nowrap px-8 py-4 bg-white text-obsidian font-bold text-sm rounded-xl hover:bg-clay hover:text-white transition-all flex items-center gap-2">
           <Download size={18} /> Resumo em PDF (WIP)
         </button>
      </div>

    </div>
  );
}
