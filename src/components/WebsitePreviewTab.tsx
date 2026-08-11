'use client';

import React, { useState } from 'react';
import { WebsiteProductPost } from '@/types/automation';
import { Globe, Table, FileText, Search, Edit2, Save, Plus, Trash2 } from 'lucide-react';

interface WebsitePreviewTabProps {
  data: WebsiteProductPost;
  imageUrl: string;
  onUpdateWebsiteProduct: (updated: WebsiteProductPost) => void;
}

export const WebsitePreviewTab: React.FC<WebsitePreviewTabProps> = ({
  data,
  imageUrl,
  onUpdateWebsiteProduct,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<WebsiteProductPost>(data);

  const handleSave = () => {
    onUpdateWebsiteProduct(form);
    setIsEditing(false);
  };

  const handleSpecChange = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...form.specifications];
    updated[index][field] = val;
    setForm({ ...form, specifications: updated });
  };

  const handleAddSpec = () => {
    setForm({
      ...form,
      specifications: [...form.specifications, { key: 'New Spec', value: 'Details' }],
    });
  };

  const handleRemoveSpec = (index: number) => {
    setForm({
      ...form,
      specifications: form.specifications.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 space-y-6">
      
      {/* Top Header & Edit Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Globe className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Website Product Post (SEO Ready)</h3>
            <p className="text-xs text-slate-400 font-sans">Review or edit all auto-detected product fields</p>
          </div>
        </div>

        {/* Edit Button */}
        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
            isEditing
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-md'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
          }`}
        >
          {isEditing ? (
            <>
              <Save className="h-3.5 w-3.5" /> Save Changes
            </>
          ) : (
            <>
              <Edit2 className="h-3.5 w-3.5 text-indigo-400" /> Edit Detected Data
            </>
          )}
        </button>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Image & Pricing Details */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-md">
            <img src={imageUrl} alt={form.title} className="w-full h-full object-cover" />
            <div className="absolute top-2 right-2 bg-indigo-600/90 text-white font-bold text-xs px-2.5 py-1 rounded-lg backdrop-blur-md">
              {form.price}
            </div>
          </div>

          {/* Pricing & Category Edit Box */}
          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block mb-1">Detected Category</span>
              {isEditing ? (
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded text-slate-100 font-mono text-xs"
                />
              ) : (
                <span className="font-semibold text-indigo-400 font-mono">{form.category}</span>
              )}
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-800">
              <span className="text-slate-400">Offer Price:</span>
              {isEditing ? (
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-24 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-emerald-400 font-bold font-mono text-xs text-right"
                />
              ) : (
                <span className="font-bold text-emerald-400 text-sm font-mono">{form.price}</span>
              )}
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Regular Price:</span>
              {isEditing ? (
                <input
                  type="text"
                  value={form.originalPrice || ''}
                  onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                  className="w-24 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-slate-400 line-through font-mono text-xs text-right"
                />
              ) : (
                <span className="text-slate-500 line-through font-mono">{form.originalPrice}</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Editable Product Content */}
        <div className="md:col-span-2 space-y-5 text-xs">
          
          {/* Title & Short Description */}
          <div className="space-y-2">
            <label className="text-slate-400 font-medium block">Product Title</label>
            {isEditing ? (
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-slate-100 font-bold text-sm"
              />
            ) : (
              <h2 className="text-base sm:text-lg font-bold text-white">{form.title}</h2>
            )}

            <label className="text-slate-400 font-medium block pt-1">Short Description</label>
            {isEditing ? (
              <textarea
                rows={2}
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full p-2.5 bg-slate-950 border border-slate-700 rounded-xl text-slate-200 text-xs"
              />
            ) : (
              <p className="text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                {form.shortDescription}
              </p>
            )}
          </div>

          {/* Key Features */}
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-200">Key Features List</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {form.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={feat}
                      onChange={(e) => {
                        const updated = [...form.features];
                        updated[idx] = e.target.value;
                        setForm({ ...form, features: updated });
                      }}
                      className="w-full bg-transparent border-b border-slate-700 text-slate-200 focus:outline-none"
                    />
                  ) : (
                    <span>{feat}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Table className="h-4 w-4 text-indigo-400" /> Specifications Table
              </h4>
              {isEditing && (
                <button
                  onClick={handleAddSpec}
                  className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <Plus className="h-3 w-3" /> Add Spec
                </button>
              )}
            </div>

            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <tbody>
                  {form.specifications.map((spec, idx) => (
                    <tr key={idx} className="border-b border-slate-800/60 last:border-0 hover:bg-slate-900/50">
                      <td className="py-2 px-3 font-medium text-slate-400 w-1/3 border-r border-slate-800/60">
                        {isEditing ? (
                          <input
                            type="text"
                            value={spec.key}
                            onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200"
                          />
                        ) : (
                          spec.key
                        )}
                      </td>
                      <td className="py-2 px-3 text-slate-200">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={spec.value}
                              onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-slate-200"
                            />
                            <button
                              onClick={() => handleRemoveSpec(idx)}
                              className="text-rose-400 hover:text-rose-300 p-1"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          spec.value
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Full Markdown Description */}
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-200 flex items-center gap-1.5">
              <FileText className="h-4 w-4 text-purple-400" /> Full Detailed Description
            </h4>
            {isEditing ? (
              <textarea
                rows={6}
                value={form.fullDescription}
                onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                className="w-full p-3 bg-slate-950 border border-slate-700 rounded-xl text-slate-200 font-mono text-xs"
              />
            ) : (
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 whitespace-pre-line leading-relaxed text-xs">
                {form.fullDescription}
              </div>
            )}
          </div>

          {/* SEO Meta Box */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-[11px] font-mono">
            <div className="flex items-center gap-1.5 font-semibold text-slate-300">
              <Search className="h-3.5 w-3.5 text-amber-400" /> SEO Optimization
            </div>
            <div>
              <strong className="text-slate-400">Meta Title:</strong> {form.seoMetaTitle}
            </div>
            <div>
              <strong className="text-slate-400">Meta Description:</strong> {form.seoMetaDescription}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
