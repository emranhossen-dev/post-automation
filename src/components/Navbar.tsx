'use client';

import React from 'react';
import { Settings, Zap, Globe, Share2, Terminal } from 'lucide-react';

interface NavbarProps {
  onOpenSettings: () => void;
  hasApiKeys: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSettings, hasApiKeys }) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-900/90 border-b border-slate-800 text-slate-100 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Terminal className="h-4 w-4 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base tracking-tight text-white font-mono">AutoShop AI</h1>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v1.1 Auto-Detect
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans hidden sm:block">Content & Social Ad Automation Engine</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3 text-xs text-slate-400 font-sans">
            <span className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
              <Globe className="h-3.5 w-3.5 text-blue-400" /> Web Content
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
              <Share2 className="h-3.5 w-3.5 text-indigo-400" /> 5x FB Ads
            </span>
          </div>

          <button
            onClick={onOpenSettings}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all active:scale-95 shadow-sm font-sans"
          >
            <Settings className="h-4 w-4 text-slate-400" />
            <span>API & Config</span>
            {hasApiKeys ? (
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
