import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, X, ListMusic, Maximize2, Volume2, PenTool, Check } from 'lucide-react';
import { Nugget } from '../types';

interface AudioPlayerProps {
  nugget: Nugget | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ nugget, onClose, onNext, onPrev }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [visualizerData, setVisualizerData] = useState<number[]>(new Array(40).fill(10));
  
  // Digital Notebook State
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  // Simulation of audio frequency data
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setVisualizerData(prev => 
          prev.map(() => Math.max(20, Math.random() * 100))
        );
      }, 100);
    } else {
      setVisualizerData(new Array(40).fill(10)); // Flatten when paused
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    let interval: any;
    if (isPlaying && nugget) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= nugget.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1 * speed;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nugget, speed]);

  useEffect(() => {
    if (nugget) {
      setIsPlaying(true);
      setProgress(0);
    }
  }, [nugget]);

  // Haptic Helper
  const triggerHaptic = () => {
    if (navigator.vibrate) navigator.vibrate(15);
  };

  const handlePlayPause = () => {
    triggerHaptic();
    setIsPlaying(!isPlaying);
  };

  const handleNextWithHaptic = () => {
    triggerHaptic();
    onNext();
  };

  const handlePrevWithHaptic = () => {
    triggerHaptic();
    onPrev();
  };

  const handleSaveNote = () => {
    triggerHaptic();
    setNoteSaved(true);
    setTimeout(() => {
        setNoteSaved(false);
        setIsNoteOpen(false);
    }, 1500);
  };

  if (!nugget) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <>
      {/* Backdrop for Expanded Mode */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 transition-opacity animate-in fade-in duration-300" onClick={toggleExpand} />
      )}

      <div className={`fixed transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1) z-50 
        ${isExpanded 
          ? 'inset-x-0 bottom-0 top-12 rounded-t-xl bg-white dark:bg-zinc-950 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] border-t border-white/10' 
          : 'bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[640px] h-24 rounded-lg bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-white/20 dark:border-white/5 ring-1 ring-black/5 dark:ring-white/10'
        }`}
      >
        
        {/* Expanded View Header */}
        {isExpanded && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full cursor-pointer" onClick={toggleExpand} />
        )}
        {isExpanded && (
          <button onClick={toggleExpand} className="absolute top-8 right-8 p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors">
            <X className="w-8 h-8" />
          </button>
        )}

        {/* Condensed Progress Line & Visualizer Overlay */}
        {!isExpanded && (
          <div className="absolute -top-[1px] left-8 right-8 h-1 flex items-end justify-between opacity-50 pointer-events-none">
             {/* This creates a subtle visualizer on top of the condensed player */}
             {visualizerData.slice(0, 20).map((h, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-black dark:bg-white rounded-t-full transition-all duration-100 ease-in-out" 
                  style={{ height: `${isPlaying ? h / 8 : 2}px`, opacity: isPlaying ? 0.5 : 0 }} 
                />
             ))}
          </div>
        )}
        {!isExpanded && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-100 dark:bg-zinc-800 rounded-t-lg overflow-hidden">
             <div 
              className="h-full bg-black dark:bg-white transition-all duration-1000 ease-linear" 
              style={{ width: `${(progress / nugget.duration) * 100}%` }}
            />
          </div>
        )}

        <div className={`h-full flex ${isExpanded ? 'flex-col p-8 pt-12' : 'flex-row items-center px-6 gap-6'}`}>
          
          {/* Artwork & Info */}
          <div className={`flex items-center gap-6 ${isExpanded ? 'flex-col text-center flex-1 justify-center' : 'flex-1 min-w-0'}`}>
            <div className={`relative ${isExpanded ? 'mb-8' : ''}`}>
               <img 
                src={nugget.coverImage} 
                alt={nugget.title} 
                className={`object-cover rounded-md shadow-2xl transition-all duration-500 ${isExpanded ? 'w-64 h-64 md:w-80 md:h-80 ring-4 ring-white dark:ring-zinc-800' : 'w-14 h-14'}`}
              />
              {/* Spinning Vinyl Effect if condensed */}
              {!isExpanded && isPlaying && (
                 <div className="absolute inset-0 rounded-md border border-white/20 animate-pulse" />
              )}
            </div>
            
            <div className="min-w-0">
              <h4 className={`font-black text-zinc-900 dark:text-white truncate leading-tight transition-colors ${isExpanded ? 'text-2xl md:text-4xl mb-3 tracking-tight' : 'text-base'}`}>
                {nugget.title}
              </h4>
              <p className={`text-zinc-500 dark:text-zinc-400 truncate font-medium transition-colors ${isExpanded ? 'text-lg' : 'text-xs'}`}>
                {nugget.author.name}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className={`flex flex-col items-center justify-end ${isExpanded ? 'w-full max-w-xl mx-auto mb-8' : ''}`}>
             
             {/* Kinetic Visualizer (Expanded Only) */}
             {isExpanded && !isNoteOpen && (
                <div className="w-full h-24 flex items-center justify-center gap-1.5 mb-8 px-4">
                   {visualizerData.slice(0, 30).map((h, i) => (
                      <div 
                        key={i}
                        className="w-2 bg-zinc-900 dark:bg-white rounded-full transition-all duration-100 ease-in-out"
                        style={{ 
                          height: `${isPlaying ? h : 10}%`,
                          opacity: isPlaying ? 0.8 + (h/500) : 0.2
                        }}
                      />
                   ))}
                </div>
             )}

             {/* Digital Notebook (Expanded Only) */}
             {isExpanded && isNoteOpen && (
                 <div className="w-full h-48 mb-8 relative animate-in fade-in zoom-in-95 duration-200">
                    <div className="absolute inset-0 bg-yellow-50 dark:bg-zinc-800 rounded-lg p-4 shadow-inner border border-yellow-100 dark:border-zinc-700">
                        {noteSaved ? (
                            <div className="h-full flex flex-col items-center justify-center text-emerald-500">
                                <Check className="w-8 h-8 mb-2" />
                                <span className="font-bold">Saved to Brain</span>
                            </div>
                        ) : (
                            <>
                                <textarea 
                                    className="w-full h-full bg-transparent resize-none border-none focus:ring-0 text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 text-lg leading-relaxed font-handwriting" 
                                    placeholder="Jot down a thought..."
                                    autoFocus
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                />
                                <button 
                                    onClick={handleSaveNote}
                                    className="absolute bottom-4 right-4 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider shadow-lg"
                                >
                                    Save @ {formatTime(progress)}
                                </button>
                            </>
                        )}
                    </div>
                 </div>
             )}

             {/* Progress Bar (Expanded) */}
             {isExpanded && (
              <div className="w-full mb-8 group">
                <div 
                  className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full cursor-pointer relative overflow-hidden"
                  onClick={(e) => {
                     const rect = e.currentTarget.getBoundingClientRect();
                     const x = e.clientX - rect.left;
                     const percent = x / rect.width;
                     setProgress(percent * nugget.duration);
                  }}
                >
                  <div 
                    className="h-full bg-black dark:bg-white rounded-full relative" 
                    style={{ width: `${(progress / nugget.duration) * 100}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-black dark:bg-white shadow-xl rounded-full scale-0 group-hover:scale-125 transition-transform duration-200" />
                  </div>
                </div>
                <div className="flex justify-between text-xs font-bold text-zinc-400 mt-3 font-mono">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(nugget.duration)}</span>
                </div>
              </div>
            )}

            <div className={`flex items-center gap-8 ${isExpanded ? 'justify-between w-full px-4' : ''}`}>
              
              {isExpanded && (
                 <button 
                    onClick={() => { setIsNoteOpen(!isNoteOpen); triggerHaptic(); }}
                    className={`p-3 rounded-full transition-colors ${isNoteOpen ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                 >
                    <PenTool className="w-5 h-5" />
                 </button>
              )}

              <div className="flex items-center gap-6 mx-auto">
                <button className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors active:scale-95 transform" onClick={handlePrevWithHaptic}>
                    <SkipBack className={isExpanded ? "w-8 h-8" : "w-6 h-6"} fill="currentColor" />
                </button>
                
                <button className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors hidden md:block" onClick={() => setProgress(Math.max(0, progress - 10))}>
                    <span className="text-[10px] font-black uppercase tracking-wider">-10s</span>
                </button>
                
                <button 
                    onClick={handlePlayPause}
                    className={`flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black hover:scale-105 active:scale-95 transition-all shadow-2xl ${isExpanded ? "w-20 h-20" : "w-12 h-12"}`}
                >
                    {isPlaying ? (
                    <Pause className={isExpanded ? "w-8 h-8" : "w-5 h-5"} fill="currentColor" />
                    ) : (
                    <Play className={isExpanded ? "w-8 h-8 ml-1.5" : "w-5 h-5 ml-1"} fill="currentColor" />
                    )}
                </button>

                <button className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors hidden md:block" onClick={() => setProgress(Math.min(nugget.duration, progress + 10))}>
                    <span className="text-[10px] font-black uppercase tracking-wider">+10s</span>
                </button>

                <button className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors active:scale-95 transform" onClick={handleNextWithHaptic}>
                    <SkipForward className={isExpanded ? "w-8 h-8" : "w-6 h-6"} fill="currentColor" />
                </button>
              </div>

              {isExpanded && (
                  <button onClick={() => setSpeed(speed === 1 ? 1.5 : 1)} className="text-[10px] font-black text-zinc-400 w-10 h-10 hover:text-zinc-900 dark:hover:text-white transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
                    {speed}x
                  </button>
              )}
            </div>
          </div>

          {/* Right Actions (Condensed Only) */}
          {!isExpanded && (
            <div className="hidden md:flex items-center gap-2 flex-1 justify-end min-w-[100px]">
              <button onClick={() => setSpeed(speed === 1 ? 1.5 : 1)} className="text-[10px] font-black text-zinc-400 w-8 hover:text-zinc-900 dark:hover:text-white transition-colors">
                {speed}x
              </button>
               <button onClick={toggleExpand} className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-black dark:hover:text-white transition-colors">
                 <Maximize2 className="w-5 h-5" />
               </button>
              <button onClick={onClose} className="p-3 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full text-zinc-300 hover:text-red-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
          
          {/* Mobile Expand Trigger */}
          {!isExpanded && (
             <button onClick={toggleExpand} className="md:hidden p-2 text-zinc-400">
               <ListMusic className="w-6 h-6" />
             </button>
          )}

        </div>
      </div>
    </>
  );
};