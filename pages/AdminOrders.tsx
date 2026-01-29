
import React from 'react';
import { useApp } from '../store/AppContext';
import { Package, Clock, CheckCircle2, XCircle, ChevronRight, MessageSquare, ShoppingCart } from 'lucide-react';
import { OrderStatus } from '../types';

const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus, settings } = useApp();

  const getStatusInfo = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return { label: 'Pendente', color: 'text-orange-600 bg-orange-50', icon: <Clock size={14} /> };
      case OrderStatus.PAID: return { label: 'Pago', color: 'text-green-600 bg-green-50', icon: <CheckCircle2 size={14} /> };
      case OrderStatus.CANCELLED: return { label: 'Cancelado', color: 'text-red-600 bg-red-50', icon: <XCircle size={14} /> };
    }
  };

  const handleWhatsAppNotify = (order: any) => {
    const text = encodeURIComponent(`Olá ${order.clientName}! Estamos atualizando o status do seu pedido #${order.id} na ${settings.storeName}. Atualmente seu pedido está como: ${order.status}.`);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="p-6 space-y-8 pb-32">
      <header className="space-y-1">
        <h1 className="text-3xl font-[900] text-slate-900 tracking-tight">Gestão de Pedidos</h1>
        <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-[0.2em]">{orders.length} pedidos recebidos</p>
      </header>

      {orders.length === 0 ? (
        <div className="text-center py-20 opacity-20">
          <ShoppingCart size={64} className="mx-auto mb-4" />
          <p className="text-xs font-black uppercase tracking-widest">Nenhum pedido registrado.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => {
            const status = getStatusInfo(order.status);
            return (
              <div key={order.id} className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-emerald-50 space-y-5 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">#{order.id}</span>
                    <h3 className="font-bold text-sm text-slate-800">{order.clientName}</h3>
                  </div>
                  <div className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${status.color}`}>
                    {status.icon} {status.label}
                  </div>
                </div>

                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-medium">{item.quantity}x {item.name}</span>
                      <span className="font-black text-slate-900">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="h-px bg-slate-50 mt-2"></div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[10px] font-black uppercase text-slate-300">Total</span>
                    <span className="text-lg font-black text-emerald-600">R$ {order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <select
                    className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest outline-none focus:ring-2 ring-emerald-100"
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                  >
                    <option value={OrderStatus.PENDING}>Pendente</option>
                    <option value={OrderStatus.PAID}>Confirmar Pagamento</option>
                    <option value={OrderStatus.CANCELLED}>Cancelar</option>
                  </select>
                  <button 
                    onClick={() => handleWhatsAppNotify(order)}
                    className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
                  >
                    <MessageSquare size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
