import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="glass-panel p-6 sticky top-28">
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-200 mb-4 tracking-tight">Quick Actions</h2>
      <ul className="space-y-3">
        <li>
          <Link to="/analyze" className="w-full text-left flex items-center space-x-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            <span className="font-medium text-sm">Upload Resume</span>
          </Link>
        </li>
        <li>
          <a href="#history" className="w-full text-left flex items-center space-x-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            <span className="font-medium text-sm">Analysis History</span>
          </a>
        </li>
        <li>
          <Link to="/analyze" className="w-full text-left flex items-center space-x-3 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            <span className="font-medium text-sm">Improve Keywords</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
