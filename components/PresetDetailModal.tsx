
import React from 'react';
import { Preset } from '../types';

interface PresetDetailModalProps {
  preset: Preset | null;
  onClose: () => void;
}

const PresetDetailModal: React.FC<PresetDetailModalProps> = ({ preset, onClose }) => {
  if (!preset) return null;

  const isTikTok = preset.previewVideoUrl.includes('tiktok.com');
  let tiktokEmbedUrl = '';
  
  if (isTikTok) {
    const videoIdMatch = preset.previewVideoUrl.match(/\/video\/(\d+)/);
    if (videoIdMatch) {
      tiktokEmbedUrl = `https://www.tiktok.com/embed/v2/${videoIdMatch[1]}`;
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-slate-800/50 hover:bg-slate-700 text-white p-2 rounded-full backdrop-blur-md transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Video Side */}
        <div className="w-full md:w-3/5 aspect-video md:aspect-auto bg-black flex items-center justify-center">
          {isTikTok && tiktokEmbedUrl ? (
            <iframe
              src={tiktokEmbedUrl}
              className="w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video 
              src={preset.previewVideoUrl} 
              className="w-full h-full object-contain"
              controls
              autoPlay
              loop
            />
          )}
        </div>

        {/* Info Side */}
        <div className="w-full md:w-2/5 p-6 md:p-8 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded uppercase">
                {preset.category}
              </span>
              {preset.isPro && (
                <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded uppercase border border-amber-500/20">
                  Pro Required
                </span>
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white mb-1">
              {preset.title}
            </h2>
            <p className="text-slate-400 text-sm">Created by @{preset.author}</p>
          </div>

          <div className="flex flex-col gap-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Rec. Version</span>
              <span className="text-white font-medium">{preset.recommendedVersion}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Total Imports</span>
              <span className="text-white font-medium">{preset.downloads.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-semibold text-white mb-2 uppercase tracking-widest opacity-50">Description</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {preset.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {preset.tags.map(tag => (
                <span key={tag} className="text-[11px] text-slate-400 bg-slate-800 px-2 py-1 rounded">#{tag}</span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4 flex flex-col gap-3">
            <a 
              href={preset.importUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Import Preset
            </a>
            <p className="text-[10px] text-center text-slate-500">
              By clicking import, you will be redirected to the official Alight Motion link.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresetDetailModal;
