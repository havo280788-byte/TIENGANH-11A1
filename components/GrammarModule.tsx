import React, { useState, useEffect, useRef, useMemo } from 'react';
import { UnitData, ModuleProgress, GrammarChallengeQuestion } from '../types';
import useGameSound from '../hooks/useGameSound';
import GrammarSecretAdmirer from './GrammarSecretAdmirer';
import GrammarErrorCorrection from './GrammarErrorCorrection';
import { 
  UNIT1_ERROR_CORRECTION, 
  UNIT2_ERROR_CORRECTION,
  UNIT3_ERROR_CORRECTION,
  UNIT4_ERROR_CORRECTION,
  UNIT1_GRAMMAR_CHALLENGE, 
  UNIT2_GRAMMAR_CHALLENGE, 
  UNIT3_GRAMMAR_CHALLENGE, 
  UNIT4_GRAMMAR_CHALLENGE 
} from '../constants';
import { Target, Timer, ChevronRight, CheckCircle2, AlertCircle, Zap, ArrowLeft, Lightbulb, BookOpen, Construction } from 'lucide-react';

interface GrammarModuleProps {
  grammarData: UnitData['grammar'];
  progress: Record<string, ModuleProgress>;
  quizId: string;
  unitId: string;
  onComplete: (score: number) => void;
  onReturn: () => void;
}

const GrammarModule: React.FC<GrammarModuleProps> = ({ grammarData, progress, quizId, unitId, onComplete, onReturn }) => {
  const [view, setView] = useState<'study' | 'quiz' | 'game' | 'error_correction'>('study');
  const [questions, setQuestions] = useState<GrammarChallengeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timer, setTimer] = useState(20);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isWrong, setIsWrong] = useState(false);

  const { playCorrect, playWrong, playPop } = useGameSound();
  const timerRef = useRef<any>(null);

  const topicsData = useMemo(() => {
    if (unitId === 'u1' || grammarData.topic.includes("Present Tenses")) {
      return {
        main_title: "PRESENT TENSES & STATIVE VERBS",
        description: "Visual guide to Present Simple, Present Continuous, and Stative Verbs.",
        keys: ['simple', 'continuous', 'stative'] as const,
        content: {
          simple: {
            name: "PRESENT SIMPLE",
            usage: ["Daily habits & routines", "General truths & facts", "Timetables"],
            formula: ["(+) S + V(s/es)", "(-) S + don't/doesn't + V", "(?) Do/Does + S + V?"],
            signals: ["Every day", "Usually", "Always", "Often", "Never"]
          },
          continuous: {
            name: "PRESENT CONTINUOUS",
            usage: ["Action happening now", "Temporary situations", "Future arrangements"],
            formula: ["(+) S + am/is/are + V-ing", "(-) S + am/is/are not + V-ing", "(?) Am/Is/Are + S + V-ing?"],
            signals: ["Now", "At the moment", "Look!", "Listen!"]
          },
          stative: {
            name: "STATIVE VERBS",
            usage: ["Mental states & feelings", "Possession", "Senses"],
            formula: ["Note: Rarely used in -ing", "Ex: I know (not I'm knowing)"],
            signals: ["Know", "Like", "Believe", "Understand", "Want"]
          }
        }
      };
    } else if (grammarData.topic.includes("Past Tenses")) {
      return {
        main_title: "PAST CHRONICLES",
        description: "Navigating events across the timeline of history.",
        keys: ['past_simple', 'past_continuous', 'cleft'] as const,
        content: {
          past_simple: {
            name: "PAST SIMPLE",
            usage: ["Finished actions in the past", "Historical facts"],
            formula: ["S", "V2 / V-ed", "O"],
            signals: ["Yesterday", "Last week", "Ago"]
          },
          past_continuous: {
            name: "PAST CONTINUOUS",
            usage: ["Action at a specific time", "Interrupted actions"],
            formula: ["S", "Was / Were", "V-ing"],
            signals: ["At 9PM last night", "While"]
          },
          cleft: {
            name: "CLEFT SENTENCES",
            usage: ["Emphasis"],
            formula: ["It is/was", "Emphasized part", "That / Who"],
            signals: ["It was... that"]
          }
        }
      };
    } else if (grammarData.topic.includes("Present Perfect")) {
      return {
        main_title: "THE BRIDGE OF TIME",
        description: "Connecting past experiences with current consequences.",
        keys: ['present_perfect', 'signals', 'comparison'] as const,
        content: {
          present_perfect: {
            name: "THE PRESENT PERFECT",
            usage: [
              "Hành động bắt đầu trong quá khứ và còn tiếp diễn đến hiện tại.",
              "Hành động vừa mới xảy ra để lại kết quả ở hiện tại.",
              "Nói về kinh nghiệm hoặc trải nghiệm sống."
            ],
            formula: ["(+) S + have/has + V3/ed", "(-) S + haven't/hasn't + V3/ed", "(?) Have/Has + S + V3/ed?"],
            signals: ["just", "already", "yet", "ever", "never", "since", "for"]
          },
          signals: {
            name: "SIGNAL WORDS",
            isGrouped: true,
            groups: [
              {
                id: "sig_for_since",
                label: "FOR vs. SINCE",
                cards: [
                  { title: "USAGE", content: ["• For: Khoảng thời gian (Period)", "• Since: Mốc thời gian (Point)"] },
                  { title: "FORMULA", content: ["For + 2 years / a long time", "Since + 2010 / last week"] },
                  { title: "EXAMPLES", content: ["I have lived here for 10 years.", "She has known him since 2015."] }
                ]
              },
              {
                id: "sig_already_just_yet",
                label: "ALREADY / JUST / YET",
                cards: [
                  { title: "USAGE", content: ["• Already: Đã rồi", "• Just: Vừa mới", "• Yet: Chưa (Phủ định/Nghi vấn)"] },
                  { title: "POSITION", content: ["Have/Has + ALREADY/JUST + V3", "End of sentence (YET)"] },
                  { title: "EXAMPLES", content: ["I have just finished.", "Have you eaten yet?"] }
                ]
              },
              {
                id: "sig_ever_never",
                label: "EVER / NEVER",
                cards: [
                  { title: "USAGE", content: ["• Ever: Đã từng (Câu hỏi)", "• Never: Chưa từng (Phủ định)"] },
                  { title: "POSITION", content: ["Have/Has + EVER/NEVER + V3"] },
                  { title: "EXAMPLES", content: ["Have you ever been to Paris?", "I have never eaten sushi."] }
                ]
              }
            ]
          },
          comparison: {
            name: "VS. PAST SIMPLE",
            usage: [
              "QK Đơn: Hành động CÓ thời gian cụ thể trong quá khứ.",
              "HT Hoàn thành: Hành động KHÔNG có thời gian cụ thể hoặc còn kết quả.",
              "QK Đơn: Đã chấm dứt hoàn toàn.",
              "HT Hoàn thành: Có thể còn tiếp diễn."
            ],
            formula: ["QK: S + V2/ed", "HTHT: S + have/has + V3/ed"],
            signals: ["QK: yesterday, last night, ago", "HTHT: so far, recently, since, for"]
          }
        }
      };
    } else if (grammarData.topic.includes("Paired Conjunctions")) {
      return {
        main_title: "LOGICAL PAIRS",
        description: "Mastering complex sentence structures with paired conjunctions.",
        keys: ['paired_conj', 'subject_verb_agr', 'compound_nouns'] as const,
        content: {
          paired_conj: {
            name: "PAIRED CONJUNCTIONS",
            usage: [
              "Both... and: Cả A và B.",
              "Not only... but also: Không những A mà còn B.",
              "Either... or: Hoặc A hoặc B.",
              "Neither... nor: Không A cũng không B."
            ],
            formula: ["A and B must be same part of speech", "e.g., both adj and adj"],
            signals: ["both", "not only", "either", "neither"]
          },
          subject_verb_agr: {
            name: "SUBJECT-VERB AGREEMENT",
            usage: [
              "Both A and B: Luôn chia số nhiều.",
              "Not only... but also: Chia theo B (chủ ngữ 2).",
              "Either A or B: Chia theo B (chủ ngữ 2).",
              "Neither A nor B: Chia theo B (chủ ngữ 2)."
            ],
            formula: ["S1 and S2 -> V(plural)", "S1 or S2 -> V(follows S2)"],
            signals: ["Agreement Rule"]
          },
          compound_nouns: {
            name: "COMPOUND NOUNS",
            usage: [
              "Được tạo từ 2 hoặc nhiều từ ghép lại.",
              "Dấu nhấn thường ở âm tiết đầu tiên.",
              "Có thể là 1 từ, có gạch nối, hoặc 2 từ rời."
            ],
            formula: ["Noun + Noun", "Noun + Verb", "Adj + Noun"],
            signals: ["Lighthouse", "Tour guide", "Software"]
          }
        }
      };
    }
    return {
      main_title: "GRAMMAR FOUNDATION",
      description: "Building a solid base for advanced English proficiency.",
      keys: ['simple', 'continuous', 'stative'] as const,
      content: {
        simple: {
          name: "PRESENT SIMPLE",
          usage: ["Daily habits", "General truths"],
          formula: ["S", "V(s/es)", "O"],
          signals: ["Every day", "Usually"]
        },
        continuous: {
          name: "PRESENT CONTINUOUS",
          usage: ["Happening now"],
          formula: ["S", "Am/Is/Are", "V-ing"],
          signals: ["Now", "At the moment"]
        },
        stative: {
          name: "STATIVE VERBS",
          usage: ["Mental states"],
          formula: ["Note", "No -ing form"],
          signals: ["Know", "Like", "Believe"]
        }
      }
    };
  }, [grammarData.topic, unitId]);

  const [activeTopic, setActiveTopic] = useState<string>(topicsData.keys[0]);
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);

  useEffect(() => {
    initQuiz();
    setActiveTopic(topicsData.keys[0]);
  }, [grammarData, topicsData]);

  useEffect(() => {
    if (view === 'quiz' && !isAnswered && !gameOver && questions.length > 0) {
      timerRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            handleAnswer(-1);
            return 20;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [currentIndex, isAnswered, gameOver, questions, view]);

  const initQuiz = () => {
    const challengeMap: Record<string, any> = {
      u1: UNIT1_GRAMMAR_CHALLENGE,
      u2: UNIT2_GRAMMAR_CHALLENGE,
      u3: UNIT3_GRAMMAR_CHALLENGE,
      u4: UNIT4_GRAMMAR_CHALLENGE
    };

    let pool: GrammarChallengeQuestion[] = [];
    
    if (challengeMap[unitId]) {
      pool = [...challengeMap[unitId].questions];
    } else if (grammarData.questions && grammarData.questions.length > 0) {
      pool = grammarData.questions.map(q => ({
        id: q.id,
        type: 'multiple_choice',
        question: q.question,
        options: q.options,
        answer: q.options[q.correctIndex],
        explanation: q.explanation
      }));
    }
    
    setQuestions(pool);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setTimer(20);
    setSelectedOptionIdx(null);
    setSelectedPart(null);
    setIsAnswered(false);
    setGameOver(false);
  };

  const handleAnswer = (val: string | number) => {
    if (isAnswered || questions.length === 0) return;
    clearInterval(timerRef.current);
    setIsAnswered(true);

    const current = questions[currentIndex];
    let isCorrect = false;

    if (current.type === 'multiple_choice') {
      setSelectedOptionIdx(val as number);
      if (val === -1) {
        isCorrect = false;
      } else {
        isCorrect = current.options![val as number] === current.answer;
      }
    } else if (current.type === 'error_identification') {
      setSelectedPart(val as string);
      isCorrect = val === current.error_part;
    }

    if (isCorrect) {
      playCorrect();
      setScore(s => s + 100 + (streak * 10));
      setStreak(s => s + 1);
    } else {
      playWrong();
      setStreak(0);
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 500);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimer(20);
      setSelectedOptionIdx(null);
      setSelectedPart(null);
      setIsAnswered(false);
    } else {
      setGameOver(true);
      const totalPossible = questions.length * 110;
      onComplete(totalPossible > 0 ? Math.min(100, Math.round((score / totalPossible) * 100)) : 0);
    }
  };

  const renderQuestionContent = () => {
    const current = questions[currentIndex];
    if (!current) return (
      <div className="text-center py-20">
         <Construction size={48} className="text-amber-500 mx-auto mb-6" />
         <p className="text-[#FFF8E1] font-bold italic">Challenge sequence coming soon...</p>
      </div>
    );

    if (current.type === 'multiple_choice') {
      return (
        <div className="space-y-12">
          <h3 className="text-2xl md:text-3xl font-black text-[#FFF8E1] text-center italic leading-tight">
            "{current.question}"
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {current.options?.map((opt, i) => {
              let styles = "bg-[#4E342E] border-2 border-amber-900/30 text-amber-100/80 hover:bg-[#5D4037] hover:border-amber-700";
              if (isAnswered) {
                if (opt === current.answer) styles = "bg-green-900/40 border-green-500 text-green-100 shadow-[0_0_30px_rgba(34,197,94,0.3)] scale-[1.02]";
                else if (i === selectedOptionIdx) styles = "bg-rose-900/40 border-rose-500 text-rose-100 opacity-60";
                else styles = "opacity-20 grayscale pointer-events-none";
              }
              return (
                <button 
                  key={i} 
                  disabled={isAnswered} 
                  onClick={() => handleAnswer(i)} 
                  className={`p-6 rounded-[2.5rem] font-bold text-left transition-all relative flex items-center space-x-4 ${styles}`}
                >
                  <span className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-[10px] font-black border border-white/5">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="flex-1">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    } else {
      const parts = current.question.split(/(\[[A-D]\])/);
      const elements = parts.map((part, i) => {
        const match = part.match(/\[([A-D])\]/);
        if (match) {
          const letter = match[1];
          const isCorrect = letter === current.error_part;
          const isSelected = selectedPart === letter;
          
          let colorClass = "text-amber-500 border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10";
          if (isAnswered) {
            if (isCorrect) colorClass = "bg-emerald-500/20 text-emerald-400 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]";
            else if (isSelected) colorClass = "bg-rose-500/20 text-rose-400 border-rose-500";
            else colorClass = "text-slate-600 border-slate-800 opacity-30 pointer-events-none";
          }

          return (
            <button
              key={i}
              disabled={isAnswered}
              onClick={() => handleAnswer(letter)}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border-2 font-black text-xs transition-all mx-1 ${colorClass}`}
            >
              {letter}
            </button>
          );
        }
        return <span key={i}>{part}</span>;
      });

      return (
        <div className="space-y-12 text-center">
          <div className="text-xl md:text-3xl font-bold text-white leading-relaxed tracking-tight">
            {elements}
          </div>
          {!isAnswered && (
            <p className="mt-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Identify the part with a grammatical error</p>
          )}
        </div>
      );
    }
  };

  if (view === 'game') {
    return <GrammarSecretAdmirer 
      currentTopic={grammarData.topic}
      onReturn={() => setView('study')} 
      onComplete={(s) => { setView('study'); onComplete(s); }} 
    />;
  }

  if (view === 'error_correction') {
    const errorDataMap: Record<string, any> = {
      u1: UNIT1_ERROR_CORRECTION,
      u2: UNIT2_ERROR_CORRECTION,
      u3: UNIT3_ERROR_CORRECTION,
      u4: UNIT4_ERROR_CORRECTION
    };
    const errorData = errorDataMap[unitId] || UNIT1_ERROR_CORRECTION;
    return <GrammarErrorCorrection 
      data={errorData}
      onReturn={() => setView('study')}
      onComplete={(s) => { setView('study'); onComplete(s); }}
    />;
  }

  const activeTopicInfo = (topicsData.content as any)[activeTopic];

  return (
    <div className="min-h-screen bg-[#2d1f18] -m-4 md:-m-8 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-10 pb-32">
        <div className="flex bg-black/30 backdrop-blur-xl p-2 rounded-[2rem] w-fit mx-auto border border-white/5 shadow-2xl overflow-x-auto max-full">
          <button onClick={() => setView('study')} className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black transition-all whitespace-nowrap ${view === 'study' ? 'bg-amber-600 text-white shadow-lg' : 'text-amber-100/30'}`}>MIND MAP</button>
          <button onClick={() => setView('game')} className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black transition-all whitespace-nowrap ${view === 'game' ? 'bg-amber-600 text-white shadow-lg' : 'text-amber-100/30'}`}>SECRET STORY</button>
          {(unitId === 'u1' || unitId === 'u2' || unitId === 'u3' || unitId === 'u4') && (
            <button onClick={() => setView('error_correction')} className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black transition-all whitespace-nowrap ${view === 'error_correction' ? 'bg-amber-600 text-white shadow-lg' : 'text-amber-100/30'}`}>ERROR STREAM</button>
          )}
          <button onClick={() => { setView('quiz'); initQuiz(); }} className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black transition-all whitespace-nowrap ${view === 'quiz' ? 'bg-rose-800 text-white shadow-lg' : 'text-amber-100/30'}`}>CHALLENGE</button>
        </div>

        {view === 'study' ? (
          <div className="animate-fadeIn space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-amber-400 text-5xl font-black uppercase italic leading-tight drop-shadow-xl tracking-tighter">
                {topicsData.main_title}
              </h2>
              <div className="bg-amber-500/10 border border-amber-500/20 px-8 py-3 rounded-full inline-block">
                <p className="text-amber-200/60 text-[11px] font-bold uppercase tracking-[0.2em] flex items-center gap-2">
                  <BookOpen size={14} /> {topicsData.description}
                </p>
              </div>
            </div>
            
            <div className="flex justify-center flex-wrap gap-4">
               {topicsData.keys.map(t => (
                 <button key={t} onClick={() => { setActiveTopic(t); setActiveGroupIdx(0); }} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border-2 transition-all ${activeTopic === t ? 'bg-amber-500 text-amber-950 border-amber-400 shadow-lg scale-105' : 'bg-white/5 text-amber-100/40 border-white/5 hover:border-amber-100/20'}`}>
                   {(topicsData.content as any)[t].name}
                 </button>
               ))}
            </div>

            {activeTopicInfo.isGrouped ? (
              <div className="space-y-10">
                <div className="flex justify-center space-x-3">
                  {activeTopicInfo.groups.map((group: any, idx: number) => (
                    <button 
                      key={group.id} 
                      onClick={() => setActiveGroupIdx(idx)}
                      className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeGroupIdx === idx ? 'bg-amber-100 text-[#2d1f18]' : 'bg-white/5 text-amber-100/40 hover:text-amber-100'}`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn" key={activeGroupIdx}>
                  {activeTopicInfo.groups[activeGroupIdx].cards.map((card: any, i: number) => (
                    <div key={i} className="bg-[#3E2723] p-8 rounded-[2.5rem] border-2 border-amber-800/50 shadow-xl relative overflow-hidden group hover:border-amber-500 transition-colors">
                      <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-500/10 rounded-full blur-xl group-hover:bg-amber-500/20"></div>
                      <h4 className="text-amber-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4 border-b border-amber-500/20 pb-2">{card.title}</h4>
                      <ul className="space-y-3">
                        {card.content.map((item: string, j: number) => (
                          <li key={j} className="text-[#FFF8E1] text-sm font-medium leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#4E342E] p-8 rounded-[2.5rem] border-2 border-amber-700/50 shadow-lg relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-500/10 transition-colors"></div>
                   <h4 className="text-amber-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 border-b border-amber-500/10 pb-2">USAGE</h4>
                   <ul className="space-y-4 relative z-10">
                      {activeTopicInfo.usage.map((u: string, i: number) => (
                        <li key={i} className="text-[#FFF8E1] text-sm leading-relaxed flex items-start">
                          <span className="text-amber-500 mr-2 text-lg">•</span>
                          {u}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-[#4E342E] p-8 rounded-[2.5rem] border-2 border-amber-700/50 shadow-lg group">
                   <h4 className="text-amber-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 border-b border-amber-500/10 pb-2">FORMULA</h4>
                   <div className="space-y-3 relative z-10">
                      {activeTopicInfo.formula.map((p: string, i: number) => (
                        <div key={i} className="bg-amber-950 p-4 rounded-2xl border border-amber-800 text-amber-100 text-xs font-bold font-mono shadow-inner group-hover:border-amber-600 transition-colors">
                          {p}
                        </div>
                      ))}
                   </div>
                </div>
                <div className="bg-[#4E342E] p-8 rounded-[2.5rem] border-2 border-amber-700/50 shadow-lg group">
                   <h4 className="text-amber-400 font-black text-[10px] uppercase tracking-[0.4em] mb-6 border-b border-amber-500/10 pb-2">SIGNALS</h4>
                   <div className="flex flex-wrap gap-2 relative z-10">
                      {activeTopicInfo.signals.map((s: string, i: number) => (
                        <span key={i} className="bg-black/40 px-4 py-2 rounded-xl text-amber-200 text-[11px] font-black uppercase tracking-widest border border-amber-100/10 hover:bg-amber-900/30 transition-colors">
                          {s}
                        </span>
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={`relative bg-[#3E2723] p-10 md:p-16 rounded-[4rem] border-4 border-amber-900/50 shadow-2xl flex flex-col ${isWrong ? 'animate-shake' : ''}`}>
            {!gameOver ? (
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-center mb-12 bg-black/20 p-8 rounded-[3rem]">
                  <div className="text-center">
                    <p className="text-[10px] text-amber-400/50 font-black uppercase tracking-widest">XP POINTS</p>
                    <p className="text-5xl font-black text-amber-400 italic">{score}</p>
                  </div>
                  <div className={`text-4xl font-black italic ${timer < 5 ? 'text-rose-500' : 'text-amber-400'}`}>
                    {timer}s
                  </div>
                </div>
                
                {renderQuestionContent()}

                {isAnswered && questions[currentIndex] && (
                  <div className="mt-12 space-y-8 animate-fadeIn">
                    <div className="p-8 bg-amber-950/50 rounded-[2.5rem] text-[#FFF8E1] border border-amber-500/10 shadow-inner">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${streak > 0 ? 'bg-green-500 text-slate-900' : 'bg-rose-500 text-white'}`}>
                           {streak > 0 ? <CheckCircle2 /> : <AlertCircle />}
                        </div>
                        <div className="space-y-2">
                           <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Analysis</p>
                           <p className="text-lg italic font-medium leading-relaxed">
                              {questions[currentIndex].type === 'error_identification' && (
                                <>Error at part <span className="font-black text-white">[{questions[currentIndex].error_part}]</span>. Correction: <span className="font-black text-amber-400">{questions[currentIndex].correction}</span>. </>
                              )}
                              "{questions[currentIndex].explanation}"
                           </p>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={nextQuestion} 
                      className="w-full bg-amber-600 text-white py-6 rounded-[3rem] font-black uppercase tracking-[0.4em] text-sm shadow-2xl border-b-8 border-amber-800 hover:bg-amber-500 active:border-b-0 active:translate-y-1 transition-all"
                    >
                      {currentIndex === questions.length - 1 ? 'REVEAL MASTER SCORE' : 'PROCEED TO NEXT TEST ➝'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-20 animate-bounceIn space-y-10">
                <div className="w-24 h-24 bg-amber-500 text-amber-950 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-xl shadow-amber-500/20">
                  <i className="fa-solid fa-scroll"></i>
                </div>
                <h2 className="text-6xl font-black text-amber-400 uppercase tracking-tighter">SESSION CONCLUDED</h2>
                <div>
                  <p className="text-[10px] font-black text-amber-100/40 uppercase tracking-[0.6em] mb-2">Total Accumulated</p>
                  <p className="text-8xl font-black text-amber-400 italic drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">{score} XP</p>
                </div>
                <button onClick={onReturn} className="px-16 py-6 bg-amber-600 text-white rounded-[2.5rem] font-black uppercase tracking-[0.4em] text-sm shadow-2xl border-b-8 border-amber-900 active:border-b-0 active:translate-y-2 hover:bg-amber-500 transition-all">RETURN TO HUB</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GrammarModule;