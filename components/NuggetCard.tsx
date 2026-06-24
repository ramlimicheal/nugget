import React from 'react';
import { Play, Clock, Heart, Headphones } from 'lucide-react';
import { Nugget } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface NuggetCardProps {
  nugget: Nugget;
  onClick: (nugget: Nugget) => void;
  isPlaying?: boolean;
}

export const NuggetCard: React.FC<NuggetCardProps> = ({ nugget, onClick, isPlaying }) => {
  return (
    <div 
      onClick={() => onClick(nugget)}
      className="group relative flex flex-col bg-white dark:bg-zinc-900 rounded-lg overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:shadow-2xl hover:shadow-zinc-200/50 dark:hover:shadow-zinc-900/50 hover:-translate-y-1.5 ring-1 ring-black/5 dark:ring-white/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={nugget.coverImage} 
          alt={nugget.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center shadow-2xl transform transition-all duration-500 ease-out ${
            isPlaying 
              ? 'scale-100 opacity-100' 
              : 'scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0'
          }`}>
            <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
          </div>
        </div>

        <div className="absolute top-3 right-3 opacity-100 group-hover:opacity-100 transition-opacity duration-300">
             <span className={`text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm border ${CATEGORY_COLORS[nugget.category]} shadow-lg bg-white/90 dark:bg-black/90`}>
            {nugget.category.replace(/([A-Z])/g, ' $1').trim()}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end transform translate-y-0 transition-transform duration-500">
             <span className="px-2 py-1 bg-black/40 backdrop-blur-md border border-white/10 text-white text-xs font-medium rounded-md flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              {Math.floor(nugget.duration / 60)}:{(nugget.duration % 60).toString().padStart(2, '0')}
            </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1 border-x border-b border-zinc-100 dark:border-zinc-800 rounded-b-lg transition-colors relative bg-white dark:bg-zinc-900 z-10">
        <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-lg leading-snug mb-2 line-clamp-2 group-hover:text-black dark:group-hover:text-white transition-colors">
            {nugget.title}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4 font-medium leading-relaxed">
            {nugget.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800 transition-colors">
          <div className="flex items-center gap-2.5">
            <img src={nugget.author.avatar} alt={nugget.author.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-zinc-50 dark:ring-zinc-700" />
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 truncate">{nugget.author.name}</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400 dark:text-zinc-500 text-xs font-medium">
            <span className="flex items-center gap-1.5 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
              <Headphones className="w-3.5 h-3.5" /> 
              {nugget.plays > 1000 ? `${(nugget.plays / 1000).toFixed(1)}k` : nugget.plays}
            </span>
            <span className="flex items-center gap-1.5 hover:text-rose-500 transition-colors">
              <Heart className="w-3.5 h-3.5" /> 
              {nugget.likes}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};