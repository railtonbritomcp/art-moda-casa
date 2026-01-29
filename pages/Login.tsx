
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../store/AppContext';
import { MOCK_USERS } from '../constants';
import { LogIn, ArrowLeft, ShieldCheck, User as UserIcon, Lock, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  
  const { setUser, settings, adminCredentials, resetAdminCredentials } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (email === adminCredentials.email && password === adminCredentials.password) {
        const adminUser = MOCK_USERS.find(u => u.role === UserRole.ADMIN) || {
            id: 'admin-main',
            email: adminCredentials.email,
            name: 'Administrador',
            role: UserRole.ADMIN
        };
        setUser(adminUser);
        navigate('/admin');
        return;
      }

      const clientUser = MOCK_USERS.find(u => u.email === email && u.role === UserRole.CLIENT);
      if (clientUser && password === 'cliente') {
        setUser(clientUser);
        navigate('/');
        return;
      }

      setError('Acesso negado. Verifique seu e-mail e senha.');
      setIsLoading(false);
    }, 800);
  };

  const handleReset = () => {
    resetAdminCredentials();
    setResetSuccess(true);
    setShowResetConfirm(false);
    setEmail('admin@zap.com');
    setPassword('1234');
    setTimeout(() => setResetSuccess(false), 4000);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-screen relative" style={{ backgroundColor: settings.backgroundColor }}>
      <button 
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-emerald-400 hover:text-emerald-800 flex items-center gap-1 text-sm font-medium transition-colors"
      >
        <ArrowLeft size={18} /> Galeria Pública
      </button>

      <div className="mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="relative inline-block mb-4">
            <div className="absolute -inset-3 bg-emerald-900/5 rounded-[2rem] blur-lg"></div>
            <img 
              src={settings.logo} 
              alt="Logo" 
              className="w-24 h-24 rounded-2xl mx-auto shadow-xl object-contain border-2 border-white relative bg-white p-1" 
            />
            <div className="absolute -bottom-1 -right-1 bg-emerald-900 text-white p-2 rounded-xl shadow-lg">
                <ShieldCheck size={16} />
            </div>
        </div>
        <h2 className="text-4xl font-[900] text-slate-900 tracking-[-0.05em] mt-6 uppercase leading-tight">{settings.storeName}</h2>
        <p className="text-emerald-400 text-[12px] mt-2 font-black uppercase tracking-[0.4em]">Ambiente Administrativo</p>
      </div>

      <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-emerald-400 uppercase ml-1 tracking-wider">E-mail de Acesso</label>
          <div className="relative group">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200 group-focus-within:text-emerald-900 transition-colors" size={18} />
            <input
              type="email"
              className="w-full pl-12 pr-4 py-4 border border-emerald-50 rounded-2xl bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-sm font-medium"
              placeholder="seu@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Senha Secreta</label>
            <button 
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="text-[10px] font-bold text-[#C5A059] hover:underline uppercase tracking-wider"
            >
              Resetar
            </button>
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200 group-focus-within:text-emerald-900 transition-colors" size={18} />
            <input
              type="password"
              className="w-full pl-12 pr-4 py-4 border border-emerald-50 rounded-2xl bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-sm font-medium"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {resetSuccess && (
          <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl text-[10px] font-bold flex flex-col gap-1 border border-emerald-100 shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> ACESSO RESTAURADO!
            </div>
            <p className="opacity-70">Senha padrão: "1234" | E-mail: "admin@zap.com".</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-black active:scale-95 transition-all shadow-xl disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <LogIn size={18} /> Entrar na Gestão
            </>
          )}
        </button>
      </form>

      {/* Modal de Reset */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xs p-8 rounded-[2rem] shadow-2xl space-y-6 text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-[#C5A059]/10 text-[#C5A059] rounded-full flex items-center justify-center mx-auto">
              <RefreshCw size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900">Restaurar Acesso?</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Sua senha voltará para o padrão <span className="font-bold text-slate-900">"1234"</span>.</p>
            </div>
            <div className="space-y-3">
              <button 
                onClick={handleReset}
                className="w-full bg-[#C5A059] text-white py-3 rounded-xl font-bold text-xs active:scale-95 transition-all"
              >
                Confirmar Reset
              </button>
              <button 
                onClick={() => setShowResetConfirm(false)}
                className="w-full bg-gray-50 text-gray-400 py-3 rounded-xl font-bold text-xs hover:text-gray-800 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-10 w-full max-w-sm">
        <button 
            onClick={() => { setEmail('admin@zap.com'); setPassword('1234'); }}
            className="w-full flex items-center justify-between px-6 py-4 bg-white border border-emerald-50 hover:bg-slate-900 hover:text-white rounded-2xl transition-all group shadow-sm"
        >
            <div className="text-left">
                <p className="text-[9px] font-black uppercase opacity-40 group-hover:opacity-100 tracking-widest">Acesso Rápido</p>
                <p className="text-xs font-bold">Dono da {settings.storeName}</p>
            </div>
            <ShieldCheck size={20} className="text-[#C5A059] group-hover:text-white" />
        </button>
      </div>
      
      <p className="mt-8 text-[9px] text-emerald-300 font-black uppercase tracking-[0.4em]">{settings.storeName} • Curadoria 2025</p>
    </div>
  );
};

export default Login;
