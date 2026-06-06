import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

function Navbar() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const location = useLocation();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-teal-500 shadow-lg shadow-indigo-500/20 text-white">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h9l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z" />
              <path d="M14 3v5h5" />
              <path d="M9.5 14h5" />
              <path d="M9.5 18h5" />
              <path d="M9.5 10h2" />
            </svg>
          </span>
          <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 dark:from-indigo-400 dark:via-purple-400 dark:to-teal-300 tracking-tight animate-gradient-x bg-[length:200%_auto]">ResuMind</span>
        </Link>

        <div className="flex items-center space-x-2 md:space-x-6">
          <div className="hidden md:flex items-center space-x-6 mr-4">
            {isHome && (
              <>
                <a href="#features" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a>
                <a href="#how-it-works" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">How it Works</a>
              </>
            )}
            {!isHome && (
              <Link to="/" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
            )}
          </div>

          <button onClick={toggleTheme} className="relative inline-flex h-11 w-24 items-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 transition-all duration-300 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500" aria-label="Toggle Theme">
            <span className={`absolute left-1 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white dark:bg-slate-950 shadow transition-transform duration-300 ${theme === 'dark' ? 'translate-x-12' : 'translate-x-0'}`} />
            <span className="relative z-10 flex w-full items-center justify-between px-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span className={`transition-colors ${theme === 'light' ? 'text-indigo-600' : 'text-slate-400'}`}>☀️</span>
              <span className={`transition-colors ${theme === 'dark' ? 'text-indigo-400' : 'text-slate-400'}`}>🌙</span>
            </span>
          </button>
          
          {user ? (
            <div className="flex items-center space-x-4 border-l border-slate-300 dark:border-slate-700 pl-4 md:pl-6">
              <Link to="/dashboard" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden sm:block">Dashboard</Link>
              <Link to="/analyze" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden sm:block">Analyze</Link>
              
              <div className="flex items-center space-x-3 bg-white/50 dark:bg-slate-800/50 py-1.5 px-3 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <button type="button" onClick={logout} className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-500 transition-colors">Logout</button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3 border-l border-slate-300 dark:border-slate-700 pl-4 md:pl-6">
              <Link to="/login" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden sm:block">Log in</Link>
              <Link to="/register" className="btn-primary py-2 px-5 text-sm rounded-full shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 transform hover:-translate-y-0.5">Get Started</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
