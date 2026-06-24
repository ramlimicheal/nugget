import React, { useState, useEffect } from 'react';
import { Home, Compass, Mic, Map, User as UserIcon, Clock, Play, Heart, Moon, Sun, Sparkles, LayoutTemplate, Hash } from 'lucide-react';
import { MOCK_NUGGETS, MOCK_USERS, MOCK_PATHWAYS, CATEGORY_COLORS } from './constants';
import { Nugget, Tab, Category, Pathway, User } from './types';
import { AudioPlayer } from './components/AudioPlayer';
import { NuggetCard } from './components/NuggetCard';
import { RecordStudio } from './components/RecordStudio';
import { NuggetDetail } from './components/NuggetDetail';
import { DesignSystem } from './components/DesignSystem';
import { CategoryDetail } from './components/CategoryDetail';
import { PathwayDetail } from './components/PathwayDetail';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab | 'design'>('home');
  const [currentNugget, setCurrentNugget] = useState<Nugget | null>(null);
  
  // Navigation State
  const [selectedNugget, setSelectedNugget] = useState<Nugget | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<Pathway | null>(null);
  
  const [viewMode, setViewMode] = useState<'list' | 'detail' | 'category' | 'pathway'>('list');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [nuggets, setNuggets] = useState<Nugget[]>(MOCK_NUGGETS);
  const [currentUser] = useState<User>(MOCK_USERS.u1);

  // Theme Toggle Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handlePublish = (newNugget: Nugget) => {
    setNuggets([newNugget, ...nuggets]);
    setActiveTab('home');
  };

  const handlePlayNugget = (nugget: Nugget) => {
    setCurrentNugget(nugget);
  };

  const handleCardClick = (nugget: Nugget) => {
    setSelectedNugget(nugget);
    setViewMode('detail');
  };

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setViewMode('category');
  };

  const handlePathwayClick = (pathway: Pathway) => {
    setSelectedPathway(pathway);
    setViewMode('pathway');
  };

  const handleBackToFeed = () => {
    setViewMode('list');
    setSelectedNugget(null);
    setSelectedCategory(null);
    setSelectedPathway(null);
  };

  const handleNext = () => {
    if (!currentNugget) return;
    const currentIndex = nuggets.findIndex(n => n.id === currentNugget.id);
    if (currentIndex < nuggets.length - 1) {
      setCurrentNugget(nuggets[currentIndex + 1]);
    } else {
      setCurrentNugget(nuggets[0]); // Loop back to start
    }
  };

  const handlePrev = () => {
    if (!currentNugget) return;
    const currentIndex = nuggets.findIndex(n => n.id === currentNugget.id);
    if (currentIndex > 0) {
      setCurrentNugget(nuggets[currentIndex - 1]);
    }
  };

  const renderContent = () => {
    // 1. Nugget Detail View (Micro-Masterclass)
    if (viewMode === 'detail' && selectedNugget) {
      return (
        <NuggetDetail 
          nugget={selectedNugget} 
          allNuggets={nuggets}
          onBack={handleBackToFeed}
          onPlay={handlePlayNugget}
          onNuggetClick={handleCardClick}
          isPlaying={currentNugget?.id === selectedNugget.id}
        />
      );
    }

    // 2. Category Detail View (Browse Channel)
    if (viewMode === 'category' && selectedCategory) {
      return (
        <CategoryDetail 
          category={selectedCategory}
          nuggets={nuggets}
          onBack={handleBackToFeed}
          onNuggetClick={handleCardClick}
          currentNuggetId={currentNugget?.id}
        />
      );
    }

    // 3. Pathway Detail View
    if (viewMode === 'pathway' && selectedPathway) {
      return (
        <PathwayDetail 
          pathway={selectedPathway}
          nuggets={nuggets}
          onBack={handleBackToFeed}
          onNuggetClick={handleCardClick}
          currentNuggetId={currentNugget?.id}
        />
      );
    }

    // 4. Design System Page
    if (activeTab === 'design') {
      return <DesignSystem />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-12 pb-32 animate-in fade-in duration-500">
            
            {/* Daily Brief Concierge */}
            <section className="bg-gradient-to-r from-zinc-900 to-black dark:from-zinc-900 dark:to-zinc-950 rounded-lg p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-20">
                  <Sparkles className="w-64 h-64" />
               </div>
               <div className="relative z-10">
                  <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs mb-2">Daily Briefing</p>
                  <h1 className="text-3xl md:text-5xl font-black mb-6">Good Morning, {currentUser.name.split(' ')[0]}.</h1>
                  <p className="text-zinc-300 text-lg max-w-xl mb-8 font-medium">We've curated 3 nuggets to help you crush your <span className="text-white border-b border-white/30">Salary Negotiation</span> goals today.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {nuggets.slice(0, 3).map((n, i) => (
                          <div key={n.id} onClick={() => handleCardClick(n)} className="bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-md p-4 cursor-pointer transition-colors border border-white/5 group">
                              <div className="flex items-center gap-3 mb-3">
                                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">{i + 1}</div>
                                  <span className="text-xs font-bold text-zinc-300 uppercase">{Math.floor(n.duration / 60)} min</span>
                              </div>
                              <h4 className="font-bold text-sm leading-tight group-hover:underline">{n.title}</h4>
                          </div>
                      ))}
                  </div>
               </div>
            </section>

            {/* Hero / Featured */}
            <section>
              <div className="flex items-end justify-between mb-8 px-4 md:px-0">
                 <div>
                    <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter transition-colors">Trending Now</h2>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-2 font-medium">Community favorites this week.</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-0">
                {nuggets.slice(2, 5).map(nugget => (
                  <NuggetCard 
                    key={nugget.id} 
                    nugget={nugget} 
                    onClick={handleCardClick}
                    isPlaying={currentNugget?.id === nugget.id}
                  />
                ))}
              </div>
            </section>
            
            {/* New Arrivals */}
            <section>
               <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 px-4 md:px-0 tracking-tight transition-colors">Fresh Drops</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
                {nuggets.map(nugget => (
                  <NuggetCard 
                    key={nugget.id} 
                    nugget={nugget} 
                    onClick={handleCardClick}
                    isPlaying={currentNugget?.id === nugget.id}
                  />
                ))}
              </div>
            </section>
          </div>
        );
      case 'explore':
        return (
          <div className="pb-32 px-4 md:px-0 animate-in fade-in duration-500">
            <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter mb-10 transition-colors">Browse Channels</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
              {Object.values(Category).map((cat) => (
                <div 
                  key={cat} 
                  onClick={() => handleCategoryClick(cat)}
                  className={`group p-8 rounded-lg cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 relative overflow-hidden`}
                >
                   <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                      <div className="w-32 h-32 rounded-full bg-black dark:bg-white blur-2xl" />
                   </div>
                   <div className="relative z-10">
                     <div className="text-2xl font-black text-zinc-200 dark:text-zinc-700 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors mb-4">#</div>
                     <h3 className="font-bold text-xl text-zinc-900 dark:text-white tracking-tight transition-colors">{cat.replace(/([A-Z])/g, ' $1').trim()}</h3>
                     <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2 font-medium">
                        {nuggets.filter(n => n.category === cat).length} Nuggets
                     </p>
                   </div>
                </div>
              ))}
            </div>
            
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 tracking-tight transition-colors">Featured Mentors</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {Object.values(MOCK_USERS).map(user => (
                 <div key={user.id} className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-800 flex items-center gap-5 hover:border-zinc-900 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                   <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-zinc-50 dark:ring-zinc-800 group-hover:ring-zinc-200 dark:group-hover:ring-zinc-700 transition-all" />
                   <div>
                     <h4 className="font-bold text-lg text-zinc-900 dark:text-white transition-colors">{user.name}</h4>
                     <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">{user.bio}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        );
      case 'studio':
        return <RecordStudio currentUser={currentUser} onPublish={handlePublish} />;
      case 'pathways':
        return (
          <div className="pb-32 px-4 md:px-0 animate-in fade-in duration-500">
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tighter transition-colors">Structured Pathways</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mt-3 font-medium text-lg">Master a skill in 30 minutes or less.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-12">
              {MOCK_PATHWAYS.map(pathway => (
                <div 
                  key={pathway.id} 
                  onClick={() => handlePathwayClick(pathway)}
                  className="group bg-zinc-900 dark:bg-black rounded-lg overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[320px] transition-transform hover:scale-[1.01] duration-500 border border-zinc-800 cursor-pointer"
                >
                  <div className="relative w-full md:w-2/5 overflow-hidden">
                     <img 
                      src={pathway.coverImage} 
                      alt={pathway.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-900/40 to-transparent dark:from-black dark:via-black/40" />
                  </div>
                  
                  <div className="p-8 md:p-12 flex flex-col justify-center flex-1 text-white relative">
                    <div className="flex items-center gap-3 mb-6">
                       <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold tracking-widest rounded-sm uppercase">{pathway.level}</span>
                       <span className="text-xs text-zinc-400 font-mono flex items-center gap-1"><Clock className="w-3 h-3" /> {pathway.totalDuration} MIN</span>
                    </div>
                    <h3 className="font-black text-3xl md:text-5xl leading-[1.1] mb-6">{pathway.title}</h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 max-w-md font-medium">{pathway.description}</p>
                    
                    <div className="flex items-center justify-between mt-auto border-t border-white/10 pt-8">
                      <div className="flex items-center gap-3">
                         <img src={pathway.author.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-zinc-800"/>
                         <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{pathway.author.name}</span>
                      </div>
                      <button className="px-8 py-4 bg-white text-black text-xs font-black uppercase tracking-wider rounded-full hover:bg-zinc-200 transition-colors transform hover:translate-x-1 duration-200">
                        View Course
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="pb-32 px-4 md:px-0 animate-in fade-in duration-500">
             <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl shadow-zinc-200/50 dark:shadow-none border border-zinc-100 dark:border-zinc-800 p-8 md:p-12 text-center mb-12 relative overflow-hidden transition-colors">
                <div className="absolute top-0 left-0 right-0 h-40 bg-zinc-900 dark:bg-black" />
                <div className="relative z-10 pt-10">
                  <div className="relative inline-block">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-40 h-40 rounded-full mx-auto mb-6 border-8 border-white dark:border-zinc-900 shadow-2xl transition-colors" />
                    <button className="absolute bottom-6 right-0 bg-black text-white p-2 rounded-full border-4 border-white dark:border-zinc-900 dark:ring-1 dark:ring-white/20"><Mic className="w-4 h-4" /></button>
                  </div>
                  
                  <h1 className="text-4xl font-black text-zinc-900 dark:text-white mb-2 tracking-tight transition-colors">{currentUser.name}</h1>
                  <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-10 max-w-lg mx-auto text-lg">{currentUser.bio}</p>
                  
                  {/* Streak Heatmap */}
                  <div className="max-w-md mx-auto mb-10">
                      <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3 text-center">Learning Streak</div>
                      <div className="flex gap-1 justify-center flex-wrap">
                          {Array.from({ length: 52 }).map((_, i) => {
                              const intensity = Math.random() > 0.7 ? (Math.random() > 0.5 ? 'bg-emerald-500' : 'bg-emerald-300') : 'bg-zinc-100 dark:bg-zinc-800';
                              return <div key={i} className={`w-3 h-3 rounded-sm ${intensity}`} />
                          })}
                      </div>
                  </div>

                  <div className="flex justify-center gap-16 text-sm border-t border-zinc-100 dark:border-zinc-800 pt-10 max-w-2xl mx-auto">
                    <div className="text-center group cursor-pointer">
                      <div className="font-black text-zinc-900 dark:text-white text-3xl mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">{currentUser.followers}</div>
                      <div className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-widest">Followers</div>
                    </div>
                    <div className="text-center group cursor-pointer">
                       <div className="font-black text-zinc-900 dark:text-white text-3xl mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">12</div>
                       <div className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-widest">Nuggets</div>
                    </div>
                    <div className="text-center group cursor-pointer">
                       <div className="font-black text-zinc-900 dark:text-white text-3xl mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">840</div>
                       <div className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-widest">Mins Listened</div>
                    </div>
                  </div>
                </div>
             </div>
             
             <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6 px-2 transition-colors">Your Library</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {nuggets.filter(n => n.author.id === currentUser.id).map(n => (
                   <div key={n.id} onClick={() => handleCardClick(n)} className="flex items-center gap-6 bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-all cursor-pointer group hover:shadow-lg">
                      <img src={n.coverImage} className="w-24 h-24 rounded-md object-cover shadow-sm group-hover:shadow-md transition-shadow" />
                      <div>
                        <h4 className="font-bold text-zinc-900 dark:text-white text-xl leading-tight mb-2 transition-colors">{n.title}</h4>
                        <div className="flex gap-4 text-xs text-zinc-400 font-bold uppercase tracking-wider">
                          <span className="flex items-center gap-1"><Play className="w-3 h-3" /> {n.plays}</span>
                          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {n.likes}</span>
                        </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-full bg-zinc-50 dark:bg-black font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-500">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-80 bg-zinc-950 h-full fixed left-0 top-0 z-20 text-zinc-400 border-r border-zinc-800">
        <div className="p-10 flex items-center justify-between">
          <h1 className="text-3xl font-black text-white tracking-tighter flex items-center gap-3 select-none">
            <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center text-black font-bold text-xl shadow-[0_0_20px_rgba(255,255,255,0.3)]">N</div>
            Nugget.
          </h1>
        </div>
        
        <nav className="flex-1 px-6 space-y-3 mt-4">
          <SidebarItem icon={<Home />} label="Feed" active={activeTab === 'home' && viewMode === 'list'} onClick={() => {setActiveTab('home'); setViewMode('list');}} />
          <SidebarItem icon={<Compass />} label="Explore" active={activeTab === 'explore'} onClick={() => {setActiveTab('explore'); setViewMode('list');}} />
          <SidebarItem icon={<Map />} label="Pathways" active={activeTab === 'pathways'} onClick={() => {setActiveTab('pathways'); setViewMode('list');}} />
        </nav>
        
        <div className="px-6 pb-10 space-y-3">
            <div className="text-xs font-bold text-zinc-600 uppercase tracking-widest px-4 mb-4">Creator Zone</div>
            <SidebarItem icon={<Mic />} label="Studio" active={activeTab === 'studio'} onClick={() => {setActiveTab('studio'); setViewMode('list');}} />
            <SidebarItem icon={<UserIcon />} label="Profile" active={activeTab === 'profile'} onClick={() => {setActiveTab('profile'); setViewMode('list');}} />
            
            <div className="pt-8 px-4 space-y-4">
               {/* Design System Link (Dev Mode) */}
               <button 
                  onClick={() => setActiveTab('design')}
                  className={`flex items-center gap-3 text-sm font-bold transition-colors ${activeTab === 'design' ? 'text-white' : 'text-zinc-600 hover:text-white'}`}
               >
                   <LayoutTemplate className="w-4 h-4" />
                   <span>Design System</span>
               </button>

               <button 
                  onClick={toggleTheme}
                  className="flex items-center gap-3 text-sm font-bold text-zinc-600 hover:text-white transition-colors"
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
               </button>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-80 h-full overflow-y-auto no-scrollbar relative bg-zinc-50/50 dark:bg-black/50 transition-colors duration-500">
        <div className={`container mx-auto ${['detail', 'category'].includes(viewMode) ? 'max-w-none p-0' : 'max-w-6xl py-6 md:py-12 md:px-12'}`}>
           {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 flex justify-around p-4 z-40 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)] transition-colors">
        <MobileNavItem icon={<Home />} label="Home" active={activeTab === 'home' && viewMode === 'list'} onClick={() => {setActiveTab('home'); setViewMode('list');}} />
        <MobileNavItem icon={<Compass />} label="Explore" active={activeTab === 'explore'} onClick={() => {setActiveTab('explore'); setViewMode('list');}} />
        <MobileNavItem icon={<Mic />} label="Studio" active={activeTab === 'studio'} onClick={() => {setActiveTab('studio'); setViewMode('list');}} />
        <div className="flex flex-col items-center justify-center">
             <button onClick={toggleTheme} className="p-1 text-zinc-400 dark:text-zinc-500">
               {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
             </button>
             <span className="text-[10px] font-bold tracking-tight text-zinc-400 dark:text-zinc-500 mt-0.5">Theme</span>
        </div>
        <MobileNavItem icon={<UserIcon />} label="Profile" active={activeTab === 'profile'} onClick={() => {setActiveTab('profile'); setViewMode('list');}} />
      </nav>

      {/* Persistent Audio Player */}
      <AudioPlayer 
        nugget={currentNugget} 
        onClose={() => setCurrentNugget(null)} 
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-5 py-4 rounded-md transition-all duration-300 font-bold text-sm group relative overflow-hidden ${
        active 
        ? 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]' 
        : 'hover:bg-zinc-900 text-zinc-500 hover:text-zinc-300'
    }`}
  >
    <span className={`relative z-10 ${active ? 'text-black' : 'text-zinc-600 group-hover:text-zinc-400'}`}>
        {React.cloneElement(icon as React.ReactElement, { size: 22, strokeWidth: active ? 3 : 2 })}
    </span>
    <span className="relative z-10">{label}</span>
  </button>
);

const MobileNavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1.5 transition-colors ${active ? 'text-black dark:text-white' : 'text-zinc-400 dark:text-zinc-500'}`}
  >
    {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: active ? 2.5 : 2 })}
    <span className="text-[10px] font-bold tracking-tight">{label}</span>
  </button>
);