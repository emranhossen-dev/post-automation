'use client';

import React, { useState } from 'react';
import { X, Key, Globe, CheckCircle2 } from 'lucide-react';
import { FacebookIcon as Facebook } from '@/components/icons/FacebookIcon';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedKeys: {
    geminiKey: string;
    openaiKey: string;
    fbPageId: string;
    fbAccessToken: string;
    websiteApiUrl: string;
  };
  onSave: (keys: {
    geminiKey: string;
    openaiKey: string;
    fbPageId: string;
    fbAccessToken: string;
    websiteApiUrl: string;
  }) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  savedKeys,
  onSave,
}) => {
  const [form, setForm] = useState(savedKeys);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150 font-mono">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Key className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">API Keys & Publishing Config</h2>
              <p className="text-[11px] text-slate-400 font-sans">Configure AI keys and direct publishing endpoints</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs max-h-[80vh] overflow-y-auto font-mono">
          
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 flex items-start gap-2 text-[11px] font-sans">
            <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
            <span>
              <strong>Smart Auto-Detect Active:</strong> Keys are optional for testing! If blank, fallback generator runs automatically.
            </span>
          </div>

          {/* AI Keys */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <Key className="h-3.5 w-3.5 text-indigo-400" /> AI Generation Keys
            </label>
            
            <div>
              <span className="text-slate-400 block mb-1">Google Gemini API Key</span>
              <input
                type="password"
                placeholder="AQ.Ab8RN..."
                value={form.geminiKey}
                onChange={(e) => setForm({ ...form, geminiKey: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 transition-all font-mono"
              />
            </div>

            <div>
              <span className="text-slate-400 block mb-1">OpenAI API Key (GPT-4o)</span>
              <input
                type="password"
                placeholder="sk-proj-..."
                value={form.openaiKey}
                onChange={(e) => setForm({ ...form, openaiKey: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 transition-all font-mono"
              />
            </div>
          </div>

          {/* Facebook Integration */}
          <div className="space-y-2.5 pt-3 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <Facebook className="h-3.5 w-3.5 text-blue-400" /> Facebook Page Auto-Posting
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 block mb-1">FB Page ID</span>
                <input
                  type="text"
                  placeholder="100987654321..."
                  value={form.fbPageId}
                  onChange={(e) => setForm({ ...form, fbPageId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
              </div>
              <div>
                <span className="text-slate-400 block mb-1">Page Access Token</span>
                <input
                  type="password"
                  placeholder="EAAX..."
                  value={form.fbAccessToken}
                  onChange={(e) => setForm({ ...form, fbAccessToken: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
              </div>
            </div>
          </div>

          {/* Website Connector */}
          <div className="space-y-2.5 pt-3 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <Globe className="h-3.5 w-3.5 text-emerald-400" /> Website API Connector
            </label>

            <div>
              <span className="text-slate-400 block mb-1">Website Endpoint URL</span>
              <input
                type="url"
                placeholder="https://your-store.com/api/products"
                value={form.websiteApiUrl}
                onChange={(e) => setForm({ ...form, websiteApiUrl: e.target.value })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500 transition-all font-mono"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800 font-sans">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-all"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
