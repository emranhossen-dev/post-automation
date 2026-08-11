'use client';

import React, { useState } from 'react';
import { RawProductInput } from '@/types/automation';
import { Wand2, RefreshCw, Image as ImageIcon, Terminal, Code2 } from 'lucide-react';

interface ProductInputFormProps {
  onGenerate: (input: RawProductInput) => void;
  isLoading: boolean;
}

export const ProductInputForm: React.FC<ProductInputFormProps> = ({ onGenerate, isLoading }) => {
  const [rawText, setRawText] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const loadPreset = (presetType: 'watch' | 'earbuds') => {
    if (presetType === 'watch') {
      setRawText(
        'T900 Ultra Smartwatch\nOffer Price: BDT 1450\nRegular Price: BDT 2200\nCategory: Gadgets & Electronics\nFeatures: 2.09 inch HD display, bluetooth calling, wireless charger, zinc alloy metal body, IP67 water resistant, 3 days battery standby.'
      );
      setImageUrl('https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop');
    } else {
      setRawText(
        'AirBass Pro Wireless Earbuds\nOffer Price: BDT 990\nRegular Price: BDT 1500\nCategory: Audio & Sound\nFeatures: Active Noise Cancellation (ANC), 30H total playtime, Type-C fast charging, deep bass driver, low latency gaming mode.'
      );
      setImageUrl('https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;
    onGenerate({
      rawText: rawText.trim(),
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-4 sm:p-6 text-slate-100 font-mono space-y-5">
      
      {/* Top Header & Presets */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">Raw Product Input</h2>
            <p className="text-[11px] text-slate-400 font-sans">
              Paste or type your product notes below. Pricing, category & specs will be auto-detected.
            </p>
          </div>
        </div>

        {/* Preset Loaders */}
        <div className="flex items-center gap-2 text-xs w-full sm:w-auto justify-end">
          <span className="text-slate-500 text-[11px] font-sans">Presets:</span>
          <button
            type="button"
            onClick={() => loadPreset('watch')}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 transition-colors text-[11px]"
          >
            [Sample: Smartwatch]
          </button>
          <button
            type="button"
            onClick={() => loadPreset('earbuds')}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-purple-300 border border-slate-700 transition-colors text-[11px]"
          >
            [Sample: Earbuds]
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Single Primary Input Area (Increased Height) */}
        <div>
          <label className="block text-xs text-slate-300 font-semibold mb-1.5 flex items-center justify-between">
            <span>Raw Details & Specs (Single Input Field)</span>
            <span className="text-[10px] text-indigo-400 font-sans">*Auto-detection enabled</span>
          </label>
          <textarea
            rows={7}
            required
            placeholder="Paste all raw info here (e.g. Product Name, Price, Specs, Features, Warranty, Target Audience)..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600 leading-relaxed font-mono min-h-[160px]"
          />
        </div>

        {/* Optional Image URL Input & Thumbnail */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center pt-1">
          <div className="md:col-span-3">
            <label className="block text-xs text-slate-300 font-medium mb-1">
              Product Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://example.com/product-photo.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600 font-mono"
            />
          </div>

          {/* Thumbnail preview */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-2 h-16 flex items-center justify-center">
            {imageUrl ? (
              <img src={imageUrl} alt="Preview" className="h-full w-full object-cover rounded" />
            ) : (
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-sans">
                <ImageIcon className="h-4 w-4" />
                <span>No image</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading || !rawText.trim()}
            className="w-full py-3.5 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] font-sans"
          >
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin text-white" />
                <span>Auto-Detecting Details & Generating Ads...</span>
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 text-white" />
                <span>Auto-Detect & Generate Product Listing + 5 Facebook Ads</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};
