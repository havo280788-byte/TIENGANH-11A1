
import React, { useState, useEffect, useMemo } from 'react';
import { UnitData, WritingFeedback, SentenceScrambleItem } from '../types';
import { getWritingFeedback } from '../services/geminiService';
import { PenTool, CheckCircle2, AlertCircle, Sparkles, ChevronRight, BarChart3, Feather, ArrowLeft, RefreshCcw, Puzzle, MousePointer2, XCircle } from 'lucide-react';
import useGameSound from '../hooks/useGameSound';

interface WritingModuleProps {
  writingData: UnitData['writing'];
  onComplete: (score: number) => void;
  onReturn: () => void;
}

type Stage = 'pre-writing' | 'drafting' | 'feedback';

const WritingModule: React.FC<WritingModuleProps> = ({ writingData, onComplete, onReturn }) => {
  const [stage, setStage] = useState<Stage>(writingData.preWriting ? 'pre-writing' : 'drafting');
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);

  // Pre-writing state
  const [currentPreIdx, setCurrentPreIdx] = useState(0);
  const [selectedWords, setSelectedWords] = useState<{ id: string, text: string }[]>([]);
  const [preStatus, setPreStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [preShake, setPreShake] = useState(false);

  const { playCorrect, playWrong, playPop } = useGameSound();

  const currentPreItem = useMemo(() => {
    return writingData.preWriting ? writingData.preWriting[currentPreIdx] : null;
  }, [writingData.preWriting, currentPreIdx]);

  // Ngân hàng từ: Chỉ hiển thị những từ chưa được chọn
  const bankWords = useMemo(() => {
    if (!currentPreItem) return [];
    const allWords = currentPreItem.scrambled.map((word, idx) => ({ id: `word-${currentPreIdx}-${idx}`, text: word }));
    return allWords.filter(w => !selectedWords.some(sw => sw.id === w.id));
  }, [currentPreItem, selectedWords, currentPreIdx]);

  useEffect(() => {
    setText('');
    setFeedback(null);
    setStage(writingData.preWriting ? 'pre-writing' : 'drafting');
    setCurrentPreIdx(0);
    setSelectedWords([]);
  }, [writingData]);

  useEffect(() => {
    const words = text.trim().split(/\s+/);
    setWordCount(text.trim() === '' ? 0 : words.length);
  }, [text]);

  const handleSelectWord = (wordObj: { id: string, text: string }) => {
    if (preStatus === 'correct') return;
    playPop();
    setSelectedWords([...selectedWords, wordObj]);
    setPreStatus('idle');
  };

  const handleDeselectWord = (idx: number) => {
    if (preStatus === 'correct') return;
    playPop();
    const newSelected = [...selectedWords];
    newSelected.splice(idx, 1);
    setSelectedWords(newSelected);
    setPreStatus('idle');
  };

  const checkPreAnswer = () => {
    if (!currentPreItem) return;
    const userSentence = selectedWords.map(sw => sw.text).join(' ');
    // Chuẩn hóa: Bỏ dấu câu, chuyển về chữ thường để so sánh linh hoạt
    const correct = currentPreItem.correct_sentence.replace(/[.!]/g, '').toLowerCase().trim();
    const user = userSentence.replace(/[.!]/g, '').toLowerCase().trim();

    if (user === correct) {
      playCorrect();
      setPreStatus('correct');
    } else {
      playWrong();
      setPreStatus('wrong');
      setPreShake(true);
      setTimeout(() => {
        setPreShake(false);
        setPreStatus('idle');
      }, 2500);
    }
  };

  const nextPreItem = () => {
    if (!writingData.preWriting) return;
    if (currentPreIdx < writingData.preWriting.length - 1) {
      setCurrentPreIdx(prev => prev + 1);
      setSelectedWords([]);
      setPreStatus('idle');
    } else {
      setStage('drafting');
    }
  };

  const handleCheck = async () => {
    if (wordCount < 10) {
      alert("Vui lòng viết ít nhất 10 từ để AI có thể đánh giá bài của bạn.");
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await getWritingFeedback(text, `Topic: ${writingData.topic}. Instruction: ${writingData.prompt}`);
      setFeedback(result);
      setStage('feedback');
      onComplete(Math.round(result.score * 10));
    } catch (error) {
      console.error("AI Analysis failed:", error);
      alert("Dịch vụ AI hiện đang bận. Vui lòng thử lại sau.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const CriterionBar = ({ label, score, color }: { label: string, score: number, color: string }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-end px-1">
        <p className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-widest">{label}</p>
        <p className="text-xs font-black text-[#4A3728]">{score.toFixed(1)} / 2.5</p>
      </div>
      <div className="w-full bg-[#D6C2B0]/20 h-2 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-1000 ease-out`} 
          style={{ width: `${(score / 2.5) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  const renderPreWriting = () => {
    if (!currentPreItem) return null;
    return (
      <div className={`animate-fadeIn space-y-10 ${preShake ? 'animate-shake' : ''}`}>
        <div className="bg-[#FDFBF7] p-8 md:p-10 rounded-[2.5rem] border-2 border-[#D6C2B0]/30 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 to-[#A0522D]"></div>
          <div className="flex justify-between items-start mb-8">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-[#A0522D]">
                <Puzzle size={16} />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Warm-up {currentPreIdx + 1}/{writingData.preWriting?.length}</span>
              </div>
              <h2 className="text-2xl font-black text-[#4A3728]">Sentence Scramble</h2>
            </div>
            <div className="bg-[#4A3728] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <MousePointer2 size={12} /> Tap words to assemble
            </div>
          </div>

          {/* Answer Zone */}
          <div className={`bg-white p-8 rounded-[2rem] border-2 border-dashed shadow-inner min-h-[140px] flex flex-wrap items-center justify-center gap-3 mb-10 transition-all ${
            preStatus === 'correct' ? 'border-emerald-200' : preStatus === 'wrong' ? 'border-rose-200' : 'border-[#D6C2B0]/50'
          }`}>
            {selectedWords.length === 0 ? (
              <p className="text-[#D6C2B0] font-bold italic opacity-60">Your sentence will appear here...</p>
            ) : (
              selectedWords.map((sw, i) => (
                <button 
                  key={sw.id} 
                  onClick={() => handleDeselectWord(i)}
                  disabled={preStatus === 'correct'}
                  className={`px-5 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-md border-2 animate-fadeIn ${
                    preStatus === 'correct' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 
                    preStatus === 'wrong' ? 'bg-rose-50 border-rose-500 text-rose-700' :
                    'bg-white border-[#D6C2B0] text-[#4A3728] hover:bg-rose-50 hover:border-rose-300 group'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {sw.text}
                    {preStatus !== 'correct' && <XCircle size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
                  </span>
                </button>
              ))
            )}
          </div>

          {/* Word Bank */}
          <div className="bg-[#4A3728]/5 p-8 rounded-[2rem] border border-[#D6C2B0]/20">
            <h4 className="text-[9px] font-black text-[#8C7B6E] uppercase tracking-widest mb-6 text-center">Word Bank</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {bankWords.map((bw) => (
                <button 
                  key={bw.id} 
                  onClick={() => handleSelectWord(bw)}
                  disabled={preStatus === 'correct'}
                  className="px-6 py-3.5 bg-[#4A3728] text-white rounded-2xl font-bold text-sm shadow-lg hover:bg-black hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-30 disabled:pointer-events-none"
                >
                  {bw.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feedback Area */}
        {preStatus === 'correct' ? (
          <div className="bg-[#e8f5e9] border-2 border-[#4caf50] p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl animate-bounceIn">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-[#00c853] text-white rounded-full flex items-center justify-center text-3xl shadow-lg shadow-emerald-200">
                 <CheckCircle2 size={32} />
              </div>
              <div className="space-y-1">
                 <h4 className="text-2xl font-black text-[#1b5e20] italic tracking-tighter">PERFECT!</h4>
                 <p className="text-[#2e7d32] font-bold italic leading-relaxed">"{currentPreItem.vietnamese_meaning}"</p>
              </div>
            </div>
            <button 
              onClick={nextPreItem}
              className="bg-[#00a152] text-white px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-emerald-700 transition-all flex items-center gap-3 border-b-4 border-emerald-900 active:border-b-0 active:translate-y-1"
            >
              <span>NEXT SENTENCE</span>
              <ChevronRight size={18} />
            </button>
          </div>
        ) : preStatus === 'wrong' ? (
          <div className="bg-rose-50 border-2 border-rose-500 p-6 rounded-[2rem] text-center animate-shake">
            <p className="text-rose-700 font-black flex items-center justify-center gap-3">
              <AlertCircle size={20} />
              <span>Incorrect order. Please try again!</span>
            </p>
          </div>
        ) : (
           <div className="flex flex-col items-center space-y-4">
              <button 
                onClick={checkPreAnswer}
                disabled={selectedWords.length === 0}
                className={`px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-xl transition-all border-b-8 active:border-b-0 active:translate-y-2 ${selectedWords.length === 0 ? 'bg-[#D6C2B0] text-[#8C7B6E] border-transparent' : 'bg-[#4A3728] text-white border-black hover:bg-black shadow-[#4A3728]/20'}`}
              >
                CHECK CONSTRUCTION
              </button>
              <button 
                onClick={() => setStage('drafting')}
                className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-[0.4em] hover:text-[#4A3728] transition-colors flex items-center gap-2"
              >
                Skip warm-up <RefreshCcw size={12} />
              </button>
           </div>
        )}
      </div>
    );
  };

  return (
    <div className="animate-fadeIn max-w-5xl mx-auto space-y-12 pb-24">
      {/* Header Info */}
      <section className="bg-[#FDFBF7] p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-[#4A3728]/5 border border-[#D6C2B0]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Feather size={120} className="text-[#A0522D]" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center space-x-3 mb-2">
            <span className="px-3 py-1 bg-[#A0522D]/10 text-[#A0522D] rounded-full text-[10px] font-black uppercase tracking-widest border border-[#A0522D]/20">
              {writingData.topic}
            </span>
          </div>
          <h2 className="text-3xl font-black text-[#4A3728] leading-tight max-w-2xl">
            {writingData.prompt}
          </h2>
          <p className="text-[#8C7B6E] font-medium max-w-xl italic">
            {stage === 'pre-writing' ? 'Master common sentence structures before writing your essay.' : 'Focus on lexical accuracy and coherent development of your ideas.'}
          </p>
        </div>
      </section>

      {stage === 'pre-writing' && renderPreWriting()}

      {stage === 'drafting' && (
        <section className="space-y-6 animate-fadeIn">
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-[#4A3728]/5 border border-[#D6C2B0]/30 overflow-hidden">
            <div className="flex items-center justify-between px-8 py-4 bg-[#FDFBF7] border-b border-[#D6C2B0]/30">
               <div className="flex items-center space-x-2">
                 <PenTool size={16} className="text-[#A0522D]" />
                 <span className="text-xs font-black text-[#4A3728] uppercase tracking-widest">Essay Editor</span>
               </div>
               <div className={`flex items-center space-x-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors ${wordCount < 120 ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
                 <span>{wordCount} Words</span>
               </div>
            </div>
            <textarea 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="Start drafting your essay here..." 
              className="w-full h-80 p-10 outline-none text-lg leading-relaxed text-[#4A3728] placeholder:text-[#D6C2B0] bg-[#FDFBF7]/50 resize-none font-medium"
            ></textarea>
          </div>

          <div className="flex justify-between items-center">
            <button 
              onClick={onReturn}
              className="px-8 py-4 text-[#8C7B6E] font-black text-xs uppercase tracking-widest hover:text-[#4A3728] transition-colors flex items-center space-x-2"
            >
              <ArrowLeft size={16} />
              <span>Back to Unit Hub</span>
            </button>
            <button 
              onClick={handleCheck} 
              disabled={isAnalyzing || text.length < 10} 
              className={`px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl transition-all flex items-center space-x-3 ${isAnalyzing ? 'bg-[#D6C2B0] text-[#8C7B6E] cursor-not-allowed' : 'bg-[#4A3728] text-white hover:bg-black hover:-translate-y-1 shadow-[#4A3728]/20'}`}
            >
              {isAnalyzing ? (
                <>
                  <Sparkles size={16} className="animate-pulse" />
                  <span>AI is grading...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <span>Submit for Evaluation</span>
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {stage === 'feedback' && feedback && (
        <section className="space-y-12 animate-fadeIn">
          {/* Main Score Board */}
          <div className="bg-[#4A3728] rounded-[2.5rem] p-10 md:p-14 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
               <div className="text-center md:text-left space-y-4 flex-1">
                 <h3 className="text-sm font-black text-[#D6C2B0] uppercase tracking-[0.4em]">Evaluation Result</h3>
                 <p className="text-4xl md:text-5xl font-black italic tracking-tighter leading-tight">
                   {feedback.score >= 8 ? "Impressive! Your essay is clear and sharp." : 
                    feedback.score >= 6 ? "Good job! You've mastered the key points." : "Keep going! Review the feedback below."}
                 </p>
               </div>

               <div className="relative flex items-center justify-center min-w-[200px]">
                  <div className="w-40 h-40 rounded-full border-8 border-white/10 flex flex-col items-center justify-center bg-black/20 shadow-inner">
                    <span className="text-5xl font-black italic">{feedback.score.toFixed(1)}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Out of 10</span>
                  </div>
               </div>
             </div>
          </div>

          {/* Rubric Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-10 rounded-[2.5rem] border border-[#D6C2B0]/30 shadow-xl shadow-[#4A3728]/5 space-y-8">
              <div className="flex items-center space-x-3 mb-2">
                <BarChart3 size={18} className="text-[#A0522D]" />
                <h4 className="text-sm font-black text-[#4A3728] uppercase tracking-widest">Performance Rubric</h4>
              </div>
              
              <div className="space-y-6">
                <CriterionBar label="Task Response" score={feedback.criteriaScores.taskResponse} color="bg-emerald-500" />
                <CriterionBar label="Coherence & Cohesion" score={feedback.criteriaScores.coherence} color="bg-amber-500" />
                <CriterionBar label="Lexical Resource" score={feedback.criteriaScores.vocabulary} color="bg-blue-500" />
                <CriterionBar label="Grammar Range" score={feedback.criteriaScores.grammar} color="bg-indigo-500" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-emerald-50/50 p-8 rounded-[2rem] border border-emerald-200/50 space-y-4">
                 <div className="flex items-center space-x-2 text-emerald-700">
                    <CheckCircle2 size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Strengths</span>
                 </div>
                 <ul className="space-y-2">
                    {feedback.positives.map((p, i) => (
                      <li key={i} className="text-xs font-bold text-emerald-800/80 leading-relaxed pl-4 border-l-2 border-emerald-300">
                        {p}
                      </li>
                    ))}
                 </ul>
              </div>

              <div className="bg-amber-50/50 p-8 rounded-[2rem] border border-amber-200/50 space-y-4">
                 <div className="flex items-center space-x-2 text-amber-700">
                    <AlertCircle size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Areas for growth</span>
                 </div>
                 <ul className="space-y-2">
                    {feedback.improvements.map((p, i) => (
                      <li key={i} className="text-xs font-bold text-amber-800/80 leading-relaxed pl-4 border-l-2 border-amber-300">
                        {p}
                      </li>
                    ))}
                 </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#FDFBF7] p-10 rounded-[2.5rem] border border-[#D6C2B0]/30 shadow-inner">
             <h4 className="text-[10px] font-black text-[#8C7B6E] uppercase tracking-[0.4em] mb-4">Detailed AI Analysis</h4>
             <p className="text-sm text-[#4A3728] font-medium leading-[2] italic">
               {feedback.detailedAnalysis}
             </p>
          </div>

          <div className="flex justify-center pt-8">
            <button 
              onClick={onReturn}
              className="px-16 py-6 bg-[#4A3728] text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-black transition-all flex items-center space-x-4 border-b-8 border-black active:scale-95"
            >
              <span>Session Complete</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default WritingModule;
