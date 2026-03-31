import React, { useState } from 'react';
import { User } from '../types';

interface UserProfilePageProps {
  currentUser: User;
  onUpdateUser: (updatedUser: User) => void;
}

const UserProfilePage: React.FC<UserProfilePageProps> = ({ currentUser, onUpdateUser }) => {
  const [name, setName] = useState(currentUser.name || '');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...currentUser, name });
    alert('Profile updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 slide-up">
         <div>
             <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Profile Preferences</h1>
             <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Manage your account details and settings.</p>
         </div>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl glass overflow-hidden slide-up delay-100">
        
        {/* Profile Header Block */}
        <div className="relative h-32 md:h-48 bg-gradient-to-r from-primary/80 to-primary-hover w-full overflow-hidden">
             <div className="absolute top-[-50%] left-[-10%] w-64 h-64 bg-white/20 rounded-full mix-blend-overlay filter blur-xl"></div>
             <div className="absolute bottom-[-50%] right-[-10%] w-64 h-64 bg-black/20 rounded-full mix-blend-overlay filter blur-xl"></div>
        </div>
        
        <div className="px-6 md:px-10 pb-8 relative">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16 md:-mt-20 mb-8">
                <div className="relative flex items-center justify-center w-32 h-32 rounded-full border-4 border-surface-light dark:border-surface-dark bg-gray-100 dark:bg-gray-800 text-6xl font-black text-gray-400 dark:text-gray-500 shadow-lg">
                    {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></div>
                </div>
                <div className="flex-1 pb-2">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">{currentUser.name || 'User'}</h2>
                    <p className="text-sm font-bold text-primary uppercase tracking-wider">{currentUser.role || 'Administrator'}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col w-full gap-2 group">
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Full Name</span>
                    <div className="relative flex items-center w-full">
                      <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">person</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                        placeholder="e.g., Jane Doe"
                      />
                    </div>
                  </label>
                  
                  <label className="flex flex-col w-full gap-2 group opacity-60">
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">Role</span>
                    <div className="relative flex items-center w-full">
                      <span className="absolute left-4 text-gray-400 material-symbols-outlined">badge</span>
                      <input
                        type="text"
                        value={currentUser.role || 'Employee'}
                        disabled
                        className="w-full h-12 pl-12 pr-4 bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      />
                    </div>
                  </label>
              </div>

              <label className="flex flex-col w-full gap-2 group opacity-60">
                 <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">Email Address</span>
                 <div className="relative flex items-center w-full">
                    <span className="absolute left-4 text-gray-400 material-symbols-outlined">mail</span>
                    <input
                      type="email"
                      value={currentUser.email}
                      disabled
                      className="w-full h-12 pl-12 pr-4 bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-500 dark:text-gray-400 cursor-not-allowed"
                    />
                 </div>
                 <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mt-1">
                     <span className="material-symbols-outlined text-[14px]">info</span>
                     Email address cannot be changed.
                 </p>
              </label>

              <div className="flex justify-end pt-6 mt-2 border-t border-gray-100 dark:border-gray-800/60">
                <button
                  type="submit"
                  className="flex items-center gap-2 h-12 px-6 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all hover-lift"
                >
                  <span className="material-symbols-outlined text-lg">save</span>
                  Save Changes
                </button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
