import React from 'react';
import { ArrowLeft, Clock, Play, Lock, CheckCircle2, User as UserIcon, BookOpen, Star, Sparkles } from 'lucide-react';
import { Pathway, Nugget, User } from '../types';

interface PathwayDetailProps {
  pathway: Pathway;
  nuggets: Nugget[]; // All nuggets to find the ones in this pathway
  onBack: () => void;
  onNuggetClick: (nugget: Nugget) => void;
  currentNuggetId?: string;
}

export const PathwayDetail: React.FC<PathwayDetailProps> = ({ pathway, nuggets, onBack, onNuggetClick, currentNuggetId }) => {
  // Filter nuggets that belong to this pathway (ordered by the array in pathway object)
  const pathwayNuggets = pathway.nuggetIds
    .map(id => nuggets.find(n => n.id === id))
    .filter((n): n is Nugget => !!n);

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950 pb-32 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Cinematic Hero Section */}
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
         <div className="absolute inset-0">
            <img src={pathway.coverImage} className="w-full h-full object-cover scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 dark:from-zinc-950 via-zinc-900/60 to-black/30" />
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
         </div>
         
         <div className="absolute inset-0 p-6 md:p-12 flex flex-col max-w-6xl mx-auto w-full">
             {/* Nav */}
             <div className="flex justify-between items-start">
                <button 
                    onClick={onBack}
                    className="p-3 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-colors border border-white/10"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-md border border-white/10 text-white text-xs font-bold uppercase tracking-widest">
                    <Sparkles className="w-3 h-3 text-yellow-400" />
                    <span>Premium Course</span>
                </div>
             </div>
            
            {/* Hero Content */}
            <div className="mt-auto max-w-4xl">
                <div className="flex flex-wrap items-center gap-4 mb-6 animate-in slide-in-from-bottom-4 duration-700 delay-100">
                     <span className="px-3 py-1 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-sm">
                        {pathway.level} Series
                    </span>
                    <span className="flex items-center gap-2 text-zinc-300 text-xs font-bold uppercase tracking-wider">
                        <Clock className="w-4 h-4" /> {pathway.totalDuration} Min Total
                    </span>
                    <span className="flex items-center gap-2 text-zinc-300 text-xs font-bold uppercase tracking-wider">
                        <BookOpen className="w-4 h-4" /> {pathwayNuggets.length} Lessons
                    </span>
                    <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current opacity-50" />
                        <span className="text-zinc-300 text-xs font-bold ml-1">4.8</span>
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 leading-[0.9] animate-in slide-in-from-bottom-4 duration-700 delay-200">
                    {pathway.title}
                </h1>
                
                <p className="text-lg md:text-xl text-zinc-300 font-medium max-w-2xl mb-10 leading-relaxed animate-in slide-in-from-bottom-4 duration-700 delay-300">
                    {pathway.description}
                </p>
                
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8 animate-in slide-in-from-bottom-4 duration-700 delay-500">
                    <button 
                        onClick={() => pathwayNuggets[0] && onNuggetClick(pathwayNuggets[0])}
                        className="group px-8 py-4 bg-white text-black rounded-md font-black text-sm hover:bg-zinc-200 transition-all flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-105"
                    >
                        <span className="flex items-center justify-center w-6 h-6 bg-black text-white rounded-full">
                            <Play className="w-3 h-3 ml-0.5" fill="currentColor" />
                        </span>
                        Start Learning
                    </button>
                    
                    <div className="flex items-center gap-4 pl-4 border-l border-white/20">
                        <img src={pathway.author.avatar} className="w-12 h-12 rounded-full border-2 border-white/20 shadow-xl" />
                        <div>
                            <div className="text-[10px] font-bold uppercase text-zinc-400 tracking-widest mb-0.5">Instructor</div>
                            <div className="font-bold text-white">{pathway.author.name}</div>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>

      {/* Content Body */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Left: About */}
              <div className="lg:col-span-4 space-y-10">
                  <div>
                      <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight">About this Pathway</h3>
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                          This structured series is designed to take you from {pathway.level === 'Beginner' ? 'novice' : 'competent'} to {pathway.level === 'Beginner' ? 'confident' : 'expert'} in {pathway.totalDuration} minutes. 
                          You will learn through a sequence of actionable audio nuggets, each building on the last.
                      </p>
                  </div>
                  
                  <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <h4 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-zinc-900 dark:text-white" /> What You'll Achieve
                      </h4>
                      <ul className="space-y-3">
                          <li className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700 mt-2 shrink-0" />
                              Master core concepts in record time
                          </li>
                          <li className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700 mt-2 shrink-0" />
                              Get actionable templates and scripts
                          </li>
                          <li className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700 mt-2 shrink-0" />
                              Earn a completion certificate
                          </li>
                      </ul>
                  </div>
              </div>

              {/* Right: Timeline Syllabus */}
              <div className="lg:col-span-8">
                  <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">Curriculum</h3>
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                          {pathwayNuggets.length} Modules
                      </span>
                  </div>

                  <div className="relative space-y-0">
                      {/* Vertical Spine Line */}
                      <div className="absolute left-8 top-8 bottom-8 w-px bg-zinc-200 dark:bg-zinc-800" />

                      {pathwayNuggets.map((nugget, index) => {
                          const isPlaying = currentNuggetId === nugget.id;
                          const isLocked = index > 0 && !isPlaying && currentNuggetId !== nugget.id; 
                          
                          return (
                              <div 
                                key={nugget.id}
                                onClick={() => onNuggetClick(nugget)}
                                className={`relative group pl-24 pr-6 py-6 rounded-lg transition-all duration-300 cursor-pointer border hover:border-zinc-300 dark:hover:border-zinc-700 ${
                                    isPlaying 
                                    ? 'bg-zinc-900 dark:bg-white border-zinc-900 dark:border-white shadow-xl scale-[1.01] z-10' 
                                    : 'bg-transparent border-transparent hover:bg-white dark:hover:bg-zinc-900'
                                }`}
                              >
                                  {/* Connector Node */}
                                  <div className={`absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 flex items-center justify-center z-10 transition-colors ${
                                      isPlaying 
                                        ? 'bg-white dark:bg-black border-zinc-900 dark:border-white text-zinc-900 dark:text-white' 
                                        : isLocked 
                                            ? 'bg-zinc-100 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700'
                                            : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-white group-hover:scale-110'
                                  }`}>
                                      {isLocked ? (
                                          <Lock className="w-3 h-3" />
                                      ) : isPlaying ? (
                                          <Play className="w-3 h-3 ml-0.5" fill="currentColor" />
                                      ) : (
                                          <span className="text-xs font-bold">{index + 1}</span>
                                      )}
                                  </div>

                                  <div className="flex justify-between items-center gap-4">
                                      <div>
                                          <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${
                                              isPlaying ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-400'
                                          }`}>
                                              Module 0{index + 1}
                                          </div>
                                          <h4 className={`text-lg font-bold transition-colors ${
                                              isPlaying ? 'text-white dark:text-black' : 'text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-300'
                                          } ${isLocked ? 'text-zinc-400 dark:text-zinc-600' : ''}`}>
                                              {nugget.title}
                                          </h4>
                                          {!isLocked && (
                                            <p className={`text-sm mt-1 line-clamp-1 font-medium ${
                                                isPlaying ? 'text-zinc-400 dark:text-zinc-600' : 'text-zinc-500 dark:text-zinc-400'
                                            }`}>
                                                {nugget.description}
                                            </p>
                                          )}
                                      </div>
                                      
                                      <div className={`text-xs font-bold whitespace-nowrap flex items-center gap-2 ${
                                          isPlaying ? 'text-zinc-400 dark:text-zinc-600' : 'text-zinc-400'
                                      }`}>
                                          <Clock className="w-3 h-3" />
                                          {Math.floor(nugget.duration / 60)} min
                                      </div>
                                  </div>
                              </div>
                          );
                      })}
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};