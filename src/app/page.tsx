'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { SettingsModal } from '@/components/SettingsModal';
import { ProductInputForm } from '@/components/ProductInputForm';
import { WebsitePreviewTab } from '@/components/WebsitePreviewTab';
import { FacebookAdsPreviewTab } from '@/components/FacebookAdsPreviewTab';
import { PublishingPanel } from '@/components/PublishingPanel';
import { RawProductInput, AIGeneratedOutput, WebsiteProductPost } from '@/types/automation';
import { Globe, Sparkles, Terminal, Code2 } from 'lucide-react';
import { FacebookIcon as Facebook } from '@/components/icons/FacebookIcon';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [savedKeys, setSavedKeys] = useState({
    geminiKey: '',
    openaiKey: '',
    fbPageId: '',
    fbAccessToken: '',
    websiteApiUrl: '',
  });

  const [inputData, setInputData] = useState<RawProductInput | null>(null);
  const [generatedOutput, setGeneratedOutput] = useState<AIGeneratedOutput | null>(null);
  const [selectedAdId, setSelectedAdId] = useState<string>('ad-1');
  const [activeTab, setActiveTab] = useState<'website' | 'facebook'>('facebook');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (input: RawProductInput) => {
    setIsLoading(true);
    setInputData(input);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          geminiKey: savedKeys.geminiKey,
          openaiKey: savedKeys.openaiKey,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setGeneratedOutput(json.data);
        if (json.data.fbAdVariations?.length > 0) {
          setSelectedAdId(json.data.fbAdVariations[0].id);
        }
      } else {
        alert(`Generation Error: ${json.error || 'Failed to generate content'}`);
      }
    } catch (err: any) {
      alert(`Error calling generator: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateWebsiteProduct = (updated: WebsiteProductPost) => {
    if (!generatedOutput) return;
    setGeneratedOutput({
      ...generatedOutput,
      websiteProduct: updated,
    });
  };

  const handleUpdateAdText = (adId: string, updatedHeadline: string, updatedCaption: string) => {
    if (!generatedOutput) return;
    const updatedVariations = generatedOutput.fbAdVariations.map((ad) =>
      ad.id === adId ? { ...ad, headline: updatedHeadline, captionText: updatedCaption } : ad
    );
    setGeneratedOutput({
      ...generatedOutput,
      fbAdVariations: updatedVariations,
    });
  };

  const selectedFbAd =
    generatedOutput?.fbAdVariations.find((a) => a.id === selectedAdId) ||
    generatedOutput?.fbAdVariations[0];

  const hasApiKeys = Boolean(savedKeys.geminiKey || savedKeys.openaiKey);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-16">
      
      {/* Navbar Header */}
      <Navbar onOpenSettings={() => setIsSettingsOpen(true)} hasApiKeys={hasApiKeys} />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-8 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-2.5 font-mono">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <Terminal className="h-3.5 w-3.5" />
              <span>Developer-Grade E-Commerce Content Automation</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Single-Input Auto-Detection & 1-Click Publishing Platform
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
              Paste your raw product notes in the single input area. AI will auto-detect title, category, pricing, specs, and generate Website Listing + 5 Facebook Ad Variations. Edit any field anytime before 1-click publishing.
            </p>
          </div>
        </div>

        {/* Section 1: Single Input Form */}
        <ProductInputForm onGenerate={handleGenerate} isLoading={isLoading} />

        {/* Section 2: AI Generated Output Tabs & Editable Dashboard */}
        {generatedOutput && inputData && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Output Tab Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 font-mono">
                  <Code2 className="h-5 w-5 text-indigo-400" />
                  <span>Auto-Detected Content & Ad Variations</span>
                </h3>
              </div>

              {/* Tab Switcher */}
              <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs w-full sm:w-auto font-mono">
                <button
                  onClick={() => setActiveTab('facebook')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                    activeTab === 'facebook'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Facebook className="h-3.5 w-3.5" />
                  <span>Facebook Ads (5x)</span>
                </button>

                <button
                  onClick={() => setActiveTab('website')}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                    activeTab === 'website'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Website Product Post</span>
                </button>
              </div>
            </div>

            {/* Selected Tab Content */}
            {activeTab === 'facebook' ? (
              <FacebookAdsPreviewTab
                variations={generatedOutput.fbAdVariations}
                selectedAdId={selectedAdId}
                onSelectAd={setSelectedAdId}
                imageUrl={inputData.imageUrl || ''}
                price={generatedOutput.websiteProduct.price}
                onUpdateAdText={handleUpdateAdText}
              />
            ) : (
              <WebsitePreviewTab
                data={generatedOutput.websiteProduct}
                imageUrl={inputData.imageUrl || ''}
                onUpdateWebsiteProduct={handleUpdateWebsiteProduct}
              />
            )}

            {/* Section 3: One-Click Publishing Panel */}
            {selectedFbAd && (
              <PublishingPanel
                websiteProduct={generatedOutput.websiteProduct}
                selectedFbAd={selectedFbAd}
                imageUrl={inputData.imageUrl || ''}
                savedKeys={savedKeys}
              />
            )}

          </div>
        )}

      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        savedKeys={savedKeys}
        onSave={setSavedKeys}
      />
    </div>
  );
}
