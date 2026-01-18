import React, { useState, useEffect, useRef } from 'react';
import { ListeningData, ReadingTask } from '../types';
import { Headphones, Play, Pause, RotateCcw, CheckCircle2, AlertCircle, ChevronRight, ScrollText, ArrowLeft, Construction } from 'lucide-react';
import useGameSound from '../hooks/useGameSound';

interface ListeningModuleProps {
  listeningData: ListeningData;
  onComplete: (score: number) => void;
  onReturn: () => void;
}

const ListeningModule: React.FC<ListeningModuleProps> = ({ listeningData, onComplete, onReturn }) => {
  const [taskIndex, setTaskIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string | boolean>>({});
  const [isAnswered, setIsAnswered] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [progress, setProgress] = useState(0);

  const { playCorrect, playWrong, playPop } = useGameSound();
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const hasTasks = listeningData.tasks && listeningData.tasks.length > 0;
  const currentTask = hasTasks ? listeningData.tasks[taskIndex] : null;
  const totalQuestions = hasTasks ? listeningData.tasks.reduce((acc, task) => acc + task.questions.length, 0) : 0;

  // Simulation of audio progress
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return p + 0.5; // Simulate a ~20 second audio track
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlayback = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      playPop();
      setIsPlaying(true);
      // Actual synthesis for immersion
      const utterance = new SpeechSynthesisUtterance(listeningData.transcript.content);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onend = () => {
        setIsPlaying(false);
        setProgress(100);
      };
      synthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const resetPlayback = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setProgress(0);
  };

  const handleTFAnswer = (qId: number, answer: boolean) => {
    if (!currentTask || isAnswered[qId]) return;
    
    const question = currentTask.questions.find(q => q.id === qId);
    const isCorrect = answer === question?.answer;
    
    setUserAnswers(prev => ({ ...prev, [qId]: answer }));
    setIsAnswered(prev => ({ ...prev, [qId]: true }));
    
    if (isCorrect) {
      playCorrect();
      setScore(s => s + 1);
    } else {
      playWrong();
    }
  };

  const handleGapFill = (qId: number, value: string) => {
    if (!currentTask || isAnswered[qId]) return;
    
    const question = currentTask.questions.find(q => q.id === qId);
    const isCorrect = value.trim().toLowerCase() === (question?.answer as string).toLowerCase();
    
    setUserAnswers(prev => ({ ...prev, [qId]: value }));
    setIsAnswered(prev => ({ ...prev, [qId]: true }));
    
    if (isCorrect) {
      playCorrect();
      setScore(s => s + 1);
    } else {
      playWrong();
    }
  };

  const nextTask = () => {
    if (taskIndex < listeningData.tasks.length - 1) {
      setTaskIndex(prev => prev + 1);
      playPop();
    } else {
      setIsFinished(true);
      const finalScore = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
      onComplete(finalScore);
    }
  };

  // Guard for empty content
  if (!hasTasks) {
    return (
      <div className="animate-fadeIn space-y-10 pb-20 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-[3rem] border-4 border-blue-600/20 p-12 text-center shadow-2xl w-full">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <Construction size={40} />
          </div>
          <h2 className="text-3xl font-black text-[#4A3728] uppercase italic mb-4">Under Revision</h2>
          <p className="text-[#8C7B6E] font-medium italic text-lg leading-relaxed mb-10">
            "Aural training exercises for this sector are currently being updated to the latest curriculum standard."
          </p>
          <button 
            onClick={onReturn}
            className="w-full bg-[#4A3728] text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:bg-black transition-all flex items-center justify-center space-x-3"
          >
            <ArrowLeft size={18} />
            <span>Return to Hub</span>
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div className="animate-bounceIn flex flex-col items-center justify-center py-20 px-10 bg-white rounded-[4rem] border-4 border-[#4A3728]/20 shadow-2xl text-center max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl shadow-lg">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-4xl font-black text-[#4A3728] uppercase tracking-tighter italic mb-4">Listening Complete!</h2>
        <p className="text-[#8C7B6E] text-lg font-medium mb-10">Your comprehension skills are improving.</p>
        
        <div className="bg-[#FDFBF7] p-8 rounded-[2.5rem] border border-[#D6C2B0]/30 w-full mb-10">
          <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-[0.4em] mb-2">Comprehension Accuracy</p>
          <p className="text-7xl font-black text-blue-600 italic drop-shadow-md">{percentage}%</p>
        </div>

        <button 
          onClick={onReturn}
          className="w-full bg-[#4A3728] text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:bg-black transition-all flex items-center justify-center space-x-3"
        >
          <ArrowLeft size={18} />
          <span>Return to Hub</span>
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn space-y-10 pb-20 max-w-6xl mx-auto">
      {/* Module Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#FDFBF7] p-8 rounded-[3rem] border border-[#D6C2B0]/30 shadow-xl">
        <div className="flex items-center space-x-5">
           <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600">
              <Headphones size={28} />
           </div>
           <div>
              <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-[0.4em] mb-1">{listeningData.unit_context}</p>
              <h2 className="text-2xl font-black text-[#4A3728] tracking-tight">{listeningData.title}</h2>
           </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-center px-6 py-2 bg-white rounded-2xl border border-[#D6C2B0]/30 shadow-sm">
              <p className="text-[9px] font-black text-[#8C7B6E] uppercase tracking-widest">Progress</p>
              <p className="text-lg font-black text-[#4A3728] italic">{score} pts</p>
           </div>
           <button onClick={onReturn} className="p-4 rounded-2xl bg-white border border-[#D6C2B0]/30 text-[#8C7B6E] hover:text-[#4A3728] transition-colors shadow-sm">
              <ArrowLeft size={20} />
           </button>
        </div>
      </header>

      {/* Audio Player Card */}
      <section className="bg-[#4A3728] rounded-[3.5rem] p-10 md:p-14 text-white shadow-2xl relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none rotate-12 transition-transform group-hover:scale-110">
            <Headphones size={180} />
         </div>

         <div className="relative z-10 flex flex-col items-center space-y-10">
            <div className="text-center space-y-2">
               <p className="text-[10px] font-black text-blue-300 uppercase tracking-[0.6em]">Listening Experience</p>
               <h3 className="text-3xl font-black italic tracking-tighter uppercase">{listeningData.transcript.title}</h3>
            </div>

            <div className="flex items-center gap-8">
               <button 
                onClick={resetPlayback}
                className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
               >
                 <RotateCcw size={20} />
               </button>
               
               <button 
                onClick={togglePlayback}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-2xl ${isPlaying ? 'bg-rose-500 shadow-rose-500/30' : 'bg-white text-[#4A3728] shadow-white/20'}`}
               >
                 {isPlaying ? <Pause size={40} fill="currentColor" /> : <Play size={40} className="ml-2" fill="currentColor" />}
               </button>

               <button 
                onClick={() => setShowTranscript(!showTranscript)}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${showTranscript ? 'bg-blue-500 text-white' : 'bg-white/10'}`}
               >
                 <ScrollText size={20} />
               </button>
            </div>

            <div className="w-full max-w-2xl space-y-3">
               <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div 
                    className="h-full bg-blue-400 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(96,165,250,0.5)]"
                    style={{ width: `${progress}%` }}
                  ></div>
               </div>
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40 italic">
                  <span>0:00</span>
                  <span>{isPlaying ? 'Live Stream' : 'Ready'}</span>
                  <span>1:30</span>
               </div>
            </div>
         </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side: Transcript (Conditional) */}
        {showTranscript ? (
          <section className="bg-white rounded-[3rem] border-2 border-[#D6C2B0]/30 shadow-2xl p-10 space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-[#D6C2B0]/20 pb-4">
               <h4 className="text-sm font-black text-[#4A3728] uppercase tracking-widest">Transcript</h4>
               <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full">Supportive View Active</span>
            </div>
            <div className="prose prose-slate max-w-none">
              {listeningData.transcript.content.split('\n\n').map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#4A3728] font-medium italic">
                  {para}
                </p>
              ))}
            </div>
          </section>
        ) : (
          <section className="bg-blue-600 rounded-[3rem] shadow-2xl p-12 text-white flex flex-col justify-center items-center text-center space-y-6">
             <Headphones size={64} className="opacity-30" />
             <div className="space-y-2">
                <h4 className="text-xl font-black uppercase italic tracking-tighter">Listen mode active</h4>
                <p className="text-blue-100 text-sm font-medium">For maximum points, try to answer without reading the transcript first.</p>
             </div>
             <button 
               onClick={() => setShowTranscript(true)}
               className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
             >
               Need help? Reveal transcript
             </button>
          </section>
        )}

        {/* Right Side: Interactive Tasks */}
        <section className="space-y-8">
           <div className="bg-[#FDFBF7] rounded-[3rem] p-8 md:p-12 border-2 border-[#D6C2B0]/30 shadow-xl space-y-10">
              <div className="space-y-4">
                 <div className="flex items-center space-x-3">
                    <span className="bg-[#4A3728] text-white px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Task {taskIndex + 1}/{listeningData.tasks.length}</span>
                 </div>
                 <h4 className="text-2xl font-black text-[#4A3728] italic tracking-tighter uppercase leading-none">{currentTask?.instruction}</h4>
              </div>

              {currentTask?.type === 'true_false' && (
                <div className="space-y-8">
                   {currentTask.questions.map((q) => (
                     <div key={q.id} className="space-y-4 animate-fadeIn">
                        <div className="flex items-start space-x-4">
                           <span className="w-8 h-8 rounded-full bg-[#4A3728]/5 flex items-center justify-center shrink-0 text-xs font-black text-blue-600 border border-blue-500/10">{q.id}</span>
                           <p className="text-lg font-bold text-[#4A3728] leading-relaxed">{q.question}</p>
                        </div>
                        <div className="flex space-x-4 pl-12">
                           {['True', 'False'].map((label) => {
                             const val = label === 'True';
                             const isCorrect = q.answer === val;
                             const isSelected = userAnswers[q.id] === val;
                             
                             let btnClass = "bg-white border-[#D6C2B0]/50 text-[#8C7B6E] hover:border-blue-500 hover:text-blue-600";
                             if (isAnswered[q.id]) {
                                if (isSelected) {
                                   btnClass = isCorrect ? "bg-emerald-500 border-emerald-500 text-white shadow-lg" : "bg-rose-500 border-rose-500 text-white";
                                } else if (isCorrect) {
                                   btnClass = "bg-emerald-50 border-emerald-200 text-emerald-600 opacity-60";
                                } else {
                                   btnClass = "bg-slate-50 border-slate-100 text-slate-300 grayscale opacity-30";
                                }
                             }

                             return (
                               <button 
                                 key={label}
                                 disabled={isAnswered[q.id]}
                                 onClick={() => handleTFAnswer(q.id, val)}
                                 className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all ${btnClass}`}
                               >
                                 {label}
                               </button>
                             );
                           })}
                        </div>
                        {isAnswered[q.id] && (
                           <div className="pl-12 pt-1 animate-fadeIn">
                              <p className={`text-xs font-medium italic ${userAnswers[q.id] === q.answer ? 'text-emerald-600' : 'text-rose-500'}`}>
                                {q.explanation}
                              </p>
                           </div>
                        )}
                     </div>
                   ))}
                </div>
              )}

              {currentTask?.type === 'fill_in_blanks' && (
                <div className="space-y-10">
                   {currentTask.questions.map((q) => (
                     <div key={q.id} className="space-y-4 animate-fadeIn">
                        <div className="flex items-start space-x-4">
                           <span className="w-8 h-8 rounded-full bg-[#4A3728]/5 flex items-center justify-center shrink-0 text-xs font-black text-blue-600 border border-blue-500/10">{q.id}</span>
                           <div className="flex-1 space-y-4">
                              <p className="text-lg font-bold text-[#4A3728] leading-relaxed">
                                {q.sentence?.split('_______').map((part, i) => (
                                  <React.Fragment key={i}>
                                    {part}
                                    {i === 0 && (
                                      <span className="inline-block border-b-2 border-blue-500 min-w-[100px] mx-2 text-center text-blue-600">
                                        {isAnswered[q.id] ? (userAnswers[q.id] as string) : '_______'}
                                      </span>
                                    )}
                                  </React.Fragment>
                                ))}
                              </p>
                              
                              {!isAnswered[q.id] ? (
                                <div className="flex flex-col md:flex-row gap-3">
                                   <input 
                                     type="text"
                                     placeholder={`Hint: ${q.hint}`}
                                     className="bg-white border-2 border-[#D6C2B0]/30 rounded-2xl px-6 py-3 text-sm font-bold text-[#4A3728] outline-none focus:border-blue-500 shadow-inner transition-all w-full md:w-auto"
                                     onKeyDown={(e) => {
                                       if (e.key === 'Enter') handleGapFill(q.id, (e.target as HTMLInputElement).value);
                                     }}
                                   />
                                   <button 
                                     onClick={(e) => {
                                       const input = (e.currentTarget.previousSibling as HTMLInputElement);
                                       handleGapFill(q.id, input.value);
                                     }}
                                     className="bg-[#4A3728] text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg"
                                   >
                                     Verify
                                   </button>
                                </div>
                              ) : (
                                <div className={`p-4 rounded-2xl border-2 flex items-start space-x-3 ${ (userAnswers[q.id] as string).toLowerCase() === (q.answer as string).toLowerCase() ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100' }`}>
                                   <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${ (userAnswers[q.id] as string).toLowerCase() === (q.answer as string).toLowerCase() ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white' }`}>
                                      {(userAnswers[q.id] as string).toLowerCase() === (q.answer as string).toLowerCase() ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                                   </div>
                                   <div>
                                      <p className={`text-xs font-black uppercase tracking-widest mb-1 ${ (userAnswers[q.id] as string).toLowerCase() === (q.answer as string).toLowerCase() ? 'text-emerald-700' : 'text-rose-700' }`}>
                                        { (userAnswers[q.id] as string).toLowerCase() === (q.answer as string).toLowerCase() ? 'Spot on!' : 'Incorrect spelling' }
                                      </p>
                                      <p className="text-sm font-bold text-[#4A3728]">Correct: <span className="underline decoration-2 decoration-blue-500 underline-offset-4">{q.answer}</span></p>
                                   </div>
                                </div>
                              )}
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
              )}

              <button 
                onClick={nextTask}
                disabled={currentTask.questions.some(q => !isAnswered[q.id])}
                className={`w-full py-6 rounded-[2.5rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl transition-all flex items-center justify-center space-x-4 border-b-8 active:border-b-0 active:translate-y-2 ${currentTask.questions.every(q => isAnswered[q.id]) ? 'bg-blue-600 text-white border-blue-900 hover:bg-blue-700 shadow-blue-500/20' : 'bg-[#D6C2B0] text-[#8C7B6E] border-[#B8A696] opacity-50 cursor-not-allowed'}`}
              >
                <span>{taskIndex < listeningData.tasks.length - 1 ? 'Next Sequence' : 'Finalize Module'}</span>
                <ChevronRight size={18} />
              </button>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ListeningModule;