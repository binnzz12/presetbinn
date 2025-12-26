
import React from 'react';
import { Preset } from '../types';

interface PresetCardProps {
  preset: Preset;
  onClick: (preset: Preset) => void;
}

const PresetCard: React.FC<PresetCardProps> = ({ preset, onClick }) => {
  return (
    <div 
      onClick={() => onClick(preset)}
      className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-500/50 transition-all cursor-pointer hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={preset.thumbnail} 
          alt={preset.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
          </div>
        </div>
        
        {preset.isPro && (
          <div className="absolute top-3 right-3 bg-amber-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            PRO
          </div>
        )}
        
        <div className="absolute bottom-3 left-3 bg-slate-900/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-slate-200 font-medium">
          {preset.category}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-lg line-clamp-1 mb-1 group-hover:text-cyan-400 transition-colors">
          {preset.title}
        </h3>
        <div className="flex items-center justify-between text-slate-400 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
            {preset.author}
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            {preset.downloads.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresetCard;
