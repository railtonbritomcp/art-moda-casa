
import React from 'react';
import { useApp } from '../store/AppContext';
import { DollarSign, MessageSquare, PlusCircle, Layers, ClipboardList, Settings as SettingsIcon, TrendingUp, Clock, CheckCircle2, ShoppingBag, List } from 'lucide-react';
import { OrderStatus } from '../types';
import { useNavigate } from 'react-router';

const AdminDashboard: React.FC = () => {
  const { orders, products, settings } = useApp();
  const navigate = useNavigate();

  // Métricas Financeiras
  const paidOrders = orders.filter(o => o.status === OrderStatus.PAID);
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING);
  
  const totalSales = paidOrders.reduce((acc, o) => acc + o.total, 0);
  const totalPending = pendingOrders.reduce((acc, o) => acc + o.total, 0);

  const getShareData = () => {
    const shareLink = window.location.origin + window.location.pathname;
    const rawMsg = settings.msgShareApp || "Confira a {loja}! {link}";
    const processedMsg = rawMsg
      .replace('{loja}', settings.storeName)
      .replace('{link}', shareLink);
    return { text: processedMsg, link: shareLink };
  };

  const handleWhatsAppShare = () => {
    const { text } = getShareData();
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="p-6 space-y-8 pb-32 max-w-md mx-auto">
      {/* Header Profissional com Logo Restaurada */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100 shadow-sm bg-white p-0.5">
            <img src={settings.logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Painel de Vendas</h1>
            <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">Gestão Operacional</p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/admin/settings')}
          className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm text-slate-400 hover:text-slate-900 transition-all active:scale-90"
        >
          <SettingsIcon size={20} />
        </button>
      </header>

      {/* Card Principal: Performance Financeira */}
      <section className="relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
              <TrendingUp size={24} className="text-emerald-400" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Saldo Realizado</span>
          </div>
          
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total em Vendas</p>
            <h2 className="text-4xl font-black tracking-tight">
              R$ {totalSales.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h2>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <span className="text-[10px] font-bold uppercase">{paidOrders.length} Pedidos Pagos</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-orange-400" />
              <span className="text-[10px] font-bold uppercase">{pendingOrders.length} Pendentes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Métricas Secundárias */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-50 shadow-sm space-y-3">
          <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center">
            <ShoppingBag size={20} />
          </div>
          <div>
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">A Receber</p>
            <p className="text-lg font-black text-slate-800">R$ {totalPending.toLocaleString('pt-BR')}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-50 shadow-sm space-y-3">
          <div className="w-10 h-10 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center">
            <Layers size={20} />
          </div>
          <div>
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Itens Ativos</p>
            <p className="text-lg font-black text-slate-800">{products.length} Peças</p>
          </div>
        </div>
      </div>

      {/* Navegação Rápida (Atalhos de Ação) */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Central de Controle</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => navigate('/admin/orders')}
            className="flex flex-col items-start p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm hover:border-emerald-500 transition-all group active:scale-95"
          >
            <ClipboardList size={24} className="text-slate-400 group-hover:text-emerald-500 mb-4" />
            <span className="font-black text-xs text-slate-900 uppercase tracking-tight">Pedidos</span>
          </button>

          <button 
            onClick={() => navigate('/admin/products')}
            className="flex flex-col items-start p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm hover:border-emerald-500 transition-all group active:scale-95"
          >
            <PlusCircle size={24} className="text-slate-400 group-hover:text-emerald-500 mb-4" />
            <span className="font-black text-xs text-slate-900 uppercase tracking-tight">Estoque</span>
          </button>

          <button 
            onClick={() => navigate('/admin/categories')}
            className="flex flex-col items-start p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm hover:border-emerald-500 transition-all group active:scale-95"
          >
            <List size={24} className="text-slate-400 group-hover:text-emerald-500 mb-4" />
            <span className="font-black text-xs text-slate-900 uppercase tracking-tight">Categorias</span>
          </button>

          <button 
            onClick={() => navigate('/admin/settings')}
            className="flex flex-col items-start p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm hover:border-emerald-500 transition-all group active:scale-95"
          >
            <SettingsIcon size={24} className="text-slate-400 group-hover:text-emerald-500 mb-4" />
            <span className="font-black text-xs text-slate-900 uppercase tracking-tight">Branding</span>
          </button>
        </div>
      </section>

      {/* Banner de Marketing / Divulgação */}
      <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2.5rem] space-y-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
           <MessageSquare size={80} className="text-emerald-900" />
        </div>
        <div className="space-y-2 relative z-10">
          <h3 className="font-black text-emerald-900 text-lg leading-tight">Divulgar Galeria</h3>
          <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Atraia novos colecionadores via WhatsApp</p>
        </div>
        <button 
          onClick={handleWhatsAppShare}
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-emerald-200"
        >
          <MessageSquare size={18} fill="currentColor" /> Compartilhar Link
        </button>
      </div>

    </div>
  );
};

export default AdminDashboard;
