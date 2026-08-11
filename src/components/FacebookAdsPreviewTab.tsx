'use client';

import React, { useState } from 'react';
import { FacebookAdVariation } from '@/types/automation';
import { FacebookIcon as Facebook } from '@/components/icons/FacebookIcon';
import { Copy, Sparkles, Tag, Clock, Award, MessageSquare, Edit3, Check } from 'lucide-react';

interface FacebookAdsPreviewTabProps {
  variations: FacebookAdVariation[];
  selectedAdId: string;
  onSelectAd: (adId: string) => void;
  imageUrl: string;
  price: string;
  onUpdateAdText?: (adId: string, updatedHeadline: string, updatedCaption: string) => void;
}

export const FacebookAdsPreviewTab: React.FC<FacebookAdsPreviewTabProps> = ({
  variations,
  selectedAdId,
  onSelectAd,
  imageUrl,
  price,
  onUpdateAdText,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editHeadline, setEditHeadline] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleStartEdit = (ad: FacebookAdVariation) => {
    setEditingId(ad.id);
    setEditHeadline(ad.headline);
    setEditCaption(ad.captionText);
  };

  const handleSaveEdit = (adId: string) => {
    if (onUpdateAdText) {
      onUpdateAdText(adId, editHeadline, editCaption);
    }
    setEditingId(null);
  };

  const handleCopyText = (ad: FacebookAdVariation) => {
    const textToCopy = `${ad.headline ? ad.headline + '\n\n' : ''}${ad.captionText}\n\n${ad.callToAction}\n\n${ad.hashtags.join(' ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(ad.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'short_punchy': return <Tag className="h-3.5 w-3.5 text-indigo-400" />;
      case 'problem_solving': return <Sparkles className="h-3.5 w-3.5 text-amber-400" />;
      case 'storytelling': return <Award className="h-3.5 w-3.5 text-purple-400" />;
      case 'urgency_discount': return <Clock className="h-3.5 w-3.5 text-emerald-400" />;
      default: return <Tag className="h-3.5 w-3.5 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6 font-mono">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 text-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-400 border border-blue-600/20">
            <Facebook className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">Facebook Ad Variations (5x Posts)</h3>
            <p className="text-xs text-slate-400 font-sans">
              Select 1 ad variation to publish to your Facebook Page in 1-click
            </p>
          </div>
        </div>

        <div className="text-xs bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 font-medium self-stretch sm:self-auto text-center">
          Active Selection: <span className="text-indigo-400 font-bold">{variations.find(v => v.id === selectedAdId)?.typeTitle || 'None'}</span>
        </div>
      </div>

      {/* Grid of 5 Ad Variations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {variations.map((ad) => {
          const isSelected = ad.id === selectedAdId;
          const isEditing = editingId === ad.id;

          return (
            <div
              key={ad.id}
              onClick={() => onSelectAd(ad.id)}
              className={`relative bg-slate-900 border rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-indigo-500 ring-2 ring-indigo-500/30 shadow-xl shadow-indigo-500/10 bg-slate-900/90'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              
              {/* Top Selector & Badge Label */}
              <div className="p-3 border-b border-slate-800/80 flex items-center justify-between bg-slate-950/60">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="selectedFbAd"
                    checked={isSelected}
                    onChange={() => onSelectAd(ad.id)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 bg-slate-950 border-slate-700"
                  />
                  <span className="text-[11px] font-bold text-slate-200 flex items-center gap-1.5">
                    {getBadgeIcon(ad.type)}
                    {ad.typeTitle}
                  </span>
                </div>

                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {ad.badgeLabel}
                </span>
              </div>

              {/* Generated Ad Image Banner (With Price Tag Overlay) */}
              <div className="relative aspect-video w-full bg-slate-950 overflow-hidden border-b border-slate-800">
                <img src={imageUrl} alt={ad.headline} className="w-full h-full object-cover" />
                
                {/* Banner Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-between p-3">
                  <div className="self-end">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/90 text-white border border-slate-700 uppercase tracking-wider">
                      {ad.badgeLabel}
                    </span>
                  </div>

                  <div className="bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-700/60 text-[11px]">
                    <p className="font-bold text-white truncate">{ad.headline}</p>
                    <div className="flex items-center justify-between mt-1 text-[10px]">
                      <span className="text-slate-400">Offer Price:</span>
                      <span className="font-extrabold text-emerald-400">{price}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ad Text Copy & Editing */}
              <div className="p-3.5 space-y-2.5 text-[11px] flex-1 flex flex-col justify-between">
                <div>
                  {isEditing ? (
                    <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                      <label className="text-[10px] text-slate-400 font-sans block">Ad Headline</label>
                      <input
                        type="text"
                        value={editHeadline}
                        onChange={(e) => setEditHeadline(e.target.value)}
                        className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-slate-100 font-bold text-xs"
                      />

                      <label className="text-[10px] text-slate-400 font-sans block">Ad Caption</label>
                      <textarea
                        rows={4}
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        className="w-full p-2 bg-slate-950 border border-slate-700 rounded text-slate-200 text-[11px]"
                      />

                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 text-[10px] text-slate-400 hover:text-slate-200 font-sans"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(ad.id)}
                          className="px-3 py-1 text-[10px] bg-indigo-600 text-white font-medium rounded hover:bg-indigo-500 font-sans"
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="font-bold text-white text-xs mb-1 line-clamp-1">{ad.headline}</h4>
                      <p className="text-slate-300 whitespace-pre-line leading-relaxed text-[11px] line-clamp-5">
                        {ad.captionText}
                      </p>
                    </>
                  )}

                  {/* Call to Action */}
                  <div className="mt-2 p-2 bg-slate-950 rounded-lg border border-slate-800 text-[10px] text-indigo-300 font-medium flex items-center gap-1.5">
                    <MessageSquare className="h-3 w-3 text-indigo-400 shrink-0" />
                    <span>{ad.callToAction}</span>
                  </div>

                  {/* Hashtags */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {ad.hashtags.map((h, i) => (
                      <span key={i} className="text-[10px] text-slate-500">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-sans" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => handleStartEdit(ad)}
                    className="flex items-center gap-1 text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </button>

                  <button
                    onClick={() => handleCopyText(ad)}
                    className="flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {copiedId === ad.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy Text
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
