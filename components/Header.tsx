
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-6 border-b border-slate-100 bg-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">RESTORATION PRO</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">Facial Fidelity Engine</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition-colors">Analyzer</a>
          <a href="#" className="hover:text-slate-900 transition-colors">History</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Documentation</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
