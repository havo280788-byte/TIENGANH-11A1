
import React, { useState } from 'react';
import { UserStats } from '../types';
// Add ChevronRight to the imports from lucide-react
import { Book, Puzzle, Mic, PenTool, CheckCircle2, Zap, ChevronRight } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  unitTitle: string;
  totalModules: number;
  onNavigate: (view: any) => void;
}

// Curriculum metadata for the Grade 11 Course
const CURRICULUM: Record<number, { id: number, title: string, subtitle: string, progress: Record<string, number>, status: 'unlocked' | 'locked' }> = {
  1: {
    id: 1,
    title: "Generation Gap",
    subtitle: "Independent Life",
    status: 'unlocked',
    progress: { vocabulary: 0, grammar: 0, speaking: 0, writing: 0 }
  },
  2: {
    id: 2,
    title: "Vietnam and ASEAN",
    subtitle: "Cultural Heritage",
    status: 'unlocked',
    progress: { vocabulary: 0, grammar: 0, speaking: 0, writing: 0 }
  },
  3: {
    id: 3,
    title: "Global Warming",
    subtitle: "Ecological Systems",
    status: 'unlocked',
    progress: { vocabulary: 0, grammar: 0, speaking: 0, writing: 0 }
  },
  4: {
    id: 4,
    title: "World Heritage",
    subtitle: "Culture & Preservation",
    status: 'unlocked',
    progress: { vocabulary: 0, grammar: 0, speaking: 0, writing: 0 }
  }
};

const Dashboard: React.FC<DashboardProps> = ({ stats, unitTitle, totalModules, onNavigate }) => {
  // Sync initial state with the user's currently active unit
  const [activeUnitId, setActiveUnitId] = useState<number>(() => {
    const num = parseInt(stats.selectedUnitId.replace('u', ''));
    return isNaN(num) ? 1 : num;
  });
  
  const currentUnitData = CURRICULUM[activeUnitId] || CURRICULUM[1];
  const progressPercentage = Math.round((stats.completedModules / totalModules) * 100);

  // Check if we are viewing the unit the user is currently officially "enrolled" in
  const isEnrolledUnit = stats.selectedUnitId === `u${activeUnitId}`;

  const skills = [
    { 
      key: 'vocabulary', 
      label: 'Vocabulary', 
      vietnamese: 'Từ vựng',
      icon: <Book size={18} />,
      watermark: <Book size={140} />,
      bg: 'bg-[#F1F4E8]',
      accent: 'text-[#556B2F]',
      barBg: 'bg-[#7C8F58]',
      border: 'border-[#E5EAD8]'
    },
    { 
      key: 'grammar', 
      label: 'Grammar', 
      vietnamese: 'Ngữ pháp',
      icon: <Puzzle size={18} />,
      watermark: <Puzzle size={140} />,
      bg: 'bg-[#F9EFE8]',
      accent: 'text-[#A0522D]',
      barBg: 'bg-[#C07A59]',
      border: 'border-[#F0E0D5]'
    },
    { 
      key: 'speaking', 
      label: 'Speaking', 
      vietnamese: 'Nói',
      icon: <Mic size={18} />,
      watermark: <Mic size={140} />,
      bg: 'bg-[#F6EBF0]',
      accent: 'text-[#804E68]',
      barBg: 'bg-[#A87B92]',
      border: 'border-[#ECD9E3]'
    },
    { 
      key: 'writing', 
      label: 'Writing', 
      vietnamese: 'Viết',
      icon: <PenTool size={18} />,
      watermark: <PenTool size={140} />,
      bg: 'bg-[#ECF1F6]',
      accent: 'text-[#475B76]',
      barBg: 'bg-[#7389A6]',
      border: 'border-[#DAE3ED]'
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero / Global Progress Section */}
      <section className="bg-[#FDFBF7] rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-[#4A3728]/10 border border-[#D6C2B0]/30 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-[#4A3728] mb-1">Hello, {stats.name}! 👋</h2>
              <p className="text-[#8C7B6E] font-medium">Global Course Progress: <span className="text-[#A0522D] font-bold">{progressPercentage}%</span></p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-3">
              <div className="bg-[#D6C2B0]/10 px-5 py-3 rounded-2xl border border-[#D6C2B0]/20">
                <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest mb-1">XP Points</p>
                <p className="text-xl font-black text-[#4A3728] italic">{stats.xp}</p>
              </div>
              <div className="bg-[#D6C2B0]/10 px-5 py-3 rounded-2xl border border-[#D6C2B0]/20">
                <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest mb-1">Level</p>
                <p className="text-xl font-black text-[#4A3728] italic">Grade 11</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FDFBF7] p-6 rounded-[2rem] border border-[#D6C2B0]/30 shadow-inner">
            <div className="flex justify-between items-end mb-3">
              <div>
                <h4 className="text-sm font-black text-[#4A3728] uppercase tracking-widest mb-1">Curriculum Mastery</h4>
                <p className="text-xs text-[#8C7B6E]">Total Modules Completed: <span className="font-bold text-[#4A3728]">{stats.completedModules}</span> / {totalModules}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black text-[#4A3728]">{progressPercentage}%</span>
              </div>
            </div>
            <div className="w-full bg-[#D6C2B0]/20 h-4 rounded-full overflow-hidden p-1 border border-[#D6C2B0]/30">
              <div 
                className="h-full bg-gradient-to-r from-[#8C7B6E] to-[#4A3728] rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
        {/* Subtle Earthen decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D6C2B0]/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
      </section>

      {/* Unit Selection Bar */}
      <section className="space-y-4">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {Object.values(CURRICULUM).map((unit) => (
            <button
              key={unit.id}
              onClick={() => setActiveUnitId(unit.id)}
              disabled={unit.status === 'locked'}
              className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border shadow-sm whitespace-nowrap flex items-center gap-2
                ${activeUnitId === unit.id 
                  ? 'bg-[#4A3728] text-[#FDFBF7] border-[#4A3728] shadow-lg shadow-[#4A3728]/20 scale-105' 
                  : unit.status === 'locked'
                  ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-60'
                  : 'bg-[#FDFBF7] text-[#8C7B6E] border-[#D6C2B0]/50 hover:border-[#8C7B6E]'}`}
            >
              {unit.status === 'locked' && <i className="fa-solid fa-lock text-[10px]"></i>}
              Unit {unit.id}: {unit.title}
            </button>
          ))}
        </div>
      </section>

      {/* Skills Mastery Breakdown Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-black text-[#4A3728]">
            {activeUnitId === 1 ? 'Generation Gap' : activeUnitId === 2 ? 'Vietnam & ASEAN' : activeUnitId === 3 ? 'Global Warming' : 'World Heritage'} Mastery
          </h3>
          <span className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest">Target: Grade 11 Advanced</span>
        </div>

        {/* Special Challenge Card for Unit 1 */}
        {activeUnitId === 1 && isEnrolledUnit && (
          <div 
            onClick={() => onNavigate('practice_test')}
            className="p-8 rounded-[2.5rem] bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] border-4 border-blue-400/30 shadow-2xl mb-8 relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-all"
          >
             <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform text-blue-300">
                <Zap size={120} fill="currentColor" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                   <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                      Special Mission
                   </div>
                </div>
                <h4 className="text-4xl font-black text-white italic tracking-tighter mb-2 uppercase">Unit 1 Challenge: Gap Bridger</h4>
                <p className="text-blue-100 text-sm font-medium italic max-w-xl">Master 40 comprehensive questions to prove your mastery of Family Life, Modals, and Cleft Sentences.</p>
                
                <div className="mt-8 flex items-center space-x-4">
                   <div className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest group-hover:bg-blue-400 group-hover:text-slate-950 transition-colors shadow-lg flex items-center gap-2">
                      Start Final Assessment
                      <ChevronRight size={16} />
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Special Challenge Card for Unit 2 */}
        {activeUnitId === 2 && isEnrolledUnit && (
          <div 
            onClick={() => onNavigate('practice_test')}
            className="p-8 rounded-[2.5rem] bg-gradient-to-r from-[#064e3b] to-[#065f46] border-4 border-emerald-400/30 shadow-2xl mb-8 relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-all"
          >
             <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform text-emerald-300">
                <Zap size={120} fill="currentColor" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                   <div className="bg-emerald-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                      Cultural Mission
                   </div>
                </div>
                <h4 className="text-4xl font-black text-white italic tracking-tighter mb-2 uppercase">Unit 2 Challenge: ASEAN Explorer</h4>
                <p className="text-emerald-100 text-sm font-medium italic max-w-xl">Explore the heritage of Vietnam and ASEAN with 40 advanced questions on history, culture, and grammar.</p>
                
                <div className="mt-8 flex items-center space-x-4">
                   <div className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest group-hover:bg-emerald-400 group-hover:text-slate-950 transition-colors shadow-lg flex items-center gap-2">
                      Start Final Assessment
                      <ChevronRight size={16} />
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Special Challenge Card for Unit 3 */}
        {activeUnitId === 3 && isEnrolledUnit && (
          <div 
            onClick={() => onNavigate('practice_test')}
            className="p-8 rounded-[2.5rem] bg-gradient-to-r from-[#2d1f18] to-[#3E2723] border-4 border-[#A0522D]/30 shadow-2xl mb-8 relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-all"
          >
             <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform">
                <Zap size={120} className="text-[#A0522D]" fill="currentColor" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                   <div className="bg-[#A0522D] text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                      Special Mission
                   </div>
                </div>
                <h4 className="text-4xl font-black text-white italic tracking-tighter mb-2 uppercase">Unit 3 Challenge: Eco-Warrior</h4>
                <p className="text-[#D6C2B0] text-sm font-medium italic max-w-xl">Complete 40 comprehensive questions to prove your mastery of Global Warming and Ecological Systems.</p>
                
                <div className="mt-8 flex items-center space-x-4">
                   <div className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest group-hover:bg-emerald-400 group-hover:text-slate-950 transition-colors shadow-lg flex items-center gap-2">
                      Start Final Assessment
                      <ChevronRight size={16} />
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Special Challenge Card for Unit 4 */}
        {activeUnitId === 4 && isEnrolledUnit && (
          <div 
            onClick={() => onNavigate('practice_test')}
            className="p-8 rounded-[2.5rem] bg-gradient-to-r from-[#1a2c38] to-[#243447] border-4 border-cyan-500/30 shadow-2xl mb-8 relative overflow-hidden group cursor-pointer hover:scale-[1.01] transition-all"
          >
             <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform text-cyan-400">
                <Zap size={120} fill="currentColor" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                   <div className="bg-cyan-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                      Elite Challenge
                   </div>
                </div>
                <h4 className="text-4xl font-black text-white italic tracking-tighter mb-2 uppercase">Unit 4 Challenge: Heritage Keeper</h4>
                <p className="text-cyan-100 text-sm font-medium italic max-w-xl">Defend our world's wonders by answering 40 high-level questions about culture and preservation.</p>
                
                <div className="mt-8 flex items-center space-x-4">
                   <div className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors shadow-lg flex items-center gap-2">
                      Start Final Assessment
                      <ChevronRight size={16} />
                   </div>
                </div>
             </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill) => {
            const val = isEnrolledUnit 
              ? (stats.progress[skill.key as keyof typeof stats.progress] || 0)
              : (currentUnitData.progress[skill.key] || 0);
            
            return (
              <div 
                key={skill.key} 
                onClick={() => isEnrolledUnit && onNavigate(skill.key)}
                className={`relative overflow-hidden p-8 rounded-[2.5rem] ${skill.bg} ${skill.border} border-2 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group`}
              >
                {/* Large Watermark Icon */}
                <div className={`absolute -bottom-8 -right-8 ${skill.accent} opacity-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  {skill.watermark}
                </div>

                {/* Subtle Tooltip for 0% State */}
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full shadow-md ${skill.accent}`}>
                     {!isEnrolledUnit ? 'Switch Unit in Sidebar to Start' : val === 0 ? 'Click to start' : 'Continue learning'}
                   </span>
                </div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#4A3728]">
                        {skill.icon}
                      </div>
                      <div>
                        <h4 className={`text-lg font-black leading-tight ${skill.accent}`}>
                          {skill.label} <span className="text-sm font-medium opacity-60">({skill.vietnamese})</span>
                        </h4>
                        <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest">Skill Proficiency</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 space-y-4">
                    <div className="flex justify-between items-end">
                      <p className="text-xs font-bold text-[#8C7B6E] italic">
                        Unit {currentUnitData.id}: {currentUnitData.title}
                      </p>
                      <span className={`text-4xl font-black ${skill.accent}`}>{val}%</span>
                    </div>
                    
                    <div className="w-full bg-white/50 h-4 rounded-full overflow-hidden border border-[#D6C2B0]/30 p-1">
                      <div 
                        className={`h-full ${skill.barBg} rounded-full transition-all duration-1000 ease-out ${val === 0 ? 'opacity-0' : 'opacity-100'}`} 
                        style={{ width: `${val}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer Credit */}
      <footer className="text-center py-8 opacity-60">
        <p className="text-[10px] text-[#8C7B6E] uppercase tracking-[0.3em] font-black">
          System Core v5.1 • Vietnam & ASEAN Curriculum Update
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
