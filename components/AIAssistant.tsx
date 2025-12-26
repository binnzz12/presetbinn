
import React, { useState } from 'react';
import { getPresetRecommendation } from '../geminiService';
import { Preset } from '../types';

interface AIAssistantProps {
  presets: Preset[];
  onRecommendationClick: (preset: Preset) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ presets, onRecommendationClick }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    recommendedPresetIds: string[];
    explanation: string;
    proTip: string;
  } | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    const recommendation = await getPresetRecommendation(query, presets);
    setResult(recommendation);
    setIsLoading(false);
  };

  const recommendedPresets = presets.filter(p => result?.recommendedPresetIds?.includes(p.id));

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <svg className="w-32 h-32 text-cyan-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center animate-pulse">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold font-outfit text-white">Presetbinn AI</h3>
            <p className="text-slate-400 text-xs">Temukan preset sempurna dengan bantuan AI</p>
          </div>
        </div>

        <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-3 mb-6">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari gaya edit (contoh: 'Slow motion cinematic senja')"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Cari Preset'
            )}
          </button>
        </form>

        {result && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {recommendedPresets.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Rekomendasi Terbaik</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendedPresets.map(preset => (
                    <div 
                      key={preset.id}
                      onClick={() => onRecommendationClick(preset)}
                      className="flex items-center gap-3 bg-slate-800 p-3 rounded-xl border border-slate-700 hover:border-indigo-500/50 cursor-pointer transition-all group"
                    >
                      <img src={preset.thumbnail} className="w-16 h-10 object-cover rounded-lg" alt="" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate group-hover:text-cyan-400">{preset.title}</p>
                        <p className="text-[10px] text-slate-500 truncate">{preset.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
              <p className="text-sm text-indigo-200 leading-relaxed italic">
                "{result.explanation}"
              </p>
            </div>

            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
              <div className="mt-1 text-amber-500 shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <span className="text-xs font-bold text-amber-500 uppercase tracking-wide">Tip Editor Pro</span>
                <p className="text-sm text-amber-100/80 leading-relaxed mt-1">{result.proTip}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
