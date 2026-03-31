import React from 'react';

interface TopNavProps {
    title: string;
}

const TopNav: React.FC<TopNavProps> = ({ title }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200/50 dark:border-gray-800/50 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md px-6 lg:px-10 py-4 sticky top-0 z-30 slide-up transition-colors">
      <div className="flex items-center gap-4 text-gray-900 dark:text-white">
        <h2 className="text-2xl font-black leading-tight tracking-tight slide-up delay-100">{title}</h2>
      </div>
      <div className="flex flex-1 justify-end items-center gap-6">
        <label className="hidden md:flex flex-col min-w-40 !h-12 max-w-sm flex-1 group slide-up delay-200">
          <div className="flex w-full flex-1 items-stretch rounded-xl bg-gray-100 dark:bg-gray-800/80 border border-transparent transition-all group-focus-within:border-primary/50 group-focus-within:ring-2 group-focus-within:ring-primary/20">
            <div className="text-gray-400 flex items-center justify-center pl-4 rounded-l-xl transition-colors group-focus-within:text-primary">
              <span className="material-symbols-outlined text-xl">search</span>
            </div>
            <input className="w-full h-full bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none px-4 text-sm font-medium" placeholder="Search across StaffSync..." />
          </div>
        </label>
        
        <div className="flex gap-4 slide-up delay-300">
          <button className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-900/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">notifications</span>
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(255,107,0,0.5)]"></span>
          </button>
          
          <button className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-900/50 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors group">
            <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">help_outline</span>
          </button>
        </div>
        
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-primary/80 to-primary shadow-lg shadow-primary/20 ring-2 ring-transparent hover:ring-primary/50 cursor-pointer transition-all hover-lift slide-up delay-300">
             <span className="material-symbols-outlined text-white">person</span>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
