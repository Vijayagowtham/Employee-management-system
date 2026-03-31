import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToSignUp: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      onLogin({ email: user.email });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark p-4 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob delay-100"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-black/10 dark:bg-white/5 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob delay-200"></div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8 slide-up">
        <div className="text-center group">
          <div className="flex items-center justify-center gap-3 mb-4 transition-transform duration-300 transform group-hover:scale-110">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-hover shadow-lg shadow-primary/30">
              <span className="text-4xl text-white material-symbols-outlined">sync</span>
            </div>
            <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-tight">StaffSync</p>
          </div>
          <p className="text-gray-900 dark:text-gray-100 text-2xl font-bold leading-tight">Welcome Back</p>
          <p className="text-gray-500 dark:text-gray-400 text-base font-medium mt-2">Sign in to access your workspace</p>
        </div>

        <div className="w-full p-8 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 glass">
          <form className="flex flex-col gap-6 fade-in" onSubmit={handleSubmit}>
            <label className="flex flex-col w-full gap-2 group">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Email Address</span>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">mail</span>
                <input
                  className="w-full h-12 pl-12 pr-4 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                  placeholder="Enter your email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </label>

            <label className="flex flex-col w-full gap-2 group">
              <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold transition-colors group-focus-within:text-primary">Password</span>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-gray-400 material-symbols-outlined transition-colors group-focus-within:text-primary">lock</span>
                <input
                  className="w-full h-12 pl-12 pr-12 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200"
                  placeholder="Enter your password"
                  type={isPasswordVisible ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  className="absolute right-3 flex items-center justify-center w-8 h-8 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">{isPasswordVisible ? 'visibility_off' : 'visibility'}</span>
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
              className="mt-2 flex w-full items-center justify-center h-12 rounded-xl bg-primary text-white text-base font-bold shadow-lg shadow-primary/30 hover:bg-primary-hover hover:shadow-primary/50 transition-all duration-200 hover-lift"
            >
              Sign In
            </button>
          </form>
        </div>

        <div className="text-center p-4 rounded-full bg-surface-light/50 dark:bg-surface-dark/50 border border-gray-200 dark:border-gray-800 glass slide-up delay-100">
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
            New to StaffSync?{' '}
            <button onClick={onSwitchToSignUp} className="font-bold text-primary hover:text-primary-hover transition-colors">
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;