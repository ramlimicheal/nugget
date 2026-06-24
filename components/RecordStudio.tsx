import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Sparkles, ArrowRight, RotateCcw, Play, Check, Wand2, PenTool, Layout, BarChart3, ChevronLeft, Save, FileText } from 'lucide-react';
import { generateNuggetMetadata } from '../services/geminiService';
import { Category, Nugget, User } from '../types';

interface RecordStudioProps {
  currentUser: User;
  onPublish: (nugget: Nugget) => void;
}

type StudioMode = 'dashboard' | 'workstation';

export const RecordStudio: React.FC<RecordStudioProps> = ({ currentUser, onPublish }) => {
  const [mode, setMode] = useState<StudioMode>('dashboard');

  if (mode === 'dashboard') {
    return <StudioDashboard user={currentUser} onStartCreate={() => setMode('workstation')} />;
  }

  return <StudioWorkstation user={currentUser} onPublish={onPublish} onBack={() => setMode('dashboard')} />;
};

// ------------------------------------------------------------------
// 1. Studio Dashboard (The "Ideology" & Landing)
// ------------------------------------------------------------------
const StudioDashboard = ({ user, onStartCreate }: { user: User, onStartCreate: () => void }) => {
    return (
        <div className="pb-32 animate-in fade-in duration-500">
            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
                    Creator Studio
                </h1>
                <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl font-medium">
                    Your knowledge is valuable. Shape it into 5-minute nuggets and inspire the next generation of leaders.
                </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm">
                    <div className="flex items-center gap-3 mb-2 text-zinc-500 dark:text-zinc-400 font-bold text-xs uppercase tracking-widest">
                        <BarChart3 className="w-4 h-4" /> Total Impact
                    </div>
                    <div className="text-4xl font-black text-zinc-900 dark:text-white">{(user.followers * 12.5 / 1000).toFixed(1)}k</div>
                    <div className="text-sm text-zinc-500 mt-1">Minutes listened this month</div>
                </div>
                <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm">
                    <div className="flex items-center gap-3 mb-2 text-zinc-500 dark:text-zinc-400 font-bold text-xs uppercase tracking-widest">
                        <Layout className="w-4 h-4" /> Library
                    </div>
                    <div className="text-4xl font-black text-zinc-900 dark:text-white">12</div>
                    <div className="text-sm text-zinc-500 mt-1">Published Nuggets</div>
                </div>
                <div className="p-6 bg-gradient-to-br from-zinc-900 to-black text-white rounded-lg shadow-xl relative overflow-hidden group cursor-pointer" onClick={onStartCreate}>
                     <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                         <Mic className="w-32 h-32" />
                     </div>
                     <div className="relative z-10 h-full flex flex-col justify-between">
                        <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-zinc-400">
                            <Sparkles className="w-4 h-4 text-yellow-400" /> Start Creating
                        </div>
                        <div>
                            <div className="text-3xl font-black mb-1">New Nugget</div>
                            <div className="text-zinc-400 text-sm">Draft, Record, Publish.</div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm font-bold">
                            Enter Studio <ArrowRight className="w-4 h-4" />
                        </div>
                     </div>
                </div>
            </div>

            {/* Recent & Drafts */}
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">Recent Drafts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {[1, 2].map((i) => (
                    <div key={i} className="group p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer flex items-center justify-between">
                         <div>
                             <h4 className="font-bold text-zinc-900 dark:text-white text-lg mb-1 group-hover:underline">Untitled Draft {i}</h4>
                             <p className="text-xs text-zinc-500 font-mono">Edited 2h ago • 0:00 duration</p>
                         </div>
                         <button className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                             <PenTool className="w-4 h-4 text-zinc-400" />
                         </button>
                    </div>
                ))}
            </div>

            {/* Inspiration */}
            <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-lg p-8 border border-zinc-200 dark:border-zinc-800">
                 <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Creator Guide: The Perfect 5-Minute Structure</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <div>
                         <div className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Minute 0-1</div>
                         <h4 className="font-bold text-zinc-900 dark:text-white mb-2">The Hook</h4>
                         <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">State the problem clearly. "Have you ever felt ignored in a meeting? Here is why."</p>
                     </div>
                     <div>
                         <div className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Minute 1-4</div>
                         <h4 className="font-bold text-zinc-900 dark:text-white mb-2">The Insight</h4>
                         <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Share 3 specific, actionable steps. Avoid fluff. Give real-world examples.</p>
                     </div>
                     <div>
                         <div className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Minute 4-5</div>
                         <h4 className="font-bold text-zinc-900 dark:text-white mb-2">The Challenge</h4>
                         <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">Give the listener homework. "Tomorrow, I want you to try this exact phrase."</p>
                     </div>
                 </div>
            </div>
        </div>
    );
};


// ------------------------------------------------------------------
// 2. Studio Workstation (The Tool)
// ------------------------------------------------------------------
const StudioWorkstation = ({ user, onPublish, onBack }: { user: User, onPublish: (n: Nugget) => void, onBack: () => void }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    
    // Scripting State
    const [script, setScript] = useState('');
    
    // Metadata State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState<Category | ''>('');
    
    // AI State
    const [isGenerating, setIsGenerating] = useState(false);
    const [isEnhancing, setIsEnhancing] = useState(false);
    const [isEnhanced, setIsEnhanced] = useState(false);
    const [error, setError] = useState('');

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const timerRef = useRef<any>(null);
    const chunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        return () => {
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        clearInterval(timerRef.current);
        };
    }, [audioUrl]);

    const startRecording = async () => {
        try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
            setAudioBlob(blob);
            setAudioUrl(URL.createObjectURL(blob));
            stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        setIsRecording(true);
        setError('');
        setIsEnhanced(false);
        
        timerRef.current = setInterval(() => {
            setRecordingTime(prev => {
            if (prev >= 300) { // 5 min limit
                stopRecording();
                return 300;
            }
            return prev + 1;
            });
        }, 1000);

        } catch (err) {
        console.error(err);
        setError('Could not access microphone. Please check permissions.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
        clearInterval(timerRef.current);
        }
    };

    const handleEnhanceAudio = () => {
        if (!audioBlob) return;
        setIsEnhancing(true);
        setTimeout(() => {
            setIsEnhancing(false);
            setIsEnhanced(true);
        }, 2500);
    };

    const handleGenerateMetadata = async () => {
        if (!script) return;
        setIsGenerating(true);
        const result = await generateNuggetMetadata(script);
        if (result) {
        setTitle(result.title);
        setDescription(result.description);
        if (Object.values(Category).includes(result.category as Category)) {
            setCategory(result.category as Category);
        }
        }
        setIsGenerating(false);
    };

    const handlePublish = () => {
        if (!title || !description || !category || !audioBlob) {
        setError('Please complete all details and record audio.');
        return;
        }

        const newNugget: Nugget = {
        id: Date.now().toString(),
        title,
        description,
        duration: recordingTime,
        audioUrl: audioUrl || '',
        author: user,
        category: category as Category,
        plays: 0,
        likes: 0,
        createdAt: new Date().toISOString(),
        coverImage: `https://picsum.photos/seed/${Date.now()}/600/600`
        };

        onPublish(newNugget);
    };

    const reset = () => {
        setAudioBlob(null);
        setAudioUrl(null);
        setRecordingTime(0);
        setIsRecording(false);
        setIsEnhanced(false);
        clearInterval(timerRef.current);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="pb-32 h-full flex flex-col animate-in slide-in-from-right-8 duration-500">
            {/* Top Bar */}
            <div className="flex items-center justify-between mb-8">
                <button onClick={onBack} className="flex items-center gap-2 text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                    <ChevronLeft className="w-5 h-5" /> Back to Dashboard
                </button>
                <div className="flex items-center gap-2 px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-xs font-bold uppercase tracking-wider text-zinc-500">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Workstation Active
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                
                {/* Left Panel: Script & Metadata */}
                <div className="flex flex-col gap-6">
                    <div className="flex-1 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-sm font-bold text-zinc-700 dark:text-zinc-300">
                                <FileText className="w-4 h-4" /> Script / Teleprompter
                            </div>
                            <button 
                                onClick={handleGenerateMetadata}
                                disabled={isGenerating || !script}
                                className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline disabled:opacity-50 flex items-center gap-1"
                            >
                                {isGenerating ? <Wand2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                {isGenerating ? 'Generating...' : 'Auto-Generate Details'}
                            </button>
                        </div>
                        <textarea 
                            value={script}
                            onChange={(e) => setScript(e.target.value)}
                            className="flex-1 p-6 bg-transparent border-none resize-none focus:ring-0 text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-300 dark:placeholder:text-zinc-600 font-medium"
                            placeholder="Write your thoughts here. This will help you record smooth audio..."
                        />
                    </div>

                    {/* Metadata Form */}
                    <div className={`bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 transition-all duration-500 ${audioUrl ? 'opacity-100' : 'opacity-50 grayscale'}`}>
                        <div>
                            <label className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1 block">Title</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. 3 Tips for Salary Negotiation"
                                className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-md px-3 py-2 text-sm font-bold text-zinc-900 dark:text-white focus:ring-2 focus:ring-black dark:focus:ring-white"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1 block">Category</label>
                                <select 
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value as Category)}
                                    className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-md px-3 py-2 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-black dark:focus:ring-white"
                                >
                                    <option value="">Select...</option>
                                    {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1 block">Duration</label>
                                <div className="px-3 py-2 bg-zinc-50 dark:bg-zinc-800 rounded-md text-sm text-zinc-500 font-mono">
                                    {formatTime(recordingTime)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Recorder */}
                <div className="flex flex-col gap-6">
                    <div className="bg-zinc-950 rounded-lg shadow-2xl p-8 md:p-12 text-center text-white relative overflow-hidden flex-1 flex flex-col justify-center items-center">
                        {/* Ambient Background */}
                        <div className={`absolute inset-0 bg-gradient-to-b from-zinc-900 to-black transition-opacity duration-1000 ${isEnhanced ? 'opacity-0' : 'opacity-100'}`} />
                        {isEnhanced && <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 to-black opacity-100 animate-in fade-in duration-1000" />}

                        {/* Error Message */}
                        {error && (
                            <div className="absolute top-4 left-4 right-4 bg-red-900/50 text-red-200 text-xs font-bold p-3 rounded-md border border-red-500/30">
                                {error}
                            </div>
                        )}

                        <div className="relative z-10 w-full max-w-sm mx-auto">
                            {!audioUrl ? (
                                <>
                                    <div className="mb-12 font-mono tabular-nums text-7xl font-bold tracking-tight text-zinc-200">
                                        {formatTime(recordingTime)}
                                    </div>
                                    
                                    <div className="flex justify-center mb-8">
                                        {!isRecording ? (
                                            <button
                                                onClick={startRecording}
                                                className="group relative w-28 h-28 flex items-center justify-center focus:outline-none hover:scale-105 transition-transform duration-200"
                                            >
                                                <div className="absolute inset-0 bg-red-600/20 rounded-full blur-xl group-hover:bg-red-600/40 transition-colors" />
                                                <div className="relative w-24 h-24 bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-full border border-zinc-700 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center">
                                                    <div className="w-8 h-8 bg-red-600 rounded-full shadow-inner" />
                                                </div>
                                            </button>
                                        ) : (
                                            <button
                                                onClick={stopRecording}
                                                className="group relative w-28 h-28 flex items-center justify-center focus:outline-none hover:scale-95 transition-transform duration-200"
                                            >
                                                <div className="absolute inset-0 bg-red-600/10 rounded-full animate-ping" />
                                                <div className="relative w-24 h-24 bg-zinc-900 rounded-full border border-red-900/50 shadow-inner flex items-center justify-center">
                                                    <div className="w-8 h-8 bg-zinc-200 rounded-md" />
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                    
                                    <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">
                                        {isRecording ? 'Recording in Progress' : 'Tap to Record'}
                                    </p>
                                </>
                            ) : (
                                <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-2xl border border-white/10 ${isEnhanced ? 'bg-violet-500/20 text-violet-300' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                        {isEnhanced ? <Sparkles className="w-10 h-10" /> : <Check className="w-10 h-10" />}
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={reset} className="px-6 py-3 rounded-full bg-zinc-800 text-zinc-300 font-bold text-xs uppercase tracking-wider hover:bg-zinc-700 transition-colors flex items-center gap-2">
                                            <RotateCcw className="w-4 h-4" /> Retry
                                        </button>
                                        {!isEnhanced && (
                                            <button 
                                                onClick={handleEnhanceAudio} 
                                                disabled={isEnhancing}
                                                className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors flex items-center gap-2"
                                            >
                                                {isEnhancing ? <Wand2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                                                {isEnhancing ? 'Polishing...' : 'Enhance'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={handlePublish}
                        disabled={!audioUrl}
                        className="w-full py-5 bg-black dark:bg-white text-white dark:text-black rounded-lg font-black text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transform active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
                    >
                        Publish Nugget <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </div>
    );
};