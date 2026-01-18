import React, { useState, useEffect, useMemo } from 'react';
import { PracticeTestData, PracticeTestQuestion, PracticeTestSection } from '../types';
import { Target, Timer, ChevronRight, CheckCircle2, AlertCircle, Volume2, Trophy, ArrowLeft, Headphones, Zap, ShieldCheck, Construction } from 'lucide-react';
import useGameSound from '../hooks/useGameSound';

interface PracticeTestProps {
  testData: PracticeTestData;
  onComplete: (score: number) => void;
  onReturn: () => void;
}

const PracticeTest: React.FC<PracticeTestProps> = ({ testData, onComplete, onReturn }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(testData.time_limit_minutes * 60);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const { playCorrect, playWrong, playPop } = useGameSound();

  // Flat list of questions for easy navigation
  const flatQuestions = useMemo(() => {
    return testData.sections.flatMap(s => s.questions) || [];
  }, [testData]);

  const currentQuestion = flatQuestions[currentQuestionIdx];

  // Find which section the current question belongs to
  const currentSection = useMemo(() => {
    if (flatQuestions.length === 0) return null;
    let count = 0;
    for (const section of testData.sections) {
      count += section.questions.length;
      if (currentQuestionIdx < count) return section;
    }
    return testData.sections[0];
  }, [currentQuestionIdx, testData, flatQuestions]);

  useEffect(() => {
    if (flatQuestions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [flatQuestions.length]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleOptionSelect = (option: string) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedOption(option);
    const isCorrect = option.toLowerCase() === currentQuestion.answer.toLowerCase();
    processResult(isCorrect, option);
  };

  const handleTypeSubmit = () => {
    if (isAnswered || !typedAnswer.trim() || !currentQuestion) return;
    const isCorrect = typedAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    processResult(isCorrect, typedAnswer.trim());
  };

  const processResult = (isCorrect: boolean, userValue: string) => {
    if (!currentQuestion) return;
    setIsAnswered(true);
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: userValue }));

    if (isCorrect) {
      playCorrect();
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      playWrong();
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < flatQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
      setTypedAnswer('');
      playPop();
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsFinished(true);
    const finalScore = flatQuestions.length > 0 ? Math.round((score / flatQuestions.length) * 100) : 0;
    onComplete(finalScore);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Guard for empty content
  if (flatQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 -m-4 md:-m-8 p-4 md:p-8 flex flex-col items-center justify-center animate-fadeIn">
        <div className="max-w-2xl w-full bg-slate-900 rounded-[3rem] border-4 border-amber-500/20 shadow-2xl p-12 text-center space-y-10">
          <div className="w-24 h-24 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Construction size={48} />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">Under Construction</h2>
            <p className="text-slate-400 font-medium italic text-lg leading-relaxed">
              "The academic sequence for {testData.unit_context} is currently being compiled. Please return to the unit hub and check back soon."
            </p>
          </div>
          <button 
            onClick={onReturn}
            className="w-full bg-amber-600 text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:bg-amber-500 transition-all flex items-center justify-center space-x-3 active:scale-95"
          >
            <ArrowLeft size={18} />
            <span>Return to Hub</span>
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / flatQuestions.length) * 100);
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 md:p-8 animate-bounceIn">
        <div className="max-w-2xl w-full bg-slate-900 rounded-[3rem] border-4 border-emerald-500/20 shadow-2xl p-12 text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
          
          <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
            <Trophy />
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Mission Accomplished</h2>
            <p className="text-slate-400 font-medium">Challenge Complete!</p>
          </div>

          <div className="flex justify-center items-center gap-12">
             <div className="text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Score</p>
                <p className="text-7xl font-black text-emerald-400 italic leading-none">{percentage}%</p>
             </div>
             <div className="h-16 w-px bg-slate-800"></div>
             <div className="text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Correct</p>
                <p className="text-5xl font-black text-white italic leading-none">{score}/{flatQuestions.length}</p>
             </div>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700">
             <p className="text-sm text-slate-300 italic font-medium leading-relaxed">
               {percentage >= 80 ? "Outstanding! You are a master of this unit." : 
                percentage >= 50 ? "Good work! You've grasped most of the concepts." : 
                "Keep studying! Review the course material to improve your grade."}
             </p>
          </div>

          <button 
            onClick={onReturn}
            className="w-full bg-emerald-500 text-slate-950 py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <ArrowLeft size={18} />
            <span>Return to Hub</span>
          </button>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestionIdx + 1) / flatQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-slate-950 -m-4 md:-m-8 p-4 md:p-8 flex flex-col">
      <div className="max-w-6xl mx-auto w-full space-y-8 flex-1 flex flex-col">
        {/* Header Navigation */}
        <header className="flex justify-between items-center bg-slate-900/50 backdrop-blur-xl border border-white/10 p-6 rounded-[2.5rem]">
           <div className="flex items-center gap-4">
              <button onClick={onReturn} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h3 className="text-xs font-black text-emerald-400 uppercase tracking-[0.3em] mb-1">{testData.title}</h3>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{currentSection?.section_name}</p>
              </div>
           </div>

           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                <Timer size={14} className={timeLeft < 300 ? 'text-rose-500 animate-pulse' : 'text-emerald-400'} />
                <span className={`text-sm font-mono font-black ${timeLeft < 300 ? 'text-rose-500' : 'text-white'}`}>{formatTime(timeLeft)}</span>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                <Target size={14} className="text-cyan-400" />
                <span className="text-sm font-black text-white italic">{score} XP</span>
              </div>
              {streak > 2 && (
                <div className="flex items-center gap-2 bg-orange-500/20 px-4 py-2 rounded-xl border border-orange-500/30 text-orange-500 animate-bounce">
                  <Zap size={14} fill="currentColor" />
                  <span className="text-xs font-black">X{streak} COMBO</span>
                </div>
              )}
           </div>
        </header>

        {/* Progress Bar */}
        <div className="space-y-2">
           <div className="flex justify-between px-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Progress</span>
              <span className="text-[10px] font-black text-white uppercase tracking-widest">{currentQuestionIdx + 1} / {flatQuestions.length}</span>
           </div>
           <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-0.5 border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                style={{ width: `${progress}%` }}
              ></div>
           </div>
        </div>

        {/* Question Area */}
        <main className="flex-1 flex flex-col justify-center py-4">
           <div className="bg-slate-900 border border-white/5 rounded-[4rem] p-8 md:p-16 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-center">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] -ml-32 -mb-32"></div>

              {/* Question Content */}
              <div className="relative z-10 space-y-12">
                <div className="text-center space-y-6">
                  {currentQuestion?.type === 'listening_spelling' ? (
                    <div className="flex flex-col items-center gap-8">
                       <div className="p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 mb-2">
                          <Headphones size={32} />
                       </div>
                       <button 
                         onClick={() => speak(currentQuestion.audio_placeholder || '')}
                         className="flex items-center gap-3 bg-white/5 hover:bg-emerald-500 hover:text-slate-950 transition-all px-8 py-4 rounded-2xl border border-white/10 group shadow-lg"
                       >
                         <Volume2 size={24} className="group-hover:animate-bounce" />
                         <span className="font-black uppercase text-xs tracking-widest">Listen to Word</span>
                       </button>
                       <p className="text-slate-400 italic font-medium">"{currentQuestion.hint}"</p>
                    </div>
                  ) : (
                    <>
                      {currentQuestion?.context && (
                        <p className="text-slate-500 italic font-medium text-lg leading-relaxed max-w-2xl mx-auto">
                          "{currentQuestion.context}"
                        </p>
                      )}
                      {currentQuestion?.root_word && (
                        <div className="bg-white/5 w-fit mx-auto px-6 py-1 rounded-full border border-white/10 mb-2">
                          <span className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em]">Root Word: {currentQuestion.root_word}</span>
                        </div>
                      )}
                      <h2 className="text-2xl md:text-4xl font-black text-white leading-tight italic tracking-tighter max-w-4xl mx-auto">
                        "{currentQuestion?.question}"
                      </h2>
                    </>
                  )}
                </div>

                {/* Interaction Part */}
                <div className="w-full max-w-3xl mx-auto">
                  {currentQuestion?.type === 'listening_spelling' ? (
                    <div className="flex flex-col md:flex-row gap-4">
                       <input 
                         type="text"
                         value={typedAnswer}
                         onChange={(e) => setTypedAnswer(e.target.value)}
                         disabled={isAnswered}
                         onKeyDown={(e) => e.key === 'Enter' && handleTypeSubmit()}
                         placeholder="Type the word you hear..."
                         className="flex-1 bg-white/5 border-2 border-white/10 rounded-[2rem] px-8 py-5 text-xl font-bold text-white outline-none focus:border-emerald-500/50 transition-all shadow-inner placeholder:text-slate-600"
                         autoFocus
                       />
                       <button 
                        onClick={handleTypeSubmit}
                        disabled={isAnswered || !typedAnswer.trim()}
                        className="bg-emerald-500 text-slate-950 px-10 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest disabled:opacity-30 transition-all shadow-xl hover:bg-emerald-400 active:scale-95"
                       >
                         Submit
                       </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {currentQuestion?.options?.map((opt, i) => {
                         const isCorrect = opt.toLowerCase() === currentQuestion.answer.toLowerCase();
                         const isSelected = selectedOption === opt;
                         
                         let styles = "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-emerald-500/30";
                         if (isAnswered) {
                            if (isCorrect) styles = "bg-emerald-900/30 border-emerald-500 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.2)]";
                            else if (isSelected) styles = "bg-rose-900/30 border-rose-500 text-rose-100";
                            else styles = "opacity-20 pointer-events-none grayscale";
                         }

                         return (
                           <button 
                             key={i}
                             disabled={isAnswered}
                             onClick={() => handleOptionSelect(opt)}
                             className={`p-6 rounded-[2.5rem] border-2 text-left transition-all flex items-center gap-5 group ${styles}`}
                           >
                             <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black border transition-all ${isAnswered && isCorrect ? 'bg-emerald-500 border-emerald-400 text-slate-900' : 'bg-black/20 border-white/10 text-emerald-400'}`}>
                               {String.fromCharCode(65 + i)}
                             </div>
                             <span className="font-bold text-sm flex-1">{opt}</span>
                           </button>
                         );
                       })}
                    </div>
                  )}
                </div>

                {/* Feedback Section */}
                {isAnswered && currentQuestion && (
                  <div className="animate-slideUp space-y-8 pt-8">
                    <div className="bg-white/5 border border-white/10 p-8 rounded-[3rem] shadow-inner relative group">
                       <div className="flex items-start gap-5">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${typedAnswer.toLowerCase() === currentQuestion.answer.toLowerCase() || selectedOption?.toLowerCase() === currentQuestion.answer.toLowerCase() ? 'bg-emerald-500 text-slate-900' : 'bg-rose-500 text-white'}`}>
                             {typedAnswer.toLowerCase() === currentQuestion.answer.toLowerCase() || selectedOption?.toLowerCase() === currentQuestion.answer.toLowerCase() ? <ShieldCheck /> : <AlertCircle />}
                          </div>
                          <div className="space-y-2 flex-1">
                             <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Analysis</p>
                             <p className="text-white font-medium italic text-lg leading-relaxed">"{currentQuestion.explanation}"</p>
                          </div>
                       </div>
                    </div>

                    <button 
                      onClick={nextQuestion}
                      className="w-full bg-white text-slate-950 py-6 rounded-[3rem] font-black uppercase text-xs tracking-[0.4em] shadow-2xl hover:scale-[1.01] transition-all flex items-center justify-center gap-4 active:scale-95 border-b-8 border-slate-300"
                    >
                      <span>{currentQuestionIdx < flatQuestions.length - 1 ? 'Continue Mission' : 'Finalize Challenge'}</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </div>
           </div>
        </main>

        <footer className="py-8 text-center border-t border-white/5">
           <div className="flex justify-center items-center gap-10 opacity-30">
              <div className="flex items-center gap-2"><Zap size={14} /><span className="text-[10px] font-black uppercase">Low Latency</span></div>
              <div className="flex items-center gap-2"><ShieldCheck size={14} /><span className="text-[10px] font-black uppercase">Anti-Cheat Active</span></div>
              <div className="flex items-center gap-2"><Target size={14} /><span className="text-[10px] font-black uppercase">Academic Core</span></div>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default PracticeTest;