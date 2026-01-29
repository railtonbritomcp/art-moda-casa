
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Share2, Plus, Search } from 'lucide-react';
import { Link } from 'react-router';

const Catalog: React.FC = () => {
  const { products, categories, settings, addToCart } = useApp();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategoryId === 'all' || p.categoryId === selectedCategoryId;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && p.active;
  });

  const activeCategories = categories.sort((a, b) => a.order - b.order);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: settings.storeName,
        text: `Confira a curadoria exclusiva da ${settings.storeName}!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link da galeria copiado!');
    }
  };

  return (
    <div className="pb-8">
      {/* Fachada: Banner de Curadoria com Overlay para Contraste */}
      <div className="w-full h-64 overflow-hidden relative shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-10"></div>
        <img 
          src={settings.banner} 
          alt="Curadoria Art & Moda" 
          className="w-full h-full object-cover animate-in fade-in duration-1000"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1441984904996-e0b6ba687e12?q=80&w=1200&auto=format&fit=crop";
          }}
        />
        <button 
          onClick={handleShare}
          className="absolute top-6 right-6 z-20 bg-white/95 backdrop-blur-md p-3 rounded-2xl text-slate-800 shadow-2xl hover:scale-110 active:scale-95 transition-all border border-slate-100"
        >
          <Share2 size={20} className="text-[#C5A059]" />
        </button>
      </div>

      {/* Busca e Filtros com Design de Galeria */}
      <div className="px-6 py-8 space-y-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-[#C5A059]/5 rounded-[1.8rem] blur-xl group-focus-within:bg-[#C5A059]/10 transition-all duration-500"></div>
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#C5A059] transition-colors" size={20} />
            <input
              type="text"
              placeholder="O que você deseja hoje?"
              className="w-full pl-14 pr-6 py-5 bg-white border border-slate-50 rounded-[1.8rem] text-sm font-medium shadow-sm outline-none focus:ring-4 ring-[#C5A059]/10 transition-all placeholder:text-slate-300"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          <button
            onClick={() => setSelectedCategoryId('all')}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${selectedCategoryId === 'all' ? 'text-white shadow-lg scale-105' : 'bg-white text-slate-400 border border-slate-100 hover:text-slate-900'}`}
            style={{ backgroundColor: selectedCategoryId === 'all' ? settings.primaryColor : undefined }}
          >
            Todos
          </button>
          {activeCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${selectedCategoryId === cat.id ? 'text-white shadow-lg scale-105' : 'bg-white text-slate-400 border border-slate-100 hover:text-slate-900'}`}
              style={{ backgroundColor: selectedCategoryId === cat.id ? settings.primaryColor : undefined }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Itens Autorais */}
      <div className="px-6 grid grid-cols-2 gap-6">
        {filteredProducts.map(product => (
          <div 
            key={product.id} 
            className="rounded-[2.5rem] overflow-hidden flex flex-col shadow-sm border border-slate-50/50 transition-all hover:shadow-xl hover:-translate-y-1 duration-500 group"
            style={{ backgroundColor: settings.cardColor }}
          >
            <Link to={`/product/${product.id}`} className="relative h-56 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              {product.stock === 0 && (
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                   <span className="text-white font-black text-[9px] uppercase tracking-[0.3em] border border-white/30 px-3 py-1.5 rounded-lg">Esgotado</span>
                </div>
              )}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                 <span className="text-[10px] font-black text-slate-900">R$ {product.price.toFixed(0)}</span>
              </div>
            </Link>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-xs font-black text-slate-900 line-clamp-2 leading-tight mb-3 uppercase tracking-tight">{product.name}</h3>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Exclusivo</span>
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className="p-3 rounded-2xl transition-all active:scale-90 disabled:opacity-30 bg-slate-50 group-hover:bg-[#C5A059] group-hover:text-white"
                  style={{ color: settings.primaryColor }}
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="py-24 text-center space-y-4 opacity-30">
           <Search size={40} className="mx-auto" />
           <p className="text-[10px] font-black uppercase tracking-widest">Nenhuma peça encontrada.</p>
        </div>
      )}
    </div>
  );
};

export default Catalog;
