import React, { useState } from 'react';
import { User } from '../types';

interface SignUpProps {
  onSignUp: (user: User & { password?: string }) => void;
  onSwitchToLogin: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignUp, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find((u: any) => u.email === email);
    if (existingUser) {
      setError('An account with this email already exists.');
    } else {
      onSignUp({ email, password });
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full p-4 bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-black/10 dark:bg-white/5 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob delay-200"></div>

      <div className="relative z-10 w-full max-w-md flex flex-col gap-8 slide-up">
        
        <div className="text-center group flex flex-col items-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-hover shadow-lg shadow-primary/30 mb-4 transition-transform duration-300 transform group-hover:scale-110">
                <span className="text-4xl text-white material-symbols-outlined">person_add</span>
            </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Create Account</h1>
          <p className="mt-2 text-base font-medium text-gray-500 dark:text-gray-400">Join the StaffSync Platform</p>
        </div>

        <div className="w-full p-8 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl shadow-xl glass">
          <form className="flex flex-col gap-6 fade-in" onSubmit={handleSubmit}>
            <label className="flex flex-col w-full gap-2 group">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Email Address</span>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">mail</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g., alex@company.com"
                  className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                />
              </div>
            </label>

            <label className="flex flex-col w-full gap-2 group">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Password</span>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">lock</span>
                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create your password"
                  className="w-full h-12 pl-12 pr-12 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                />
                 <button
                  type="button"
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  className="absolute right-3 flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">{isPasswordVisible ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </label>
            
            <label className="flex flex-col w-full gap-2 group">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Confirm Password</span>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">lock_reset</span>
                <input
                  type={isConfirmPasswordVisible ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full h-12 pl-12 pr-12 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                  className="absolute right-3 flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    <span className="material-symbols-outlined text-[20px]">{isConfirmPasswordVisible ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </label>

            {error && (
              <div className="flex w-full items-center gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4 slide-up">
                <span className="text-destructive material-symbols-outlined">error</span>
                <p className="text-sm font-medium text-destructive">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 w-full flex justify-center items-center h-12 border border-transparent rounded-xl shadow-lg shadow-primary/30 text-base font-bold text-white bg-primary hover:bg-primary-hover hover:shadow-primary/50 focus:outline-none transition-all duration-200 hover-lift"
            >
              Sign Up For StaffSync
            </button>
          </form>
        </div>

        <div className="text-center p-4 rounded-full bg-surface-light/50 dark:bg-surface-dark/50 border border-gray-200 dark:border-gray-800 glass slide-up delay-100">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="font-bold text-primary hover:text-primary-hover transition-colors">
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
