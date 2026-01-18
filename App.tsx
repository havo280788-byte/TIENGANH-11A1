import React, { useState, useEffect, useMemo } from 'react';
import { ViewType, UserStats, UserAccount } from './types';
import { COURSE_DATA, UNIT1_PRACTICE_TEST, UNIT2_PRACTICE_TEST, UNIT3_PRACTICE_TEST, UNIT4_PRACTICE_TEST, UNIT_RANKING_DATA } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VocabularyModule from './components/VocabularyModule';
import GrammarModule from './components/GrammarModule';
import SpeakingModule from './components/SpeakingModule';
import WritingModule from './components/WritingModule';
import ReadingModule from './components/ReadingModule';
import ListeningModule from './components/ListeningModule';
import PracticeTest from './components/PracticeTest';
import ClassRanking from './components/ClassRanking';
import Auth from './components/Auth';
import ApiKeyModal from './components/ApiKeyModal';
import { Target, AlertTriangle, Key } from 'lucide-react';

const TOTAL_MODULES = 30;
const SCHOOL_BG_IMAGE = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop";
const STORAGE_KEY_PREFIX = 'ELITE_ENG_USER_DATA_V3';

const INITIAL_STATS = (username: string, name: string): UserStats => ({
  username,
  name,
  level: "Grade 11 - Intermediate",
  xp: 0,
  streak: 1,
  badges: [],
  lastVisit: new Date().toISOString(),
  selectedUnitId: COURSE_DATA[0].id,
  completedModules: 0,
  completedModuleIds: [],
  moduleProgress: {},
  progress: {
    vocabulary: 0,
    grammar: 0,
    speaking: 0,
    writing: 0,
    reading: 0,
    listening: 0
  }
});

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('elite_eng_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [stats, setStats] = useState<UserStats | null>(() => {
    const savedUser = localStorage.getItem('elite_eng_current_user');
    if (!savedUser) return null;
    const user = JSON.parse(savedUser);
    const savedStats = localStorage.getItem(`${STORAGE_KEY_PREFIX}_${user.username}`);
    return savedStats ? JSON.parse(savedStats) : INITIAL_STATS(user.username, user.name);
  });

  const hasApiKey = useMemo(() => {
    return !!localStorage.getItem('user_gemini_key') || !!process.env.API_KEY;
  }, []);

  // Tự động mở Modal nếu thiếu Key sau khi đăng nhập
  useEffect(() => {
    if (currentUser && !hasApiKey) {
      setIsSettingsOpen(true);
    }
  }, [currentUser, hasApiKey]);

  useEffect(() => {
    if (stats && currentUser) {
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_${currentUser.username}`, JSON.stringify(stats));
    }
  }, [stats, currentUser]);

  const handleLogin = (user: UserAccount) => {
    setCurrentUser(user);
    localStorage.setItem('elite_eng_current_user', JSON.stringify(user));
    const savedStats = localStorage.getItem(`${STORAGE_KEY_PREFIX}_${user.username}`);
    setStats(savedStats ? JSON.parse(savedStats) : INITIAL_STATS(user.username, user.name));
  };

  const currentUnit = useMemo(() => {
    const unitId = stats?.selectedUnitId || COURSE_DATA[0].id;
    return COURSE_DATA.find(u => u.id === unitId) || COURSE_DATA[0];
  }, [stats?.selectedUnitId]);

  const handleLogout = () => {
    setCurrentUser(null);
    setStats(null);
    localStorage.removeItem('elite_eng_current_user');
  };

  const handleResetProgress = () => {
    if (currentUser && window.confirm("Xóa toàn bộ tiến trình học tập?")) {
      const resetStats = INITIAL_STATS(currentUser.username, currentUser.name);
      setStats(resetStats);
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_${currentUser.username}`, JSON.stringify(resetStats));
      setActiveView('dashboard');
    }
  };

  const handleTaskCompletion = (moduleId: string, score: number) => {
    if (!stats) return;
    setStats(prev => {
      if (!prev) return null;
      const currentModule = prev.moduleProgress[moduleId] || { status: 'not_started', score: 0, attempts: 0 };
      const isNewCompletion = currentModule.status !== 'completed';
      const newScore = Math.max(currentModule.score, score);
      const newModuleProgress = { ...prev.moduleProgress, [moduleId]: { status: 'completed' as const, score: newScore, attempts: currentModule.attempts + 1 } };
      return { ...prev, xp: prev.xp + (isNewCompletion ? 50 : 10), completedModules: isNewCompletion ? prev.completedModules + 1 : prev.completedModules, moduleProgress: newModuleProgress };
    });
  };

  const updateProgressValue = (skill: keyof UserStats['progress'], amount: number) => {
    setStats(prev => prev ? ({ ...prev, progress: { ...prev.progress, [skill]: Math.min(100, prev.progress[skill] + amount) } }) : null);
  };

  if (!currentUser || !stats) return <Auth onLogin={handleLogin} />;

  const renderContent = () => {
    const vocabGameId = `${stats.selectedUnitId}_vocabulary_memory`;
    const grammarQuizId = `${stats.selectedUnitId}_grammar_quiz`;
    const speakingId = `${stats.selectedUnitId}_speaking`;
    const writingId = `${stats.selectedUnitId}_writing`;
    const readingId = `${stats.selectedUnitId}_reading`;
    const listeningId = `${stats.selectedUnitId}_listening`;

    switch (activeView) {
      case 'dashboard': return <Dashboard stats={stats} unitTitle={currentUnit.title} totalModules={TOTAL_MODULES} onNavigate={setActiveView} />;
      case 'vocabulary': return <VocabularyModule vocabData={currentUnit.vocab} progress={stats.moduleProgress} vocabGameId={vocabGameId} onGameComplete={(id, score) => { handleTaskCompletion(id, score); updateProgressValue('vocabulary', 10); }} onReturn={() => setActiveView('dashboard')} />;
      case 'grammar': return <GrammarModule grammarData={currentUnit.grammar} progress={stats.moduleProgress} quizId={grammarQuizId} unitId={stats.selectedUnitId} onComplete={(score) => { handleTaskCompletion(grammarQuizId, score); updateProgressValue('grammar', 20); }} onReturn={() => setActiveView('dashboard')} />;
      case 'listening': return currentUnit.listening ? <ListeningModule listeningData={currentUnit.listening} onComplete={(score) => { handleTaskCompletion(listeningId, score); updateProgressValue('listening', 20); }} onReturn={() => setActiveView('dashboard')} /> : null;
      case 'reading': return currentUnit.reading ? <ReadingModule readingData={currentUnit.reading} onComplete={(score) => { handleTaskCompletion(readingId, score); updateProgressValue('reading', 20); }} onReturn={() => setActiveView('dashboard')} /> : null;
      case 'speaking': return <SpeakingModule speakingData={currentUnit.speaking} onComplete={(score) => { handleTaskCompletion(speakingId, score); updateProgressValue('speaking', 20); }} onReturn={() => setActiveView('dashboard')} />;
      case 'writing': return <WritingModule writingData={currentUnit.writing} onComplete={(score) => { handleTaskCompletion(writingId, score); updateProgressValue('writing', 25); }} onReturn={() => setActiveView('dashboard')} />;
      case 'practice_test':
        const testData = stats.selectedUnitId === 'u4' ? UNIT4_PRACTICE_TEST : stats.selectedUnitId === 'u3' ? UNIT3_PRACTICE_TEST : stats.selectedUnitId === 'u2' ? UNIT2_PRACTICE_TEST : UNIT1_PRACTICE_TEST;
        return <PracticeTest testData={testData} onComplete={(score) => { handleTaskCompletion(testData.module_id, score); updateProgressValue('vocabulary', 5); updateProgressValue('grammar', 5); }} onReturn={() => setActiveView('dashboard')} />;
      case 'ranking': return <ClassRanking rankingData={UNIT_RANKING_DATA} onReturn={() => setActiveView('dashboard')} />;
      default: return <Dashboard stats={stats} unitTitle={currentUnit.title} totalModules={TOTAL_MODULES} onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${SCHOOL_BG_IMAGE})` }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8E0D5]/95 to-[#D6C2B0]/95 backdrop-blur-[2px] z-0"></div>
      <div className="relative z-10 flex flex-col md:flex-row min-h-screen">
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView} 
          selectedUnitId={stats.selectedUnitId} 
          onUnitChange={(uid) => { setStats(prev => prev ? ({ ...prev, selectedUnitId: uid }) : null); setActiveView('dashboard'); }} 
          user={currentUser} 
          onLogout={handleLogout} 
          onReset={handleResetProgress}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="animate-fadeIn" key={currentUnit.id}>
                <div className="flex items-center space-x-2 mb-1">
                   <Target size={14} className="text-[#A0522D]" />
                   <h1 className="text-xl font-black text-[#4A3728] uppercase tracking-tight">{activeView} Hub</h1>
                </div>
                <p className="text-[#8C7B6E] font-medium text-sm">Tran Hung Dao • {currentUnit.title}</p>
              </div>
              
              <div className="flex items-center space-x-4 w-full md:w-auto">
                <button 
                  onClick={() => setIsSettingsOpen(true)}
                  className={`px-4 py-2 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg transition-all ${hasApiKey ? 'bg-white/50 text-slate-700' : 'bg-rose-500 text-white animate-pulse'}`}
                >
                  <Key size={12} /> {hasApiKey ? 'Settings' : 'Lấy API key để sử dụng app'}
                </button>
                <div className="bg-[#4A3728]/5 text-[#4A3728] px-4 py-2 rounded-2xl font-black flex items-center shadow-sm border border-[#4A3728]/10 ml-auto md:ml-0">
                  <span className="w-5 h-5 rounded-lg bg-[#A0522D] text-white flex items-center justify-center text-[8px] mr-2">XP</span> {stats.xp}
                </div>
                <div className="w-10 h-10 rounded-2xl bg-[#4A3728] flex items-center justify-center text-white font-black shadow-lg border-2 border-white">{stats.name.charAt(0)}</div>
              </div>
            </header>
            {renderContent()}
          </div>
        </main>
      </div>
      
      <ApiKeyModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default App;