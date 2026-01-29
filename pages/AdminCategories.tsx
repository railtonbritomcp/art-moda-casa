
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Plus, Edit2, Trash2, Save, X, List, CheckCircle2, LayoutGrid } from 'lucide-react';
import { Category } from '../types';

const AdminCategories: React.FC = () => {
  const { categories, saveCategory, deleteCategory, products, settings } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Category>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const startEdit = (category: Category) => {
    setEditingId(category.id);
    setFormData(category);
    setIsAdding(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startAdd = () => {
    setIsAdding(true);
    setEditingId('new');
    setFormData({
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: '',
      order: categories.length
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = () => {
    if (formData.name) {
      saveCategory(formData as Category);
      setEditingId(null);
      setIsAdding(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleDelete = (id: string) => {
    const productsInCat = products.filter(p => p.categoryId === id);
    if (productsInCat.length > 0) {
      alert(`Não é possível excluir esta categoria pois existem ${productsInCat.length} produtos vinculados a ela.`);
      return;
    }

    if (window.confirm('Excluir permanentemente esta categoria?')) {
      deleteCategory(id);
    }
  };

  return (
    <div className="p-6 space-y-8 pb-32 max-w-md mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Categorias</h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{categories.length} grupos definidos</p>
        </div>
        {!editingId && (
          <button
            onClick={startAdd}
            className="bg-emerald-500 text-white px-5 py-3 rounded-2xl flex items-center gap-2 font-black text-xs shadow-lg shadow-emerald-100 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={18} /> Nova Categoria
          </button>
        )}
      </header>

      {showSuccess && (
        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 size={20} />
          <span className="text-xs font-bold uppercase tracking-wide">Categoria atualizada!</span>
        </div>
      )}

      {/* PAINEL DE ADIÇÃO / EDIÇÃO */}
      {editingId && (
        <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
          
          <header className="flex justify-between items-center">
            <h2 className="font-black text-slate-800 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em]">
              {isAdding ? <Plus className="text-emerald-500" /> : <Edit2 className="text-blue-500" />} 
              {isAdding ? 'Nova Categoria' : 'Editar Nome'}
            </h2>
            <button onClick={() => setEditingId(null)} className="text-gray-300 hover:text-slate-900 p-2"><X size={20}/></button>
          </header>
          
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Título da Categoria</label>
              <input
                placeholder="Ex: Curadoria Verão"
                className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-bold outline-none focus:ring-4 ring-emerald-50 transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Ordem de Exibição</label>
              <input
                type="number"
                placeholder="0"
                className="w-full px-4 py-4 border border-slate-100 rounded-2xl bg-white text-sm font-black text-slate-900 outline-none"
                value={formData.order}
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleSave} 
              className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
            >
              <Save size={16} /> Gravar
            </button>
            <button 
              onClick={() => setEditingId(null)} 
              className="px-6 bg-slate-50 text-slate-400 py-4 rounded-2xl font-black text-xs active:scale-95 transition-all"
            >
              Sair
            </button>
          </div>
        </div>
      )}

      {/* LISTA DE CATEGORIAS */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Organização da Galeria</h3>
        {categories.sort((a,b) => a.order - b.order).map(cat => (
          <div key={cat.id} className="bg-white p-5 rounded-[2rem] border border-slate-50 flex items-center gap-4 shadow-sm hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center font-black text-xs group-hover:text-emerald-500 group-hover:bg-emerald-50 transition-colors">
              {cat.order}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-slate-800 truncate">{cat.name}</h3>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                {products.filter(p => p.categoryId === cat.id).length} itens vinculados
              </p>
            </div>
            
            <div className="flex gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
              <button onClick={() => startEdit(cat)} className="p-2.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all">
                <Edit2 size={18} />
              </button>
              <button onClick={() => handleDelete(cat.id)} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {categories.length === 0 && !editingId && (
          <div className="py-24 text-center space-y-4 opacity-20">
              <LayoutGrid size={48} className="mx-auto" />
              <p className="text-xs font-bold uppercase tracking-widest">Nenhuma categoria definida.</p>
          </div>
      )}
    </div>
  );
};

export default AdminCategories;
