
import React, { useState, useMemo, useRef, useEffect } from 'react';
import Header from './components/Header';
import CategoryFilter from './components/CategoryFilter';
import PresetCard from './components/PresetCard';
import PresetDetailModal from './components/PresetDetailModal';
import AIAssistant from './components/AIAssistant';
import UploaderModal from './components/UploaderModal';
import HelpModal from './components/HelpModal';
import { Preset, Category } from './types';
import { INITIAL_PRESETS } from './constants';

const App: React.FC = () => {
  const [presets, setPresets] = useState<Preset[]>(() => {
    const saved = localStorage.getItem('presetbinn_data');
    return saved ? JSON.parse(saved) : INITIAL_PRESETS;
  });

  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePreset, setActivePreset] = useState<Preset | null>(null);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('presetbinn_data', JSON.stringify(presets));
  }, [presets]);

  const filteredPresets = useMemo(() => {
    return presets.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, presets]);

  const handleSavePreset = (preset: Preset) => {
    setPresets(prev => {
      const exists = prev.find(p => p.id === preset.id);
      if (exists) {
        return prev.map(p => p.id === preset.id ? preset : p);
      }
      return [preset, ...prev];
    });
  };

  const handleDeletePreset = (id: string) => {
    setPresets(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 overflow-x-hidden">
      <Header onOpenDev={() => setIsUploaderOpen(true)} />
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
        {/* Simple Hero */}
        <section id="home" className="text-center mb-10 pt-4">
          <h1 className="text-3xl md:text-5xl font-extrabold font-outfit text-white mb-3 tracking-tighter">
            Temukan <span className="text-cyan-500 italic">Preset Terbaik</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto mb-6">
            Koleksi preset Alight Motion profesional untuk konten video viral Anda. Import instan dalam satu klik.
          </p>
          <div className="flex justify-center gap-3">
            <a 
              href="https://whatsapp.com/channel/0029VazV2FbKQuJRmkoqfq0p" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white text-sm font-bold px-6 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-green-500/10"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Gabung Saluran
            </a>
            <button 
              onClick={() => setIsHelpOpen(true)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-bold px-6 py-3 rounded-2xl transition-all border border-slate-700"
            >
              Bantuan
            </button>
          </div>
        </section>

        {/* Integrated Library Search */}
        <section id="library" className="mb-10 space-y-6">
          <div className="relative group">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              ref={searchInputRef}
              type="text" 
              placeholder="Cari gaya editing, nama preset, atau tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 group-focus-within:border-cyan-500/50 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none transition-all shadow-xl shadow-black/20"
            />
          </div>

          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelect={setSelectedCategory} 
          />
        </section>

        {/* AI Assistant - Made more compact */}
        <section className="mb-12">
          <AIAssistant 
            presets={presets} 
            onRecommendationClick={(p) => setActivePreset(p)} 
          />
        </section>

        {/* Preset Grid */}
        {filteredPresets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredPresets.map(preset => (
              <PresetCard 
                key={preset.id} 
                preset={preset} 
                onClick={(p) => setActivePreset(p)}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-slate-900/50 rounded-3xl border border-dashed border-slate-800 mb-16">
            <p className="text-slate-500">Tidak ada preset yang sesuai dengan pencarian Anda.</p>
          </div>
        )}
      </main>

      <footer className="bg-slate-900/50 border-t border-slate-900 py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1.5 rounded-lg">
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-bold font-outfit text-white uppercase italic tracking-tighter">Presetbinn</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <a href="https://www.tiktok.com/@presetbinn" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white text-xs font-bold uppercase transition-colors">TikTok</a>
            <a href="https://whatsapp.com/channel/0029VazV2FbKQuJRmkoqfq0p" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white text-xs font-bold uppercase transition-colors">Saluran WA</a>
            <button onClick={() => setIsHelpOpen(true)} className="text-slate-500 hover:text-white text-xs font-bold uppercase transition-colors">Pusat Bantuan</button>
            <a href="https://saweria.co/Binnzz12" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white text-xs font-bold uppercase transition-colors">Donasi</a>
          </div>

          <p className="text-[10px] text-slate-600 text-center uppercase tracking-widest">
            © 2024 Presetbinn Repository. Dibuat untuk komunitas editor Alight Motion.
          </p>
        </div>
      </footer>

      <PresetDetailModal preset={activePreset} onClose={() => setActivePreset(null)} />
      {isUploaderOpen && (
        <UploaderModal 
          presets={presets}
          onClose={() => setIsUploaderOpen(false)} 
          onUpload={handleSavePreset}
          onDelete={handleDeletePreset}
        />
      )}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
};

export default App;
