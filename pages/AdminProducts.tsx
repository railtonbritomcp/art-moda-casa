
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Plus, Edit2, Trash2, Save, X, PackageOpen, AlertTriangle, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';

const AdminProducts: React.FC = () => {
  const { products, saveProduct, deleteProduct, categories, settings } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsAdding(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startAdd = () => {
    setIsAdding(true);
    setEditingId('new');
    setFormData({
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: '',
      description: '',
      price: 0,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      categoryId: categories[0]?.id || '1',
      active: true,
      order: products.length,
      stock: 1
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = () => {
    if (formData.name && formData.price !== undefined) {
      saveProduct(formData as Product);
      setEditingId(null);
      setIsAdding(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-32">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Estoque</h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{products.length} itens cadastrados</p>
        </div>
        {!editingId && (
          <button
            onClick={startAdd}
            className="bg-emerald-500 text-white px-5 py-3 rounded-2xl flex items-center gap-2 font-black text-xs shadow-lg shadow-emerald-100 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={18} /> Adicionar Item
          </button>
        )}
      </header>

      {showSuccess && (
        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 size={20} />
          <span className="text-xs font-bold uppercase tracking-wide">Produto salvo com sucesso!</span>
        </div>
      )}

      {/* PAINEL DE ADIÇÃO / EDIÇÃO */}
      {editingId && (
        <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
          
          <header className="flex justify-between items-center">
            <h2 className="font-black text-slate-800 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em]">
              {isAdding ? <Plus className="text-emerald-500" /> : <Edit2 className="text-blue-500" />} 
              {isAdding ? 'Novo Registro' : 'Editar Produto'}
            </h2>
            <button onClick={() => setEditingId(null)} className="text-gray-300 hover:text-slate-900 p-2"><X size={20}/></button>
          </header>
          
          <div className="space-y-5">
            {/* Preview de Imagem */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-3xl">
              <img src={formData.image} className="w-16 h-16 rounded-2xl object-cover shadow-md border-2 border-white" alt="Preview" />
              <div className="flex-1 space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase">URL da Imagem</label>
                <input
                  className="w-full bg-transparent text-xs font-medium outline-none text-blue-500 underline"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Título do Produto</label>
              <input
                placeholder="Ex: Óculos de Sol Premium"
                className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-bold outline-none focus:ring-4 ring-emerald-50 transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Descrição</label>
              <textarea
                placeholder="Detalhes que vendem..."
                className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm h-28 outline-none resize-none focus:ring-4 ring-emerald-50 transition-all"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Preço (R$)</label>
                    <input
                        type="number"
                        className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-black text-emerald-600 outline-none"
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Estoque Disponível</label>
                    <input
                        type="number"
                        className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-black text-slate-900 outline-none"
                        value={formData.stock}
                        onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    />
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Categoria</label>
              <select
                className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-bold outline-none appearance-none"
                value={formData.categoryId}
                onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
              >
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            onClick={handleSave} 
            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"
          >
            <Save size={20} /> {isAdding ? 'Cadastrar Produto' : 'Salvar Alterações'}
          </button>
        </div>
      )}

      {/* LISTA DE PRODUTOS */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Catálogo Atual</h3>
        {products.map(p => (
          <div key={p.id} className="bg-white p-4 rounded-[2rem] border border-slate-50 flex items-center gap-4 shadow-sm hover:shadow-md transition-all group">
            <img src={p.image} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 group-hover:scale-105 transition-transform" />
            
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-xs text-slate-800 truncate">{p.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                  <span className="text-emerald-500 font-black text-xs">R$ {p.price.toFixed(2)}</span>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${p.stock > 0 ? 'bg-slate-50 text-slate-400' : 'bg-red-50 text-red-500'}`}>
                      {p.stock} em estoque
                  </span>
              </div>
            </div>
            
            <div className="flex gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
              <button onClick={() => startEdit(p)} className="p-2.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl">
                <Edit2 size={18} />
              </button>
              <button onClick={() => { if(window.confirm('Excluir permanentemente?')) deleteProduct(p.id) }} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {products.length === 0 && !editingId && (
          <div className="py-20 text-center space-y-4 opacity-20">
              <PackageOpen size={48} className="mx-auto" />
              <p className="text-xs font-bold uppercase tracking-widest">Nenhum produto cadastrado.</p>
          </div>
      )}
    </div>
  );
};

export default AdminProducts;
