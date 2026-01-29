
import React, { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole } from '../types';
import { 
  ShoppingBag, 
  User as UserIcon, 
  LayoutDashboard, 
  LogOut, 
  Package, 
  MessageCircle, 
  MessageSquare,
  Monitor,
  Smartphone,
  RotateCw,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, setUser, settings, cart } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Estados para a Preview Bar (Google AI Studio Style)
  const [isPreviewMobile, setIsPreviewMobile] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const getSanitizedWA = () => settings.whatsappNumber.replace(/\D/g, '');

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable full-screen mode: ${e.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleDirectWhatsApp = () => {
    const waNumber = getSanitizedWA();
    const text = encodeURIComponent(`Olá! Gostaria de conhecer a curadoria exclusiva da ${settings.storeName}.`);
    window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');
  };

  const handleFeedback = () => {
    const waNumber = getSanitizedWA();
    const rawMsg = settings.msgFeedback || "Olá! Gostaria de enviar um feedback para a {loja}.";
    const processedMsg = rawMsg.replace('{loja}', settings.storeName);
    const text = encodeURIComponent(processedMsg);
    window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isActive = (path: string) => location.pathname === path;
  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <div 
      className={`min-h-screen flex flex-col mx-auto transition-all duration-700 ease-in-out relative overflow-x-hidden ${isPreviewMobile ? 'max-w-md shadow-2xl' : 'max-w-full'}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      {/* GOOGLE AI STUDIO PREVIEW TOOLBAR - REPOSICIONADA PARA O RODAPÉ PARA NÃO COBRIR A LOGO */}
      <div className={`fixed bottom-28 left-1/2 -translate-x-1/2 z-[100] hidden md:flex items-center gap-6 px-6 py-3 bg-white/90 backdrop-blur-xl border border-slate-200 rounded-full shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500`}>
        <button 
          onClick={() => setIsPreviewMobile(!isPreviewMobile)}
          className="text-slate-400 hover:text-slate-900 transition-all flex items-center gap-2"
          title="Alternar Visualização"
        >
          {isPreviewMobile ? <Monitor size={20} /> : <Smartphone size={20} />}
          <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">
            {isPreviewMobile ? 'Desktop' : 'Mobile'}
          </span>
        </button>
        
        <div className="w-px h-4 bg-slate-200"></div>
        
        <button 
          onClick={handleRefresh}
          className="text-slate-400 hover:text-slate-900 transition-all active:rotate-180 duration-500"
          title="Recarregar Galeria"
        >
          <RotateCw size={18} />
        </button>
        
        <div className="w-px h-4 bg-slate-200"></div>

        <button 
          onClick={toggleFullscreen}
          className="text-slate-400 hover:text-slate-900 transition-all"
          title="Tela Cheia"
        >
          {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
      </div>

      {/* Fachada de Luxo - AGORA TOTALMENTE DESOBSTRUÍDA */}
      <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-2xl border-b border-slate-100 px-6 py-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <Link to="/" className="flex items-center gap-3 group flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="absolute -inset-1 bg-[#C5A059]/10 rounded-xl blur-sm group-hover:bg-[#C5A059]/20 transition-all duration-500"></div>
              <img 
                src={settings.logo} 
                alt="Logo" 
                className="w-14 h-14 rounded-xl object-contain shadow-md group-hover:scale-105 transition-all duration-500 relative bg-white p-0.5" 
              />
            </div>
            <div className="flex flex-col min-w-0 overflow-hidden">
              <h1 className="font-[900] text-xl tracking-[-0.06em] leading-none uppercase truncate" style={{ color: settings.primaryColor }}>
                {settings.storeName}
              </h1>
              <div className="w-full h-[1px] bg-[#C5A059] mt-1.5 mb-1"></div>
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-3 bg-[#C5A059]"></span>
                <span className="text-[8px] font-black text-[#581C87] uppercase tracking-[0.3em] opacity-90 truncate">
                  Bazar de Luxo
                </span>
              </div>
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-1 ml-2 flex-shrink-0">
          {!isAdmin && (
            <button 
              onClick={handleDirectWhatsApp}
              className="text-slate-900 hover:bg-[#C5A059]/10 p-2 transition-all rounded-full"
            >
              <MessageSquare size={18} />
            </button>
          )}
          {user ? (
            <button onClick={handleLogout} className="text-slate-300 hover:text-red-500 transition-all p-2">
              <LogOut size={18} />
            </button>
          ) : (
            <Link to="/login" className="text-slate-300 hover:text-slate-900 transition-all p-2">
              <UserIcon size={18} />
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 overflow-y-auto">
        {children}
      </main>

      {/* Floating Action Button - Ajustado para não colidir com a Preview Bar */}
      {settings.enableFloatingWA && !isAdmin && (
        <button
          onClick={handleFeedback}
          className="fixed bottom-24 right-6 z-50 p-4 rounded-2xl shadow-2xl transition-all hover:scale-110 active:scale-95 text-white flex items-center justify-center animate-pulse hover:animate-none border border-white/20"
          style={{ backgroundColor: '#25D366' }}
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Bottom Nav */}
      <nav className={`fixed bottom-0 left-0 right-0 mx-auto bg-white/95 backdrop-blur-md border-t border-slate-50 px-8 py-4 flex justify-between items-center z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.04)] ${isPreviewMobile ? 'max-w-md' : 'max-w-full'}`}>
        <Link to="/" className={`flex flex-col items-center gap-1.5 transition-all ${isActive('/') ? 'scale-110' : 'opacity-30'}`} style={{ color: isActive('/') ? settings.primaryColor : '#0f172a' }}>
          <ShoppingBag size={22} strokeWidth={isActive('/') ? 3 : 2} />
          <span className="text-[8px] font-black uppercase tracking-[0.2em]">Curadoria</span>
        </Link>

        {user?.role === UserRole.CLIENT && (
          <Link to="/my-orders" className={`flex flex-col items-center gap-1.5 transition-all ${isActive('/my-orders') ? 'scale-110' : 'opacity-30'}`} style={{ color: isActive('/my-orders') ? settings.primaryColor : '#0f172a' }}>
            <Package size={22} />
            <span className="text-[8px] font-black uppercase tracking-[0.2em]">Pedidos</span>
          </Link>
        )}

        {isAdmin && (
          <Link to="/admin" className={`flex flex-col items-center gap-1.5 transition-all ${isActive('/admin') ? 'scale-110' : 'opacity-30'}`} style={{ color: isActive('/admin') ? settings.primaryColor : '#0f172a' }}>
            <LayoutDashboard size={22} />
            <span className="text-[8px] font-black uppercase tracking-[0.2em]">Gestão</span>
          </Link>
        )}

        <Link to="/cart" className={`relative flex flex-col items-center gap-1.5 transition-all ${isActive('/cart') ? 'scale-110' : 'opacity-30'}`} style={{ color: isActive('/cart') ? settings.primaryColor : '#0f172a' }}>
          <div className="relative">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-red-500 text-white text-[7px] w-4 h-4 rounded-full flex items-center justify-center font-black border-2 border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[8px] font-black uppercase tracking-[0.2em]">Sacola</span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
