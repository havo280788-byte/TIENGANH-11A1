import React, { useState, useEffect } from 'react';
import { Key, ExternalLink, ShieldCheck, AlertCircle, X, CheckCircle2 } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose }) => {
  const [inputKey, setInputKey] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('user_gemini_key');
    if (saved) setInputKey(saved);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (inputKey.trim()) {
      localStorage.setItem('user_gemini_key', inputKey.trim());
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        onClose();
        window.location.reload();
      }, 1500);
    } else {
      alert("Vui lòng nhập API Key.");
    }
  };

  const handleClear = () => {
    localStorage.removeItem('user_gemini_key');
    setInputKey('');
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[1000] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-fadeIn relative border border-slate-200">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-20"
        >
          <X size={24} />
        </button>

        <div className="bg-[#4A3728] p-10 text-white text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Key size={32} />
          </div>
          <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-2">Cài đặt API Key</h2>
          <p className="text-[#D6C2B0] text-sm font-medium">
            Nhập mã API cá nhân để kích hoạt các tính năng AI
          </p>
        </div>

        <div className="p-10 space-y-6">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3">
            <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              Mã của bạn sẽ được lưu an toàn trong trình duyệt (localStorage). Chúng tôi không lưu trữ mã này trên máy chủ.
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input 
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="Dán API Key tại đây..."
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-[#4A3728] transition-all font-mono text-sm"
              />
            </div>
          </div>

          <a 
            href="https://aistudio.google.com/api-keys" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-[#4A3728] font-black text-[11px] uppercase tracking-widest hover:underline"
          >
            <ExternalLink size={14} />
            <span>Lấy mã miễn phí tại AI Studio</span>
          </a>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleClear}
              className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              Xóa Key
            </button>
            <button 
              onClick={handleSave}
              className="flex-[2] py-4 bg-[#4A3728] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2"
            >
              {isSaved ? <><CheckCircle2 size={16} /> Đã lưu</> : 'Lưu cấu hình'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;