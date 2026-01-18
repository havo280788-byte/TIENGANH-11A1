
import React from 'react';
import { RankingData, RankingStudent } from '../types';
// Fixed: Added missing ArrowLeft import
import { Trophy, Medal, TrendingUp, TrendingDown, Minus, User, Award, Crown, ArrowLeft } from 'lucide-react';

interface ClassRankingProps {
  rankingData: RankingData;
  onReturn: () => void;
}

const ClassRanking: React.FC<ClassRankingProps> = ({ rankingData, onReturn }) => {
  const { user_performance, top_students, nearby_competitors, unit_context } = rankingData;

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="text-emerald-500" size={16} />;
      case 'down': return <TrendingDown className="text-rose-500" size={16} />;
      default: return <Minus className="text-slate-400" size={16} />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-amber-400 text-amber-950 shadow-amber-200';
      case 2: return 'bg-slate-300 text-slate-800 shadow-slate-200';
      case 3: return 'bg-orange-400 text-orange-950 shadow-orange-200';
      default: return 'bg-slate-100 text-slate-500';
    }
  };

  const RankIcon = ({ rank }: { rank: number }) => {
    if (rank <= 3) return <Crown size={14} />;
    return <span className="text-[10px] font-black">{rank}</span>;
  };

  return (
    <div className="animate-fadeIn space-y-8 pb-20">
      {/* Header Summary */}
      <section className="bg-gradient-to-br from-[#4A3728] to-[#2d1f18] rounded-[2.5rem] p-8 md:p-10 shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Trophy size={160} />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-amber-500/30 p-1">
              <img 
                src={user_performance.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user_performance.student_name}`} 
                alt="Profile" 
                className="w-full h-full rounded-full bg-white/10"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-amber-500 text-[#4A3728] w-10 h-10 rounded-2xl flex items-center justify-center font-black shadow-lg border-2 border-white">
              #{user_performance.current_rank}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.4em] mb-1">{unit_context}</p>
              <h2 className="text-3xl font-black italic tracking-tighter uppercase">{user_performance.student_name}</h2>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Class Rank</p>
                 <div className="flex items-center gap-2">
                    <span className="text-xl font-black">{user_performance.current_rank} / {user_performance.total_students}</span>
                    {getTrendIcon(user_performance.trend)}
                 </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Score</p>
                 <span className="text-xl font-black">{user_performance.total_score} XP</span>
              </div>
              <div className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl">
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Unit Progress</p>
                 <span className="text-xl font-black">{user_performance.progress_percentage}%</span>
              </div>
            </div>

            <p className="text-sm font-medium italic text-[#D6C2B0] bg-white/5 px-6 py-3 rounded-2xl inline-block border border-white/5">
              "{user_performance.message}"
            </p>
          </div>
        </div>
      </section>

      {/* Main Board Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Hall of Fame (Top 3) */}
        <section className="lg:col-span-1 space-y-6">
          <div className="flex items-center space-x-3 mb-2">
             <Crown className="text-amber-500" size={20} />
             <h3 className="text-xl font-black text-[#4A3728] uppercase tracking-tighter italic">Hall of Fame</h3>
          </div>

          <div className="space-y-4">
            {top_students.map((student) => (
              <div 
                key={student.rank}
                className="bg-white p-6 rounded-[2rem] shadow-xl border border-[#D6C2B0]/30 relative overflow-hidden group hover:scale-[1.02] transition-all"
              >
                <div className={`absolute top-0 right-0 w-16 h-16 ${student.rank === 1 ? 'bg-amber-400' : student.rank === 2 ? 'bg-slate-200' : 'bg-orange-300'} opacity-10 rounded-bl-full`}></div>
                
                <div className="flex items-center gap-5">
                   <div className="relative">
                      <div className="w-16 h-16 rounded-3xl bg-slate-50 border-2 border-[#D6C2B0]/20 flex items-center justify-center overflow-hidden">
                        <img src={student.avatar_url} alt={student.name} />
                      </div>
                      <div className={`absolute -top-2 -left-2 w-8 h-8 rounded-xl flex items-center justify-center shadow-lg ${getRankColor(student.rank)}`}>
                        <RankIcon rank={student.rank} />
                      </div>
                   </div>

                   <div className="flex-1 space-y-1">
                      <p className="text-sm font-black text-[#4A3728]">{student.name}</p>
                      <p className="text-xs font-bold text-amber-600 italic">{student.score} XP</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                         {student.badges?.map((badge, idx) => (
                           <span key={idx} className="bg-emerald-50 text-emerald-700 text-[8px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-100">{badge}</span>
                         ))}
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Leaderboard Neighborhood */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
             <div className="flex items-center space-x-3">
                <Medal className="text-cyan-500" size={20} />
                <h3 className="text-xl font-black text-[#4A3728] uppercase tracking-tighter italic">Class Standings</h3>
             </div>
             <span className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest">Neighborhood View</span>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-[#D6C2B0]/30 overflow-hidden">
             <div className="grid grid-cols-12 px-8 py-5 bg-[#FDFBF7] border-b border-[#D6C2B0]/30">
                <div className="col-span-1 text-[10px] font-black text-[#8C7B6E] uppercase">Rank</div>
                <div className="col-span-7 text-[10px] font-black text-[#8C7B6E] uppercase">Student</div>
                <div className="col-span-4 text-right text-[10px] font-black text-[#8C7B6E] uppercase">Score</div>
             </div>

             <div className="divide-y divide-slate-100">
                {nearby_competitors.map((student) => (
                  <div 
                    key={student.rank}
                    className={`grid grid-cols-12 items-center px-8 py-6 transition-colors ${student.highlight ? 'bg-amber-50/50' : 'hover:bg-slate-50'}`}
                  >
                     <div className="col-span-1">
                        <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black ${student.rank <= 3 ? getRankColor(student.rank) : 'text-slate-400 bg-slate-50'}`}>
                           {student.rank}
                        </span>
                     </div>

                     <div className="col-span-7 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden flex-shrink-0">
                           <img src={student.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`} alt={student.name} />
                        </div>
                        <div>
                           <p className={`text-sm font-black ${student.is_current_user ? 'text-amber-700' : 'text-[#4A3728]'}`}>
                             {student.name}
                             {student.is_current_user && <span className="ml-2 text-[9px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full uppercase">You</span>}
                           </p>
                           <div className="flex items-center gap-2">
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Student ID: ...{student.rank}</span>
                           </div>
                        </div>
                     </div>

                     <div className="col-span-4 text-right">
                        <div className="inline-flex flex-col items-end">
                           <span className="text-base font-black text-[#4A3728] tabular-nums">{student.score.toLocaleString()} XP</span>
                           {student.highlight && <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest animate-pulse">Master Grade</span>}
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Footnote */}
          <div className="bg-[#ECF1F6] p-6 rounded-[2rem] border border-[#DAE3ED] flex items-start gap-4">
             <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-500 shrink-0">
                <Award size={20} />
             </div>
             <div>
                <p className="text-xs font-black text-blue-900 uppercase tracking-widest mb-1">Rankings Update Daily</p>
                <p className="text-xs text-blue-700/70 font-medium italic">Complete more modules and challenges to climb the leaderboard! Every XP counts towards your final semester grade.</p>
             </div>
          </div>
        </section>
      </div>

      <div className="flex justify-center">
         <button 
           onClick={onReturn}
           className="px-10 py-5 bg-[#4A3728] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] shadow-xl hover:bg-black transition-all flex items-center gap-3 border-b-8 border-black active:translate-y-1 active:border-b-0"
         >
           <ArrowLeft size={16} />
           <span>Return to Hub</span>
         </button>
      </div>
    </div>
  );
};

export default ClassRanking;
