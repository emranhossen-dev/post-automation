'use client';

import React, { useState } from 'react';
import { WebsiteProductPost, FacebookAdVariation, PublishStatus } from '@/types/automation';
import { FacebookIcon as Facebook } from '@/components/icons/FacebookIcon';
import { Rocket, Globe, CheckCircle2, RefreshCw, Terminal, ExternalLink } from 'lucide-react';

interface PublishingPanelProps {
  websiteProduct: WebsiteProductPost;
  selectedFbAd: FacebookAdVariation;
  imageUrl: string;
  savedKeys: {
    fbPageId: string;
    fbAccessToken: string;
    websiteApiUrl: string;
  };
}

export const PublishingPanel: React.FC<PublishingPanelProps> = ({
  websiteProduct,
  selectedFbAd,
  imageUrl,
  savedKeys,
}) => {
  const [isPublishing, setIsPublishing] = useState(false);
  const [status, setStatus] = useState<PublishStatus>({
    websitePublished: false,
    facebookPublished: false,
    logs: [],
  });

  const addLog = (msg: string) => {
    setStatus((prev) => ({
      ...prev,
      logs: [...prev.logs, `[${new Date().toLocaleTimeString()}] ${msg}`],
    }));
  };

  const handlePublishAll = async () => {
    setIsPublishing(true);
    setStatus({ websitePublished: false, facebookPublished: false, logs: [] });

    addLog('Starting 1-click simultaneous publishing process...');

    // 1. Publish to Website
    try {
      addLog('Building website product payload...');
      const webRes = await fetch('/api/publish/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteProduct,
          imageUrl,
          websiteApiUrl: savedKeys.websiteApiUrl,
        }),
      });

      const webData = await webRes.json();
      if (webRes.ok && webData.success) {
        setStatus((prev) => ({
          ...prev,
          websitePublished: true,
          websiteUrl: webData.websiteUrl,
        }));
        addLog(`Website Post Success: ${webData.websiteUrl}`);
      } else {
        addLog(`Website Post Error: ${webData.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      addLog(`Website Post Error: ${err.message}`);
    }

    // 2. Publish to Facebook Page
    try {
      addLog(`Preparing Facebook Ad payload (${selectedFbAd.typeTitle})...`);
      const fbRes = await fetch('/api/publish/facebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ad: selectedFbAd,
          imageUrl,
          pageId: savedKeys.fbPageId,
          pageAccessToken: savedKeys.fbAccessToken,
        }),
      });

      const fbData = await fbRes.json();
      if (fbRes.ok && fbData.success) {
        setStatus((prev) => ({
          ...prev,
          facebookPublished: true,
          facebookPostId: fbData.facebookPostId,
        }));
        addLog(`Facebook Page Post Success! Post ID: ${fbData.facebookPostId}`);
      } else {
        addLog(`Facebook Page Post Error: ${fbData.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      addLog(`Facebook Post Error: ${err.message}`);
    }

    setIsPublishing(false);
    addLog('Publishing process completed.');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 font-mono space-y-5">
      
      {/* Panel Top */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20">
            <Rocket className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">One-Click Simultaneous Publishing</h3>
            <p className="text-xs text-slate-400 font-sans">
              Publish to Website and Facebook Page simultaneously
            </p>
          </div>
        </div>

        {/* Selected Summary Badge */}
        <div className="flex flex-wrap items-center gap-3 text-xs bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-blue-400">
            <Globe className="h-3.5 w-3.5" /> <span>Website: <strong className="text-white">{websiteProduct.slug}</strong></span>
          </div>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5 text-indigo-400">
            <Facebook className="h-3.5 w-3.5" /> <span>FB Ad: <strong className="text-white">{selectedFbAd.typeTitle}</strong></span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div>
        <button
          onClick={handlePublishAll}
          disabled={isPublishing}
          className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-emerald-500/10 flex items-center justify-center gap-2.5 transition-all duration-200 disabled:opacity-50 active:scale-[0.99] font-sans"
        >
          {isPublishing ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin text-slate-950" />
              <span>Publishing to Website & Facebook Page...</span>
            </>
          ) : (
            <>
              <Rocket className="h-4 w-4 text-slate-950" />
              <span>Publish Now (Website & Facebook Page)</span>
            </>
          )}
        </button>
      </div>

      {/* Live Status Cards */}
      {(status.websitePublished || status.facebookPublished) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono animate-in fade-in">
          
          <div className={`p-3.5 rounded-xl border ${status.websitePublished ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-emerald-400" /> Website Status:
              </span>
              {status.websitePublished && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            </div>
            <p className="text-[11px] truncate">
              {status.websitePublished ? `Published: ${status.websiteUrl}` : 'Pending...'}
            </p>
            {status.websiteUrl && (
              <a
                href={status.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:underline mt-1.5 font-sans"
              >
                View Product Page <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className={`p-3.5 rounded-xl border ${status.facebookPublished ? 'bg-blue-500/10 border-blue-500/30 text-blue-300' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold flex items-center gap-1.5">
                <Facebook className="h-4 w-4 text-blue-400" /> Facebook Page Status:
              </span>
              {status.facebookPublished && <CheckCircle2 className="h-4 w-4 text-blue-400" />}
            </div>
            <p className="text-[11px]">
              {status.facebookPublished ? `Live Post ID: ${status.facebookPostId}` : 'Pending...'}
            </p>
          </div>

        </div>
      )}

      {/* Terminal Logs */}
      {status.logs.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-[11px] font-mono space-y-1 text-slate-300">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-sans font-semibold pb-1.5 border-b border-slate-800 mb-1">
            <Terminal className="h-3.5 w-3.5 text-slate-400" /> Execution Logs
          </div>
          {status.logs.map((log, idx) => (
            <div key={idx} className="leading-relaxed">
              {log}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
