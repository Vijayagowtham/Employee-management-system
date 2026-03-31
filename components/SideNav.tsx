import React from 'react';
import { User } from '../types';

type View = 'dashboard' | 'employees' | 'attendance' | 'profile';

interface SideNavProps {
  activeView: View;
  onNavigate: (view: View) => void;
  onLogout: () => void;
  currentUser: User | null;
}

const NavItem: React.FC<{
  icon: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
  delay?: string;
}> = ({ icon, label, isActive, onClick, delay = '' }) => (
  <button
    onClick={onClick}
    className={`group relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 slide-up ${delay} ${
      isActive
        ? 'bg-primary/10 text-primary dark:text-primary'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/80 hover:text-gray-900 dark:hover:text-white'
    }`}
  >
    {isActive && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-r-full" />
    )}
    <span className={`material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110 ${isActive ? 'fill' : ''}`}>{icon}</span>
    <p className="text-sm font-bold tracking-wide">{label}</p>
  </button>
);

const SideNav: React.FC<SideNavProps> = ({ activeView, onNavigate, onLogout, currentUser }) => {
  return (
    <aside className="relative flex h-screen min-h-[700px] w-72 flex-col justify-between bg-surface-light dark:bg-surface-dark p-6 border-r border-gray-200 dark:border-gray-800/60 sticky top-0 z-40 transition-colors">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3 px-2 group cursor-pointer fade-in">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-hover shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:rotate-6">
            <span className="material-symbols-outlined text-white text-2xl">sync</span>
          </div>
          <h1 className="text-gray-900 dark:text-white text-2xl font-black tracking-tight">StaffSync</h1>
        </div>
        
        <div className="flex flex-col gap-2">
          <p className="px-2 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 fade-in delay-100">Main Menu</p>
          <NavItem icon="dashboard" label="Overview" isActive={activeView === 'dashboard'} onClick={() => onNavigate('dashboard')} delay="delay-100" />
          <NavItem icon="groups" label="Personnel" isActive={activeView === 'employees'} onClick={() => onNavigate('employees')} delay="delay-200" />
          <NavItem icon="event_available" label="Attendance" isActive={activeView === 'attendance'} onClick={() => onNavigate('attendance')} delay="delay-300" />
        </div>
      </div>
      
      <div className="flex flex-col gap-2 relative slide-up delay-300">
         <p className="px-2 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2">Account</p>
         <NavItem icon="Settings" label="Preferences" isActive={activeView === 'profile'} onClick={() => onNavigate('profile')} />
         
        <div className="flex flex-col bg-gray-50 dark:bg-black/40 rounded-2xl p-4 mt-2 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg shadow-inner">
               {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex flex-col overflow-hidden">
              <h1 className="text-gray-900 dark:text-white text-sm font-bold truncate">{currentUser?.name || currentUser?.email}</h1>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-medium truncate">{currentUser?.role || 'Administrator'}</p>
            </div>
          </div>
          
          <button 
            onClick={onLogout} 
            className="flex items-center gap-2 justify-center w-full px-3 py-2 rounded-lg text-destructive hover:bg-destructive/10 hover:text-red-600 transition-colors group"
          >
            <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">logout</span>
            <p className="text-sm font-bold">Sign Out</p>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SideNav;