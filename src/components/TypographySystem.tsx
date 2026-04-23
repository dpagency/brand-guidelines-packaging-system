import React from 'react';

export function TypographySystem() {
  return (
    <div className="space-y-12">
      <div className="pb-4 border-b border-obsidian/10">
        <h3 className="font-serif text-2xl">Sistema Tipográfico</h3>
        <p className="text-sm text-obsidian/50 mt-1">Fontes otimizadas para leitura física embalagem (min 6pt) e disponibilidade nativa no Canva.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Playfair */}
        <div className="bg-white p-10 rounded-2xl border border-obsidian/5">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-clay mb-2">Display & Títulos</h4>
              <div className="font-serif text-3xl">Playfair Display</div>
            </div>
            <div className="text-4xl font-serif">Aa</div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="text-sm text-obsidian/40 mb-1">Regular (400)</div>
              <div className="font-serif text-2xl truncate">O essencial da natureza para sua pele.</div>
            </div>
            <div>
              <div className="text-sm text-obsidian/40 mb-1">Italic (400)</div>
              <div className="font-serif italic text-2xl truncate">O essencial da natureza para sua pele.</div>
            </div>
            <div>
              <div className="text-sm text-obsidian/40 mb-1">SemiBold (600)</div>
              <div className="font-serif font-semibold text-2xl truncate">Sérum Facial Renovador VÉRSA.</div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-obsidian/5 text-xs text-obsidian/50 leading-relaxed">
            Usada em logotipos, nomes curtos de produtos na embalagem e títulos de posts. Transmite elegância, tradição e acabamento premium.
          </div>
        </div>

        {/* Montserrat */}
        <div className="bg-white p-10 rounded-2xl border border-obsidian/5">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-flora mb-2">Informação & Corpo</h4>
              <div className="font-sans font-medium text-3xl">Montserrat</div>
            </div>
            <div className="text-4xl font-sans font-medium hover:text-flora transition-colors">Aa</div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="text-sm text-obsidian/40 mb-1">Light (300)</div>
              <div className="font-sans font-light text-xl truncate">Fórmulas botânicas, resultados reais.</div>
            </div>
            <div>
              <div className="text-sm text-obsidian/40 mb-1">Regular (400)</div>
              <div className="font-sans text-xl truncate">Uso Diário: Aplique 3 gotas sobre a pele.</div>
            </div>
            <div>
              <div className="text-sm text-obsidian/40 mb-1">SemiBold (600) Uppercase</div>
              <div className="font-sans font-semibold uppercase tracking-wider text-sm">Ingredientes Ativos • 100% Vegano</div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-obsidian/5 text-xs text-obsidian/50 leading-relaxed">
            Fonte extremamente legível em corpos pequenos (rótulos). Usada para ingredientes, volumes (ml), informações institucionais e chamadas secundárias.
          </div>
        </div>
      </div>
    </div>
  );
}
