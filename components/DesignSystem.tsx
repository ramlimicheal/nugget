import React from 'react';
import { Play, Mic, Heart, Clock, ArrowRight, Check, X, Search } from 'lucide-react';
import { CATEGORY_COLORS } from '../constants';

export const DesignSystem: React.FC = () => {
  return (
    <div className="pb-32 px-4 md:px-0 animate-in fade-in duration-500">
      <div className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">Design System</h1>
        <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl">
          The visual language of Nugget. Built on a foundation of high-contrast "Noir" aesthetics, visceral typography, and glassmorphic utility.
        </p>
      </div>

      {/* 1. Color Palette */}
      <section className="mb-20">
        <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-8 flex items-center gap-4">
          01. Color Palette <span className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1" />
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="h-24 rounded-lg bg-zinc-950 shadow-xl border border-zinc-800"></div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">Zinc 950</p>
              <p className="text-xs text-zinc-500 font-mono">Background / Primary</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-lg bg-zinc-900 shadow-xl"></div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">Zinc 900</p>
              <p className="text-xs text-zinc-500 font-mono">Surface / Card</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-lg bg-white border border-zinc-200 shadow-sm"></div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">White</p>
              <p className="text-xs text-zinc-500 font-mono">Text / Inverse</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-24 rounded-lg bg-violet-600 shadow-lg shadow-violet-900/20"></div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">Violet 600</p>
              <p className="text-xs text-zinc-500 font-mono">Accent / Action</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Category Tokens</p>
          <div className="flex flex-wrap gap-4">
            {Object.entries(CATEGORY_COLORS).map(([cat, colorClass]) => (
              <div key={cat} className={`px-4 py-2 rounded-sm border text-xs font-bold uppercase tracking-wider ${colorClass} bg-white dark:bg-zinc-900`}>
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Typography */}
      <section className="mb-20">
        <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-8 flex items-center gap-4">
          02. Typography <span className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1" />
        </h2>
        
        <div className="space-y-8 border-l-2 border-zinc-100 dark:border-zinc-800 pl-8">
          <div>
            <span className="text-xs text-zinc-400 font-mono block mb-2">Display (H1)</span>
            <h1 className="text-6xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter leading-none">
              Master the Art<br/>of Audio.
            </h1>
          </div>
          <div>
            <span className="text-xs text-zinc-400 font-mono block mb-2">Heading (H2)</span>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Curated wisdom for the ambitious.
            </h2>
          </div>
          <div>
            <span className="text-xs text-zinc-400 font-mono block mb-2">Body (P)</span>
            <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
              Nugget bridges the gap between bite-sized content consumption and structured learning. 
              Think MasterClass meets TikTok, but for actionable audio wisdom.
            </p>
          </div>
          <div>
            <span className="text-xs text-zinc-400 font-mono block mb-2">Label / Micro</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              5 Min Read • 240 Likes
            </span>
          </div>
        </div>
      </section>

      {/* 3. Components */}
      <section className="mb-20">
        <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-8 flex items-center gap-4">
          03. Core Components <span className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Buttons */}
          <div className="space-y-6">
            <h3 className="font-bold text-zinc-900 dark:text-white">Buttons & Actions</h3>
            <div className="flex flex-wrap gap-4 items-center p-8 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
              <button className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-md font-bold text-sm hover:scale-105 transition-transform">
                Primary Action
              </button>
              <button className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-md font-bold text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                Secondary
              </button>
              <button className="p-4 rounded-full bg-black dark:bg-white text-white dark:text-black shadow-xl hover:scale-105 transition-transform">
                <Play className="w-6 h-6 ml-1" fill="currentColor" />
              </button>
              <button className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Form Elements */}
          <div className="space-y-6">
            <h3 className="font-bold text-zinc-900 dark:text-white">Inputs & Fields</h3>
            <div className="p-8 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-zinc-400" />
                <input 
                  type="text" 
                  placeholder="Search for wisdom..." 
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-md pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                />
              </div>
              <div className="flex items-center gap-3 p-4 bg-violet-50 dark:bg-violet-900/20 rounded-md border border-violet-100 dark:border-violet-800 text-violet-700 dark:text-violet-300 text-sm font-medium">
                <Check className="w-4 h-4" />
                <span>Success State Message</span>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-6 md:col-span-2">
            <h3 className="font-bold text-zinc-900 dark:text-white">Card Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Vertical Card */}
               <div className="bg-white dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-lg">
                  <div className="h-40 bg-zinc-200 dark:bg-zinc-800 w-full animate-pulse"></div>
                  <div className="p-5">
                     <div className="h-6 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded mb-2 animate-pulse"></div>
                     <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded mb-4 animate-pulse"></div>
                     <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse"></div>
                        <div className="h-3 w-20 bg-zinc-100 dark:bg-zinc-800 rounded animate-pulse"></div>
                     </div>
                  </div>
               </div>
               
               {/* Horizontal Pill */}
               <div className="col-span-1 md:col-span-2 bg-zinc-950 rounded-lg p-6 text-white flex items-center justify-between shadow-2xl">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                        <Mic className="w-5 h-5" />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Studio Mode</h4>
                        <p className="text-zinc-400 text-sm">Active Recording State</p>
                     </div>
                  </div>
                  <div className="flex gap-1 items-end h-8">
                     {[40, 70, 30, 80, 50, 90, 20].map((h, i) => (
                        <div key={i} style={{ height: `${h}%`}} className="w-1 bg-violet-500 rounded-full"></div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};