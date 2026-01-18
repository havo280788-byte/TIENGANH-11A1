import React from 'react';
import { ViewType, UserAccount } from '../types';
import { COURSE_DATA } from '../constants';
import { Settings, ExternalLink, ShieldAlert, Key, AlertTriangle } from 'lucide-react';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  selectedUnitId: string;
  onUnitChange: (unitId: string) => void;
  user: UserAccount;
  onLogout: () => void;
  onReset: () => void;
  onOpenSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeView, 
  setActiveView, 
  selectedUnitId, 
  onUnitChange,
  user,
  onLogout,
  onReset,
  onOpenSettings
}) => {
  const menuItems: { id: ViewType; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'fa-house', label: 'Dashboard' },
    { id: 'vocabulary', icon: 'fa-book', label: 'Vocabulary' },
    { id: 'grammar', icon: 'fa-pen-clip', label: 'Grammar' },
    { id: 'listening', icon: 'fa-headphones', label: 'Listening' },
    { id: 'reading', icon: 'fa-book-open', label: 'Reading' },
    { id: 'speaking', icon: 'fa-microphone', label: 'Speaking' },
    { id: 'writing', icon: 'fa-feather', label: 'Writing' },
    { id: 'practice_test', icon: 'fa-shield-halved', label: 'Challenge' },
    { id: 'ranking', icon: 'fa-trophy', label: 'Ranking' },
  ];

  const hasApiKey = !!localStorage.getItem('user_gemini_key') || !!process.env.API_KEY;

  return (
    <nav className="w-full md:w-64 bg-[#FDFBF7]/95 border-r border-[#D6C2B0]/30 p-4 flex flex-row md:flex-col justify-between md:justify-start overflow-x-auto md:overflow-x-hidden sticky top-0 z-50 shadow-lg backdrop-blur-md">
      <div className="hidden md:block mb-6 px-4">
        <h2 className="text-xl font-black text-[#4A3728] tracking-tighter leading-tight uppercase">Tran Hung Dao<br/>high school</h2>
        <div className="h-1 w-12 bg-[#A0522D] my-2 rounded-full"></div>
        <p className="text-[10px] text-[#8C7B6E] font-bold uppercase tracking-widest">G11 Learning Hub</p>
      </div>

      {/* API Key Status - Bắt buộc hiển thị theo yêu cầu */}
      <div className="px-2 mb-6 hidden md:block">
        <button 
          onClick={onOpenSettings}
          className={`w-full flex flex-col p-3 rounded-2xl border-2 transition-all group text-left ${hasApiKey ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-200 animate-pulse'}`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-black uppercase tracking-widest ${hasApiKey ? 'text-emerald-700' : 'text-rose-700'}`}>Settings (API Key)</span>
            {hasApiKey ? <Key size={12} className="text-emerald-600" /> : <ShieldAlert size={12} className="text-rose-600" />}
          </div>
          <p className={`text-[11px] font-black leading-tight ${hasApiKey ? 'text-emerald-600' : 'text-rose-600 underline'}`}>
            {hasApiKey ? 'AI Connection: Active' : 'Lấy API key để sử dụng app'}
          </p>
        </button>
      </div>

      {/* Unit Selector */}
      <div className="px-4 mb-6 hidden md:block">
        <label className="block text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest mb-2 ml-1">Current Module</label>
        <select 
          value={selectedUnitId}
          onChange={(e) => onUnitChange(e.target.value)}
          className="w-full bg-[#FDFBF7] border border-[#D6C2B0]/50 rounded-2xl px-3 py-2.5 text-xs font-bold text-[#4A3728] outline-none focus:border-[#A0522D] transition-all cursor-pointer shadow-sm"
        >
          {COURSE_DATA.map(unit => (
            <option key={unit.id} value={unit.id}>{unit.id.toUpperCase()}: {unit.title.split(':')[1]?.trim() || unit.title}</option>
          ))}
        </select>
      </div>

      <ul className="flex flex-row md:flex-col space-x-4 md:space-x-0 md:space-y-2">
        {menuItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setActiveView(item.id)}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all w-full text-left whitespace-nowrap
                ${activeView === item.id 
                  ? 'bg-[#4A3728] text-[#FDFBF7] shadow-xl shadow-[#4A3728]/20 scale-[1.02]' 
                  : 'text-[#8C7B6E] hover:bg-[#D6C2B0]/10'}`}
            >
              <i className={`fa-solid ${item.icon} w-5`}></i>
              <span className="font-bold text-sm">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-auto hidden md:flex flex-col pt-8 border-t border-[#D6C2B0]/20">
        <div className="bg-[#D6C2B0]/10 p-4 rounded-3xl mb-4 border border-[#D6C2B0]/20">
          <div className="flex items-center space-x-3 mb-4">
             <div className="w-10 h-10 rounded-full bg-[#4A3728] text-white flex items-center justify-center font-black text-sm shadow-md border-2 border-[#D6C2B0]/30 ring-2 ring-[#4A3728]/10">
                {user.name.charAt(0)}
             </div>
             <div className="overflow-hidden">
                <p className="text-xs font-black text-[#4A3728] truncate">{user.name}</p>
                <p className="text-[10px] text-[#8C7B6E] font-bold truncate tracking-tight">@{user.username}</p>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button onClick={onLogout} className="py-2.5 bg-white border border-[#D6C2B0]/30 rounded-2xl text-[10px] font-black text-[#8C7B6E] hover:bg-[#FDFBF7] transition-all">EXIT</button>
            <button onClick={onReset} className="py-2.5 bg-white border border-[#A0522D]/30 rounded-2xl text-[10px] font-black text-[#A0522D] hover:bg-[#FDFBF7] transition-all">RESET</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;