import React, { useState, useMemo } from 'react';
import { ArrowLeft, Hash, Filter } from 'lucide-react';
import { Category, Nugget } from '../types';
import { NuggetCard } from './NuggetCard';

interface CategoryDetailProps {
  category: Category;
  nuggets: Nugget[];
  onBack: () => void;
  onNuggetClick: (nugget: Nugget) => void;
  currentNuggetId?: string;
}

type SortOption = 'latest' | 'popular' | 'curated';

export const CategoryDetail: React.FC<CategoryDetailProps> = ({ category, nuggets, onBack, onNuggetClick, currentNuggetId }) => {
  const [sortOption, setSortOption] = useState<SortOption>('latest');
  
  const categoryNuggets = nuggets.filter(n => n.category === category);
  const totalPlays = categoryNuggets.reduce((acc, curr) => acc + curr.plays, 0);

  // Implement basic sorting
  const sortedNuggets = useMemo(() => {
    const list = [...categoryNuggets];
    switch (sortOption) {
      case 'latest':
        // Mock date sort (assuming list is roughly ordered or utilizing createdAt string)
        return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'popular':
        return list.sort((a, b) => b.likes - a.likes);
      case 'curated':
        // Random shuffle for "curated" feel
        return list.sort(() => 0.5 - Math.random());
      default:
        return list;
    }
  }, [categoryNuggets, sortOption]);

  return (
    <div className="min-h-full pb-32 animate-in slide-in-from-right-4 duration-500 bg-zinc-50 dark:bg-black">
      
      {/* Cinematic Hero Header */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
         <div className="absolute inset-0 bg-zinc-900">
             <img src={`https://source.unsplash.com/random/1920x1080/?${category.toLowerCase()}`} className="w-full h-full object-cover opacity-60" />
             <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 dark:from-black via-transparent to-black/60" />
             <div className="absolute inset-0 bg-zinc-900/30 backdrop-blur-[1px]" />
         </div>

         {/* Abstract background shapes */}
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
         
         <div className="absolute inset-0 z-20 p-6 md:p-12 flex flex-col justify-between max-w-6xl mx-auto w-full">
            <button 
                onClick={onBack}
                className="self-start p-3 rounded-md bg-white/10 hover:bg-white/20 backdrop-blur-md text-white transition-colors border border-white/10"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>
            
            <div className="mb-8">
                <div className="flex items-center gap-2 text-zinc-300 font-bold uppercase tracking-widest mb-4">
                    <span className="px-2 py-1 bg-white/10 rounded-sm border border-white/20 flex items-center gap-2">
                        <Hash className="w-3 h-3" /> Channel
                    </span>
                </div>
                <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[0.9]">
                    {category.replace(/([A-Z])/g, ' $1').trim()}
                </h1>
                
                <div className="flex flex-wrap items-center gap-8 text-white/80 font-medium">
                    <div className="flex flex-col">
                        <span className="text-3xl font-black text-white leading-none">{categoryNuggets.length}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Nuggets</span>
                    </div>
                    <div className="w-px h-8 bg-white/20" />
                    <div className="flex flex-col">
                        <span className="text-3xl font-black text-white leading-none">{(totalPlays / 1000).toFixed(1)}k</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Listens</span>
                    </div>
                    <div className="w-px h-8 bg-white/20" />
                     <div className="flex flex-col">
                        <span className="text-3xl font-black text-white leading-none">4.9</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Rating</span>
                    </div>
                </div>
            </div>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 -mt-12 relative z-30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
             <div className="flex items-center gap-1 bg-white dark:bg-zinc-900 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm self-start">
                 <SortButton active={sortOption === 'latest'} onClick={() => setSortOption('latest')} label="Latest" />
                 <SortButton active={sortOption === 'popular'} onClick={() => setSortOption('popular')} label="Popular" />
                 <SortButton active={sortOption === 'curated'} onClick={() => setSortOption('curated')} label="Curated" />
             </div>

             <button className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-zinc-600 hover:text-black dark:hover:text-white transition-all shadow-sm">
                 <Filter className="w-4 h-4" /> Filter Topics
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedNuggets.length > 0 ? (
                sortedNuggets.map(nugget => (
                    <NuggetCard 
                        key={nugget.id} 
                        nugget={nugget} 
                        onClick={onNuggetClick}
                        isPlaying={currentNuggetId === nugget.id}
                    />
                ))
            ) : (
                <div className="col-span-full py-32 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                    <p className="text-zinc-400 font-medium">No nuggets found in this channel yet.</p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

const SortButton = ({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) => (
    <button 
        onClick={onClick}
        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wide transition-all duration-300 ${
            active 
            ? 'bg-zinc-900 dark:bg-white text-white dark:text-black shadow-md transform scale-105' 
            : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800'
        }`}
    >
        {label}
    </button>
);