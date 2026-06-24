import React, { useMemo, useEffect, useState } from 'react';
import { Play, ArrowLeft, Clock, Heart, Share2, Bookmark, CheckCircle2, Zap, Pause, FileText, Mic2, MessageCircle, X, Download, Video } from 'lucide-react';
import { Nugget } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface NuggetDetailProps {
  nugget: Nugget;
  allNuggets: Nugget[];
  onBack: () => void;
  onPlay: (nugget: Nugget) => void;
  onNuggetClick: (nugget: Nugget) => void;
  isPlaying: boolean;
}

type DetailTab = 'guide' | 'transcript' | 'discuss';

export const NuggetDetail: React.FC<NuggetDetailProps> = ({ nugget, allNuggets, onBack, onPlay, onNuggetClick, isPlaying }) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('guide');
  const [visualizerBars, setVisualizerBars] = useState<number[]>(new Array(6).fill(10));
  const [showShareModal, setShowShareModal] = useState(false);
  const [isRecordingAMA, setIsRecordingAMA] = useState(false);

  // Small visualizer for the hero play button
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setVisualizerBars(prev => 
          prev.map(() => Math.max(20, Math.random() * 100))
        );
      }, 100);
    } else {
      setVisualizerBars(new Array(6).fill(10)); 
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Identify Series Logic
  const seriesItems = useMemo(() => {
    if (!nugget.seriesTitle) return [];
    return allNuggets
      .filter(n => n.seriesTitle === nugget.seriesTitle)
      .sort((a, b) => (a.seriesOrder || 0) - (b.seriesOrder || 0));
  }, [nugget, allNuggets]);

  const upcomingNuggets = seriesItems.filter(n => (n.seriesOrder || 0) > (nugget.seriesOrder || 0));
  
  // Fallback: More from Category if not a series
  const categoryItems = useMemo(() => {
     if (nugget.seriesTitle) return [];
     return allNuggets
       .filter(n => n.category === nugget.category && n.id !== nugget.id)
       .slice(0, 3);
  }, [nugget, allNuggets]);

  return (
    <div className="bg-white dark:bg-black min-h-full pb-32 animate-in slide-in-from-bottom-4 duration-500 fade-in transition-colors relative">
      
      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white dark:bg-zinc-900 rounded-xl max-w-sm w-full p-6 shadow-2xl relative">
              <button onClick={() => setShowShareModal(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-black dark:hover:text-white">
                  <X className="w-6 h-6" />
              </button>
              
              <h3 className="text-xl font-black text-center mb-6 dark:text-white">Share Snippet</h3>
              
              {/* Mock Video Preview */}
              <div className="aspect-[9/16] bg-black rounded-lg overflow-hidden mb-6 relative group">
                  <img src={nugget.coverImage} className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                      <div className="w-16 h-1 bg-white/50 rounded-full mb-8" /> {/* Fake Visualizer */}
                      <h4 className="font-bold text-2xl leading-tight mb-4">"{nugget.title}"</h4>
                      <div className="flex items-center gap-2 mt-auto">
                          <img src={nugget.author.avatar} className="w-8 h-8 rounded-full border border-white" />
                          <span className="text-sm font-medium">{nugget.author.name}</span>
                      </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-12 h-12 text-white" fill="currentColor" />
                  </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <button className="flex items-center justify-center gap-2 py-3 bg-black dark:bg-white text-white dark:text-black rounded-md font-bold text-sm hover:opacity-90 transition-opacity">
                    <Download className="w-4 h-4" /> Save Video
                 </button>
                 <button className="flex items-center justify-center gap-2 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-md font-bold text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                    <Share2 className="w-4 h-4" /> Copy Link
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Navigation Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-900 px-4 h-16 flex items-center justify-between transition-colors">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-zinc-900 dark:text-white" />
        </button>
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 hidden md:block">
          {nugget.category.replace(/([A-Z])/g, ' $1').trim()}
        </span>
        <div className="flex gap-2">
           <button 
                onClick={() => setShowShareModal(true)}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
           >
              <Video className="w-5 h-5" />
           </button>
           <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              <Bookmark className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="px-6 md:px-12 py-8 md:py-12">
           <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
              
              {/* Cover Art & Play Action */}
              <div className="w-full md:w-[320px] shrink-0">
                  <div className="relative aspect-square rounded-lg overflow-hidden shadow-2xl mb-6 group bg-zinc-100 dark:bg-zinc-900">
                      <img src={nugget.coverImage} alt={nugget.title} className="w-full h-full object-cover" />
                      <div className={`absolute inset-0 transition-colors ${isPlaying ? 'bg-black/40' : 'bg-black/20 group-hover:bg-black/40'}`} />
                      <button 
                        onClick={() => onPlay(nugget)}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                         <div className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer overflow-hidden">
                            {isPlaying ? (
                               <div className="flex items-center gap-0.5 h-8">
                                  {visualizerBars.map((h, i) => (
                                    <div 
                                      key={i} 
                                      className="w-1.5 bg-black rounded-full transition-all duration-100"
                                      style={{ height: `${h}%` }}
                                    />
                                  ))}
                               </div>
                            ) : (
                               <Play className="w-8 h-8 ml-1" fill="currentColor" />
                            )}
                         </div>
                      </button>
                  </div>
                  
                  {/* Stats Row */}
                  <div className="flex items-center justify-between px-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                     <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {Math.floor(nugget.duration / 60)} min</span>
                     <span className="flex items-center gap-1.5"><Heart className="w-4 h-4" /> {nugget.likes}</span>
                  </div>
              </div>

              {/* Title & Description */}
              <div className="flex-1 pt-2">
                 {nugget.seriesTitle && (
                   <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-widest">
                      <span>Series: {nugget.seriesTitle}</span>
                      <span className="w-1 h-1 bg-zinc-500 rounded-full" />
                      <span className="text-zinc-400 dark:text-zinc-500">Part {nugget.seriesOrder}</span>
                   </div>
                 )}
                 
                 <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white leading-[1.1] mb-6 transition-colors">
                    {nugget.title}
                 </h1>
                 
                 <div className="flex items-center gap-4 mb-8">
                    <img src={nugget.author.avatar} className="w-10 h-10 rounded-full ring-2 ring-white dark:ring-zinc-800 shadow-md" />
                    <div>
                       <p className="font-bold text-zinc-900 dark:text-white transition-colors">{nugget.author.name}</p>
                       <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">{nugget.author.bio}</p>
                    </div>
                 </div>

                 <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium transition-colors">
                    {nugget.description}
                 </p>
              </div>
           </div>
        </div>

        <div className="px-6 md:px-12 mb-8">
             <div className="flex gap-8 border-b border-zinc-100 dark:border-zinc-800">
                <TabButton active={activeTab === 'guide'} onClick={() => setActiveTab('guide')} icon={<Zap className="w-4 h-4" />} label="Guide" />
                <TabButton active={activeTab === 'transcript'} onClick={() => setActiveTab('transcript')} icon={<FileText className="w-4 h-4" />} label="Transcript" />
                <TabButton active={activeTab === 'discuss'} onClick={() => setActiveTab('discuss')} icon={<MessageCircle className="w-4 h-4" />} label="Discussion" />
             </div>
        </div>

        {/* Tab Content */}
        <div className="px-6 md:px-12 py-4 animate-in fade-in duration-300">
            
            {/* GUIDE TAB */}
            {activeTab === 'guide' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest mb-6 flex items-center gap-2 transition-colors">
                        <CheckCircle2 className="w-4 h-4" /> Key Takeaways
                        </h3>
                        <ul className="space-y-4">
                        {nugget.takeaways ? nugget.takeaways.map((point, i) => (
                            <li key={i} className="flex gap-4 items-start">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-900 dark:text-zinc-200 transition-colors">{i + 1}</span>
                            <p className="text-zinc-700 dark:text-zinc-300 font-medium leading-snug transition-colors">{point}</p>
                            </li>
                        )) : (
                            <p className="text-zinc-400 italic">Listen to the clip to unlock takeaways.</p>
                        )}
                        </ul>
                    </div>
                    
                    <div className="bg-zinc-900 dark:bg-zinc-800 text-white p-6 rounded-lg relative overflow-hidden transition-colors border border-zinc-800 dark:border-zinc-700">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Zap className="w-24 h-24" />
                        </div>
                        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Today's Challenge</h3>
                        <p className="text-lg font-bold leading-relaxed relative z-10">
                        "{nugget.actionItem || 'Complete the exercise mentioned in the audio.'}"
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest mb-6 transition-colors">
                        {nugget.seriesTitle ? 'Up Next in Series' : 'More in this topic'}
                    </h3>
                    <div className="space-y-4">
                        {nugget.seriesTitle ? (
                            upcomingNuggets.length > 0 ? (
                            upcomingNuggets.map((nextNugget) => (
                                <div 
                                key={nextNugget.id} 
                                onClick={() => onNuggetClick(nextNugget)}
                                className="group flex gap-4 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
                                >
                                    <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 relative">
                                    <img src={nextNugget.coverImage} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                        <Play className="w-6 h-6 text-white opacity-80 group-hover:scale-110 transition-transform" fill="currentColor" />
                                    </div>
                                    </div>
                                    <div>
                                    <div className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Part {nextNugget.seriesOrder}</div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white line-clamp-1 transition-colors">{nextNugget.title}</h4>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">{Math.floor(nextNugget.duration / 60)} min • {nextNugget.likes} likes</p>
                                    </div>
                                </div>
                            ))
                            ) : (
                            <div className="p-8 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-dashed border-zinc-200 dark:border-zinc-800 text-center flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-3">
                                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                </div>
                                <p className="font-black text-zinc-900 dark:text-white text-lg">Series Complete!</p>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">You've mastered this topic.</p>
                            </div>
                            )
                        ) : (
                            // Fallback for non-series items
                            categoryItems.map((nextNugget) => (
                                <div 
                                key={nextNugget.id} 
                                onClick={() => onNuggetClick(nextNugget)}
                                className="group flex gap-4 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
                                >
                                    <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 relative">
                                    <img src={nextNugget.coverImage} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div>
                                    <h4 className="font-bold text-zinc-900 dark:text-white line-clamp-1 transition-colors">{nextNugget.title}</h4>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">{nextNugget.author.name}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                </div>
            )}

            {/* TRANSCRIPT TAB */}
            {activeTab === 'transcript' && (
                <div className="max-w-2xl">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest mb-6">Interactive Transcript</h3>
                    <div className="space-y-6 pl-4 border-l-2 border-zinc-100 dark:border-zinc-800">
                        {nugget.transcript ? nugget.transcript.map((line, i) => (
                            <div key={i} className="group relative pl-6 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900/50 p-2 rounded-lg transition-colors" onClick={() => onPlay(nugget)}>
                                <span className="absolute -left-[27px] top-3 w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 group-hover:bg-black dark:group-hover:bg-white transition-colors" />
                                <span className="text-xs font-mono font-bold text-zinc-400 mb-1 block">{line.time}</span>
                                <p className="text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed">{line.text}</p>
                            </div>
                        )) : (
                            <p className="text-zinc-400 italic">No transcript available for this nugget.</p>
                        )}
                    </div>
                </div>
            )}

            {/* DISCUSS TAB */}
            {activeTab === 'discuss' && (
                <div className="max-w-2xl">
                    <div className="bg-violet-50 dark:bg-violet-900/20 rounded-lg p-6 mb-8 border border-violet-100 dark:border-violet-800">
                         <div className="flex items-start gap-4">
                             <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-800 flex items-center justify-center text-violet-600 dark:text-violet-300">
                                 <Mic2 className="w-5 h-5" />
                             </div>
                             <div className="flex-1">
                                 <h4 className="font-bold text-zinc-900 dark:text-white mb-1">Voice AMA</h4>
                                 <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Have a question for {nugget.author.name}? Record a 30s voice note.</p>
                                 <button 
                                    onClick={() => setIsRecordingAMA(!isRecordingAMA)}
                                    className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-colors ${isRecordingAMA ? 'bg-red-600 text-white animate-pulse' : 'bg-black dark:bg-white text-white dark:text-black'}`}
                                 >
                                    {isRecordingAMA ? 'Recording... Tap to Stop' : 'Record Question'}
                                 </button>
                             </div>
                         </div>
                    </div>

                    <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest mb-6">Recent Questions</h3>
                    <div className="space-y-4">
                        {/* Mock Questions */}
                        {[1, 2].map((i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                                <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-500">U{i}</div>
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold text-zinc-900 dark:text-white">User {i}</span>
                                        <span className="text-[10px] text-zinc-400">2h ago</span>
                                    </div>
                                    <div className="h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full w-48 flex items-center px-3 gap-2 cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                                        <Play className="w-3 h-3 text-zinc-500" fill="currentColor" />
                                        <div className="h-1 bg-zinc-300 dark:bg-zinc-600 flex-1 rounded-full" />
                                        <span className="text-[10px] text-zinc-500 font-mono">0:24</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-2 pb-4 px-2 border-b-2 transition-all font-bold text-sm ${active ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}
    >
        {icon} {label}
    </button>
);