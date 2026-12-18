import { useState, useMemo } from 'react';
import { Search, MessageSquare, Lock, X, Info, Ban } from 'lucide-react';
import { INITIAL_CATALOG, WHATSAPP_LINK, FATOR_CONVERSAO } from '../data';
import { Product } from '../types';

function RedeemActionButton({
  soldOut,
  hasEnoughPoints,
  paddingClass,
}: {
  soldOut?: boolean;
  hasEnoughPoints: boolean;
  paddingClass: string;
}) {
  if (soldOut) {
    return (
      <button
        disabled
        className={`w-full ${paddingClass} bg-red-500/10 text-red-400 text-xs font-black uppercase tracking-wider rounded-xl flex items-center justify-center space-x-2 cursor-not-allowed border border-red-500/30`}
      >
        <Ban className="w-3.5 h-3.5" />
        <span>Esgotado</span>
      </button>
    );
  }

  if (hasEnoughPoints) {
    return (
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full ${paddingClass} bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl transition duration-300 shadow-lg flex items-center justify-center space-x-2 active:scale-95 hover:shadow-emerald-500/10`}
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span>Resgatar Prêmio</span>
      </a>
    );
  }

  return (
    <button
      disabled
      className={`w-full ${paddingClass} bg-slate-800/80 text-slate-500 text-xs font-black uppercase tracking-wider rounded-xl flex items-center justify-center space-x-2 cursor-not-allowed border border-slate-700/30`}
    >
      <Lock className="w-3.5 h-3.5" />
      <span>Pontos Insuficientes</span>
    </button>
  );
}

interface CatalogSectionProps {
  currentPointsBalance: number;
}

export function CatalogSection({ currentPointsBalance }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return INITIAL_CATALOG.filter(product => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-black text-white tracking-tight">Catálogo de Resgates Premium</h2>
          <p className="text-xs text-slate-400">Transforme suas compras em ativos de tecnologia e lazer de alto valor</p>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400 text-[11px] font-bold">
            <Info className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Os prêmios estão limitados a 2 (duas) unidades por resgate.</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input 
              type="text"
              placeholder="Buscar prêmio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-xs rounded-xl py-2.5 pl-9 pr-4 w-full sm:w-48 text-slate-200 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>

          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 overflow-x-auto whitespace-nowrap">
            {['Todos', 'Tecnologia', 'Escritório & Climatização', 'Lazer', 'Eletrodomésticos', 'Ferramentas & Manutenção'].map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${activeCategory === category ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => {
          const pointsRequired = Math.round(product.price / FATOR_CONVERSAO);
          const hasEnoughPoints = currentPointsBalance >= pointsRequired;
          const isSoldOut = !!product.soldOut;
          
          return (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className={`bg-slate-900/60 hover:bg-slate-900 border ${isSoldOut ? 'border-red-500/20 opacity-85' : product.highlight ? 'border-emerald-500/20' : 'border-slate-800'} hover:border-emerald-500/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-lg cursor-pointer ${!hasEnoughPoints && !isSoldOut ? 'opacity-90' : ''}`}
            >
              <div className="h-44 overflow-hidden relative bg-slate-950">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className={`w-full h-full object-cover group-hover:scale-105 transition duration-500 ${isSoldOut ? 'grayscale opacity-50' : `opacity-80 ${!hasEnoughPoints ? 'grayscale-[30%]' : ''}`}`}
                />
                {isSoldOut ? (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-red-600/90 text-white text-[10px] font-black tracking-wider uppercase border border-red-400/50 rounded shadow-lg">
                    Esgotado
                  </span>
                ) : product.highlight && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/40 rounded">
                    Destaque B2B
                  </span>
                )}
                <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-slate-950/80 text-slate-300 text-[10px] rounded border border-slate-800">
                  {product.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-bold text-sm text-slate-100 group-hover:text-emerald-400 transition line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider mb-0.5">Valor em Pontos</span>
                    <div className="flex items-baseline space-x-1">
                      <span className={`text-2xl font-black ${isSoldOut ? 'text-slate-500 line-through' : hasEnoughPoints ? 'text-amber-400' : 'text-slate-500'}`}>{pointsRequired.toLocaleString('pt-BR')}</span>
                      <span className="text-xs text-slate-400 font-bold">pontos</span>
                    </div>
                    <span className="text-[10px] text-amber-400/80 font-semibold block mt-1">
                      • Limitado a 2 unidades por resgate
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1" onClick={(e) => e.stopPropagation()}>
                <RedeemActionButton
                  soldOut={isSoldOut}
                  hasEnoughPoints={hasEnoughPoints}
                  paddingClass="py-2.5"
                />
              </div>
            </div>
          );
        })}
      </div>

      {selectedProduct && (() => {
        const pointsRequired = Math.round(selectedProduct.price / FATOR_CONVERSAO);
        const hasEnoughPoints = currentPointsBalance >= pointsRequired;
        const isSoldOut = !!selectedProduct.soldOut;

        return (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-64 overflow-hidden relative bg-slate-950">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className={`w-full h-full object-cover ${isSoldOut ? 'grayscale opacity-55' : ''}`}
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-3 right-3 p-1.5 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
                {isSoldOut ? (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-red-600/90 text-white text-[10px] font-black tracking-wider uppercase border border-red-400/50 rounded shadow-lg">
                    Esgotado
                  </span>
                ) : selectedProduct.highlight && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/40 rounded">
                    Destaque B2B
                  </span>
                )}
                <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-slate-950/80 text-slate-300 text-[10px] rounded border border-slate-800">
                  {selectedProduct.category}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-black text-white">{selectedProduct.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{selectedProduct.description}</p>

                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider mb-0.5">Valor em Pontos</span>
                  <div className="flex items-baseline space-x-1">
                    <span className={`text-3xl font-black ${isSoldOut ? 'text-slate-500 line-through' : hasEnoughPoints ? 'text-amber-400' : 'text-slate-500'}`}>{pointsRequired.toLocaleString('pt-BR')}</span>
                    <span className="text-xs text-slate-400 font-bold">pontos</span>
                  </div>
                  <span className="text-[11px] text-amber-400/90 font-semibold block mt-1.5">
                    • Prêmio limitado a 2 (duas) unidades por resgate
                  </span>
                </div>

                <RedeemActionButton
                  soldOut={isSoldOut}
                  hasEnoughPoints={hasEnoughPoints}
                  paddingClass="py-3"
                />
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
