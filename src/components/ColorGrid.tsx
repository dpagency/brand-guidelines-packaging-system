import React from 'react';

const colors = [
  { name: 'Obsidian', hex: '#1A1C19', cmyk: '70, 60, 60, 90', usage: 'Textos, Logotipo, Fundo Secundário', bgClass: 'bg-obsidian', textClass: 'text-sand' },
  { name: 'Sand', hex: '#F4F1ED', cmyk: '3, 5, 8, 0', usage: 'Fundo Principal, Papel Cuchê, Negative Space', bgClass: 'bg-sand', textClass: 'text-obsidian border border-obsidian/10' },
  { name: 'Clay', hex: '#C17767', cmyk: '15, 55, 50, 5', usage: 'Acentos Primários, Calls to Action, Detalhes', bgClass: 'bg-clay', textClass: 'text-white' },
  { name: 'Flora', hex: '#7A8B76', cmyk: '50, 25, 50, 10', usage: 'Sub-marcas wellness, Badges, Fundos Naturais', bgClass: 'bg-flora', textClass: 'text-white' },
  { name: 'Foil Gold', hex: '#D4AF37', cmyk: '20, 25, 75, 0', usage: 'Acabamento Gráfico (Hot Stamping), Detalhes premium', bgClass: 'bg-gold', textClass: 'text-obsidian', notes: 'Efeito metálico na gráfica' },
];

export function ColorGrid() {
  return (
    <div className="space-y-12">
      <div className="pb-4 border-b border-obsidian/10 flex justify-between items-end">
        <div>
          <h3 className="font-serif text-2xl">Paleta Cromática</h3>
          <p className="text-sm text-obsidian/50 mt-1">Cores sólidas com forte contraste para garantir conversão no e-commerce e precisão no CMYK impresso.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {colors.map((color) => (
          <div key={color.name} className="flex flex-col group cursor-pointer">
            <div className={`h-40 rounded-xl mb-4 w-full shadow-sm transition-transform duration-300 group-hover:-translate-y-1 ${color.bgClass} flex items-end justify-start p-4 ${color.textClass}`}>
              {color.notes && <span className="text-[9px] uppercase tracking-wider font-semibold opacity-80">{color.notes}</span>}
            </div>
            <div>
              <h4 className="font-bold text-sm text-obsidian">{color.name}</h4>
              <p className="text-xs text-obsidian/50 mt-1 mb-2 font-medium">{color.usage}</p>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[11px] bg-white px-2 py-1.5 rounded-md border border-obsidian/5 font-mono text-obsidian/70">
                  <span>HEX</span>
                  <span className="font-medium text-obsidian">{color.hex}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] bg-white px-2 py-1.5 rounded-md border border-obsidian/5 font-mono text-obsidian/70">
                  <span>CMYK</span>
                  <span className="font-medium text-obsidian">{color.cmyk}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
