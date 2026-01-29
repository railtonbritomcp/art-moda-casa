
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../store/AppContext';
import { Save, Image as ImageIcon, Palette, Phone, ShieldCheck, Lock, Eye, EyeOff, CheckCircle2, Upload, MessageCircle, QrCode, Store, RefreshCcw, Share2, Loader2, Link as LinkIcon } from 'lucide-react';

const AdminSettings: React.FC = () => {
  const { settings, adminCredentials, updateAdminCredentials, factoryResetSettings, saveAllSettings } = useApp();
  
  // Estado local para o formulário
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [savedStatus, setSavedStatus] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sincroniza o formulário com o estado global quando as configurações mudam
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSavedStatus(false);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      saveAllSettings(localSettings);
      setSavedStatus(true);
      setIsSaving(false);
      setTimeout(() => setSavedStatus(false), 3000);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Houve um problema ao salvar. Tente novamente.");
      setIsSaving(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // Limite de 1MB para Base64 eficiente
        alert("A imagem é muito grande. Tente uma imagem de até 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalSettings({ ...localSettings, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 space-y-8 pb-32 max-w-md mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
          <p className="text-xs text-gray-400">Personalize a identidade da sua galeria.</p>
        </div>
        {savedStatus && (
          <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full animate-in zoom-in border border-emerald-200 shadow-sm">
            <CheckCircle2 size={20} />
          </div>
        )}
      </header>

      <section className="space-y-6">
        
        {/* IDENTIDADE DA LOJA & LOGO */}
        <div className="bg-white rounded-[2.5rem] p-8 border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Store size={16} className="text-blue-500" /> Identidade Visual
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Nome da Loja</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 border border-gray-100 rounded-2xl bg-gray-50 text-sm font-bold outline-none focus:ring-2 ring-blue-50"
                value={localSettings.storeName}
                onChange={e => setLocalSettings({...localSettings, storeName: e.target.value})}
              />
            </div>

            {/* GESTÃO DE LOGO */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Logotipo / Emblema</label>
              
              <div className="flex flex-col items-center gap-4 p-6 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                <div className="relative group">
                  <div className="absolute -inset-2 bg-[#C5A059]/10 rounded-3xl blur-md group-hover:bg-[#C5A059]/20 transition-all"></div>
                  <img 
                    src={localSettings.logo} 
                    alt="Logo Preview" 
                    className="w-24 h-24 rounded-2xl object-cover shadow-xl relative bg-white p-0.5" 
                  />
                </div>
                
                <div className="flex w-full gap-2">
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
                  >
                    <Upload size={14} /> Upload
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 ml-1">
                  <LinkIcon size={12} className="text-slate-400" />
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Ou cole uma URL da Imagem</label>
                </div>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-100 rounded-2xl bg-gray-50 text-[11px] font-medium outline-none focus:ring-2 ring-blue-50"
                  value={localSettings.logo}
                  onChange={e => setLocalSettings({...localSettings, logo: e.target.value})}
                  placeholder="https://suaimagem.com/logo.png"
                />
              </div>
            </div>
          </div>
        </div>

        {/* COMUNICAÇÃO & WHATSAPP */}
        <div className="bg-white rounded-[2.5rem] p-8 border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <MessageCircle size={16} className="text-emerald-500" /> WhatsApp de Vendas
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Número do WhatsApp (com DDD)</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input 
                  type="text" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-100 rounded-2xl bg-gray-50 text-sm outline-none font-bold focus:ring-2 ring-emerald-50"
                  value={localSettings.whatsappNumber}
                  onChange={e => setLocalSettings({...localSettings, whatsappNumber: e.target.value})}
                  placeholder="Ex: 5511999999999"
                />
              </div>
            </div>
          </div>
        </div>

        {/* PAGAMENTO PIX */}
        <div className="bg-white rounded-[2.5rem] p-8 border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <QrCode size={16} className="text-blue-500" /> Recebimento PIX
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Sua Chave PIX</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 border border-gray-100 rounded-2xl bg-gray-50 text-sm font-black outline-none focus:ring-2 ring-blue-50"
                value={localSettings.pixKey}
                onChange={e => setLocalSettings({...localSettings, pixKey: e.target.value})}
                placeholder="E-mail, CPF, CNPJ ou Celular"
              />
            </div>
          </div>
        </div>

        {/* VISUAL & CORES */}
        <div className="bg-white rounded-[2.5rem] p-8 border shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Palette size={16} className="text-purple-500" /> Cores da Marca
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Botões e Destaques</label>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <input type="color" className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none" value={localSettings.primaryColor} onChange={e => setLocalSettings({...localSettings, primaryColor: e.target.value})} />
                <span className="text-xs font-mono uppercase font-bold">{localSettings.primaryColor}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Cor do Card (Destaque)</label>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <input type="color" className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none" value={localSettings.cardColor} onChange={e => setLocalSettings({...localSettings, cardColor: e.target.value})} />
                <span className="text-xs font-mono uppercase font-bold">{localSettings.cardColor}</span>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => { if(window.confirm('Voltar às cores e logo originais?')) factoryResetSettings(); }}
          className="w-full flex items-center justify-center gap-2 text-gray-300 hover:text-red-400 py-4 font-bold text-[10px] uppercase tracking-widest transition-colors"
        >
          <RefreshCcw size={14} /> Restaurar Padrão de Fábrica
        </button>
      </section>

      {/* Botão de Salvar Fixo */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-md px-6 z-[60]">
        <button
          onClick={handleSaveAll}
          disabled={isSaving}
          className={`w-full py-5 rounded-[2.2rem] font-bold flex items-center justify-center gap-3 shadow-2xl transition-all active:scale-95 ${
            savedStatus 
            ? 'bg-emerald-500 text-white' 
            : 'bg-slate-900 text-white hover:bg-black'
          } disabled:opacity-70`}
        >
          {isSaving ? (
            <Loader2 size={20} className="animate-spin" />
          ) : savedStatus ? (
            <>
              <CheckCircle2 size={20} /> Gravado com Sucesso!
            </>
          ) : (
            <>
              <Save size={20} /> Salvar Alterações
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
