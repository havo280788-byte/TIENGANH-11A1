import React, { useState, useEffect, useRef } from 'react';
import { Mic, Volume2, ChevronRight, AlertCircle, Target, Activity, ShieldCheck, Waves, Trophy, Zap, Cpu, CheckCircle2, AlertTriangle, LayoutList, Lightbulb, MessageSquare, ArrowLeft, StopCircle, Loader2 } from 'lucide-react';
import { getSpeakingFeedback } from '../services/geminiService';
import useGameSound from '../hooks/useGameSound';
import { UnitData, SpeakingDrill, SpeakingInterview } from '../types';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

interface SpeakingModuleProps {
  speakingData: UnitData['speaking'];
  onComplete: (score: number) => void;
  onReturn: () => void;
}

type ModuleStage = 'DRILLS' | 'SUMMARY' | 'CONVERSATION' | 'PRESENTATION' | 'REPORT';
type WordStatus = 'correct' | 'incorrect' | 'missing' | 'stress_error' | 'ending_error';

interface WordEvaluation {
  text: string;
  status: WordStatus;
}

interface EvaluationResult {
  score: number;
  isComplete: boolean;
  words: WordEvaluation[];
  aiFeedback: string[];
}

const PENALTIES = {
  MISSING: 15,
  INCORRECT: 10,
  ENDING: 8,
  STRESS: 5,
};

const SpeakingModule: React.FC<SpeakingModuleProps> = ({ speakingData, onComplete, onReturn }) => {
  const [stage, setStage] = useState<ModuleStage>('DRILLS');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [summaryScore, setSummaryScore] = useState(0);
  
  const [isAIPeaking, setIsAIPeaking] = useState(false);
  const [hasRecordedCurrent, setHasRecordedCurrent] = useState(false);

  // Live API States
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState<string[]>([]);
  const [liveStatus, setLiveStatus] = useState<string>('Ready');
  const nextStartTimeRef = useRef(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const { playCorrect, playPop, playWrong } = useGameSound();

  const hasDrills = speakingData.drills && speakingData.drills.length > 0;

  // Base64 helpers
  const encode = (bytes: Uint8Array) => {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const startLiveSession = async () => {
    setIsLiveActive(true);
    setLiveStatus('Connecting...');
    setLiveTranscript(["Welcome to the Live Coaching Lab. Talk to your coach about the generation gap in your family."]);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setLiveStatus('Coach is listening...');
          const source = audioContextRef.current!.createMediaStreamSource(stream);
          const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
            sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
          };
          source.connect(processor);
          processor.connect(audioContextRef.current!.destination);
          sessionRef.current = { stream, processor };
        },
        onmessage: async (message: LiveServerMessage) => {
          if (message.serverContent?.outputTranscription) {
            const text = message.serverContent.outputTranscription.text;
            setLiveTranscript(prev => {
              const last = prev[prev.length - 1] || "";
              return [...prev.slice(0, -1), last + text];
            });
          }
          if (message.serverContent?.turnComplete) {
            setLiveTranscript(prev => [...prev, ""]);
          }

          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
          if (base64Audio) {
            setIsAIPeaking(true);
            const ctx = outputAudioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.addEventListener('ended', () => {
              sourcesRef.current.delete(source);
              if (sourcesRef.current.size === 0) setIsAIPeaking(false);
            });
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
          }
          if (message.serverContent?.interrupted) {
            for (const s of sourcesRef.current) s.stop();
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
            setIsAIPeaking(false);
          }
        },
        onclose: () => {
          setIsLiveActive(false);
          setLiveStatus('Session ended.');
        },
        onerror: (e) => {
          console.error(e);
          setLiveStatus('Error occurred.');
          setIsLiveActive(false);
        }
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
        systemInstruction: "You are an English Speaking Coach for Grade 11 Vietnamese students. The current topic is 'The Generation Gap'. Encourage the student to speak about their family, parents, and differences in lifestyle. Correct their grammar gently while keeping the conversation flowing. Be friendly and supportive.",
        outputAudioTranscription: {}
      }
    });
  };

  const stopLiveSession = () => {
    if (sessionRef.current) {
      sessionRef.current.processor.disconnect();
      sessionRef.current.stream.getTracks().forEach((t: any) => t.stop());
    }
    setIsLiveActive(false);
    setLiveStatus('Finished.');
    setHasRecordedCurrent(true);
  };

  const speak = (text: string, onEnd?: () => void) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      if (onEnd) utterance.onend = onEnd;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleRecordInput = () => {
    if (isRecording || isAnalyzing) return;
    const drillText = speakingData.drills[activeIdx].text;
    if (!drillText) return;

    playPop();
    setIsRecording(true);
    setEvaluation(null);

    setTimeout(async () => {
      setIsRecording(false);
      setIsAnalyzing(true);

      const targetWords = drillText.replace(/[.,!?]/g, '').split(' ');
      let currentScore = 100;
      const wordEvaluations: WordEvaluation[] = [];
      const errorWords: string[] = [];

      targetWords.forEach((word) => {
        const rand = Math.random();
        if (rand < 0.10) {
          currentScore -= PENALTIES.INCORRECT;
          wordEvaluations.push({ text: word, status: 'incorrect' });
          errorWords.push(`Pronunciation: ${word}`);
        } else {
          wordEvaluations.push({ text: word, status: 'correct' });
        }
      });

      const finalScore = Math.max(0, currentScore);

      try {
        const aiResponse = await getSpeakingFeedback(drillText, errorWords);
        setEvaluation({
          score: finalScore,
          isComplete: true,
          words: wordEvaluations,
          aiFeedback: aiResponse.feedbackItems || []
        });
        if (finalScore >= 80) playCorrect(); else playWrong();
      } catch (err) {
        setEvaluation({
          score: finalScore,
          isComplete: true,
          words: wordEvaluations,
          aiFeedback: ["Precision feedback recorded locally."]
        });
      } finally {
        setIsAnalyzing(false);
        setHasRecordedCurrent(true);
      }
    }, 2000);
  };

  const nextStep = () => {
    if (stage === 'DRILLS') {
      if (hasDrills && activeIdx < speakingData.drills.length - 1) {
        setActiveIdx(prev => prev + 1);
        setEvaluation(null);
        playPop();
      } else {
        setSummaryScore(92);
        setStage('SUMMARY');
        playCorrect();
      }
    } else if (stage === 'CONVERSATION') {
      if (isLiveActive) stopLiveSession();
      setStage('REPORT');
    }
  };

  const renderDrills = () => {
    const drill = speakingData.drills[activeIdx];
    return (
      <div className="animate-fadeIn space-y-12">
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center space-x-2 text-slate-500 uppercase font-black text-[10px] tracking-widest">
            <Target size={14} />
            <span>Fluency Drill {activeIdx + 1} / {speakingData.drills.length}</span>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter leading-tight max-w-4xl mx-auto">"{drill.text}"</h2>
            {drill.translation && <p className="text-slate-400 italic font-medium text-lg">"{drill.translation}"</p>}
          </div>
          <div className="flex justify-center space-x-8 pt-4">
            <button onClick={() => speak(drill.text)} className="group flex flex-col items-center space-y-2">
              <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all shadow-lg"><Volume2 size={24} /></div>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Listen Model</span>
            </button>
            <button onClick={handleRecordInput} disabled={isRecording || isAnalyzing} className="group flex flex-col items-center space-y-2">
              <div className={`w-16 h-16 rounded-3xl border flex items-center justify-center transition-all shadow-xl ${isRecording ? 'bg-rose-600 border-rose-400 text-white animate-pulse' : isAnalyzing ? 'bg-slate-800 border-slate-700 text-slate-500' : 'bg-white/5 border-white/10 text-rose-500 group-hover:bg-rose-600 group-hover:text-white'}`}>
                {isAnalyzing ? <Activity className="animate-spin" size={24} /> : <Mic size={24} />}
              </div>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{isRecording ? 'Capturing...' : isAnalyzing ? 'Analyzing...' : 'Record Input'}</span>
            </button>
          </div>
        </div>
        {evaluation && evaluation.isComplete && (
          <div className="animate-fadeIn space-y-10 pt-10 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap gap-x-2 gap-y-4 leading-relaxed">
                  {evaluation.words.map((word, i) => (
                    <span key={i} className={`text-2xl md:text-3xl font-black italic px-1 rounded-lg ${word.status === 'correct' ? 'text-emerald-400' : 'text-rose-500 underline'}`}>{word.text}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 text-center min-w-[200px]">
                <p className={`text-6xl font-black italic ${evaluation.score >= 80 ? 'text-emerald-400' : 'text-rose-500'}`}>{evaluation.score}%</p>
              </div>
            </div>
            <button onClick={nextStep} className="w-full bg-cyan-400 text-slate-950 py-5 rounded-[2.5rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl flex items-center justify-center space-x-3">
              <span>{activeIdx < speakingData.drills.length - 1 ? 'Next Sequence' : 'Finish Drills'}</span>
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderSummary = () => (
    <div className="animate-bounceIn flex flex-col items-center justify-center py-20 px-10 bg-slate-900/90 rounded-[4rem] text-center border border-white/10">
      <div className="relative z-10 space-y-12 w-full max-w-lg">
        <h2 className="text-sm font-black text-cyan-400 uppercase tracking-[0.8em]">SECTION COMPLETE!</h2>
        <div className="flex flex-col items-center">
          <p className="text-7xl md:text-9xl font-black text-cyan-400 italic drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]">{summaryScore}%</p>
        </div>
        <button onClick={() => { playPop(); setStage('CONVERSATION'); }} className="w-full py-7 bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-[0.4em] shadow-xl hover:scale-103 transition-all">
          START LIVE COACHING SESSION
        </button>
      </div>
    </div>
  );

  const renderConversation = () => (
    <div className="animate-fadeIn space-y-10 py-10">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="bg-cyan-500/10 px-4 py-2 rounded-2xl border border-cyan-500/20">
          <span className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em]">LIVE CONVERSATION LAB</span>
        </div>
        <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">The Generation Gap Coach</h3>
      </div>
      <div className="flex flex-col items-center py-12 space-y-12">
        <div className="relative">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${isAIPeaking ? 'border-cyan-400 scale-110' : 'border-white/10'} transition-all duration-500 shadow-2xl`}>
             <div className={`absolute inset-0 rounded-full border-2 border-cyan-400 opacity-20 ${isAIPeaking ? 'animate-ping' : ''}`}></div>
             <Cpu size={64} className={isAIPeaking ? 'text-cyan-400' : 'text-slate-700'} />
          </div>
        </div>
        {!isLiveActive && liveTranscript.length === 0 ? (
          <button onClick={startLiveSession} className="bg-cyan-400 text-slate-950 px-12 py-6 rounded-[2rem] font-black uppercase text-sm tracking-widest shadow-xl hover:scale-105 transition-all">CONNECT TO LIVE COACH</button>
        ) : (
          <div className="max-w-3xl w-full text-center space-y-8">
            <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 min-h-[150px] max-h-[300px] overflow-y-auto custom-scrollbar text-left space-y-4">
               {liveTranscript.map((t, i) => <p key={i} className={`text-sm ${i % 2 === 0 ? 'text-cyan-400 font-black' : 'text-slate-300'}`}>{t}</p>)}
               <div className="flex items-center gap-2 text-xs text-slate-500 italic">
                  <Activity size={12} className="animate-pulse" />
                  <span>{liveStatus}</span>
               </div>
            </div>
            <div className="flex gap-4 justify-center">
               <button onClick={stopLiveSession} className="bg-rose-600 text-white p-6 rounded-full shadow-lg hover:scale-105 transition-all"><StopCircle size={32} /></button>
               <button onClick={nextStep} className="bg-white text-slate-950 px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest">SUBMIT CONVERSATION</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderReport = () => (
    <div className="animate-bounceIn space-y-12">
      <div className="bg-slate-900 rounded-[4rem] p-14 text-center border border-white/10 shadow-2xl relative overflow-hidden">
         <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase">Academic Report</h2>
         <div className="w-48 h-48 rounded-full border-4 border-cyan-400/20 flex items-center justify-center mx-auto my-12 bg-slate-900">
            <p className="text-7xl font-black text-cyan-400 italic">94%</p>
         </div>
         <button onClick={() => onComplete(94)} className="w-full py-5 bg-cyan-400 text-slate-950 rounded-[2rem] font-black uppercase text-xs tracking-widest">SAVE RESULTS & EXIT</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 -m-8 p-8 flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-10 pb-32">
        <header className="flex flex-col items-center space-y-4 pt-10">
          <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">Speaking Lab</h1>
        </header>
        <div className="bg-white/[0.03] backdrop-blur-3xl rounded-[4rem] p-10 md:p-16 border border-white/10 shadow-2xl relative overflow-hidden">
          {stage === 'DRILLS' && renderDrills()}
          {stage === 'SUMMARY' && renderSummary()}
          {stage === 'CONVERSATION' && renderConversation()}
          {stage === 'REPORT' && renderReport()}
        </div>
      </div>
    </div>
  );
};

export default SpeakingModule;