
import React, { useState, useEffect } from 'react';
import { DEV_CREDENTIALS, CATEGORIES } from '../constants';
import { Preset, Category } from '../types';

interface UploaderModalProps {
  presets: Preset[];
  onClose: () => void;
  onUpload: (preset: Preset) => void;
  onDelete: (id: string) => void;
}

const UploaderModal: React.FC<UploaderModalProps> = ({ presets, onClose, onUpload, onDelete }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Aesthetic' as Category,
    thumbnail: '',
    videoUrl: '',
    importUrl: '',
    version: 'v5.0+',
    isPro: false,
    description: '',
    tags: ''
  });

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Aesthetic',
      thumbnail: '',
      videoUrl: '',
      importUrl: '',
      version: 'v5.0+',
      isPro: false,
      description: '',
      tags: ''
    });
    setEditingId(null);
  };

  const startEdit = (preset: Preset) => {
    setEditingId(preset.id);
    setFormData({
      title: preset.title,
      category: preset.category,
      thumbnail: preset.thumbnail,
      videoUrl: preset.previewVideoUrl,
      importUrl: preset.importUrl,
      version: preset.recommendedVersion,
      isPro: preset.isPro,
      description: preset.description,
      tags: preset.tags.join(', ')
    });
    setView('form');
  };

  const confirmDelete = (id: string) => {
    onDelete(id);
    setDeletingId(null);
  };

  // Auto-detect TikTok for simple thumbnail handling
  useEffect(() => {
    if (formData.videoUrl.includes('tiktok.com')) {
      const tiktokMatch = formData.videoUrl.match(/\/video\/(\d+)/);
      if (tiktokMatch && !formData.thumbnail) {
        setFormData(prev => ({
          ...prev,
          thumbnail: `https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=800`
        }));
      }
    }
  }, [formData.videoUrl]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === DEV_CREDENTIALS.email && password === DEV_CREDENTIALS.password) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Akses ditolak. Cek kredensial developer Anda.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPreset: Preset = {
      id: editingId || Date.now().toString(),
      title: formData.title,
      category: formData.category,
      thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
      previewVideoUrl: formData.videoUrl,
      importUrl: formData.importUrl,
      recommendedVersion: formData.version,
      isPro: formData.isPro,
      author: 'Presetbinn Staff',
      downloads: editingId ? (presets.find(p => p.id === editingId)?.downloads || 0) : 0,
      description: formData.description,
      tags: formData.tags.split(',').map(t => t.trim())
    };
    onUpload(newPreset);
    setView('list');
    resetForm();
  };

  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
        <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/20 text-indigo-500 mb-4 ring-4 ring-indigo-500/10">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-white font-outfit uppercase italic tracking-tighter">Presetbinn Dev</h2>
            <p className="text-slate-400 text-sm mt-1">Gunakan Akun Developer Anda</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Username</label>
              <input 
                type="text" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="presetbinn.id"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-red-500 text-xs text-center font-bold bg-red-500/10 py-2 rounded-lg">{error}</p>}
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-[0.98]">
              Login ke Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-3xl p-4 md:p-8 my-8 shadow-2xl relative">
        
        {/* Header Dashboard */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white font-outfit flex items-center gap-2">
              <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
              {view === 'list' ? 'Preset Management' : editingId ? 'Update Preset Data' : 'Tambah Preset Baru'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Developer Portal - Perubahan akan tampil di semua user.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            {view === 'list' ? (
              <button 
                onClick={() => { resetForm(); setView('form'); }}
                className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Upload Baru
              </button>
            ) : (
              <button 
                onClick={() => setView('list')}
                className="flex-1 md:flex-none bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all border border-slate-700 flex items-center justify-center gap-2"
              >
                Kembali ke List
              </button>
            )}
            <button onClick={onClose} className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white p-2.5 rounded-xl border border-slate-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {view === 'list' ? (
          /* List View */
          <div className="overflow-hidden border border-slate-800 rounded-2xl bg-slate-900/50">
            <div className="max-h-[60vh] overflow-y-auto no-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-800/80 sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-slate-500 uppercase">Detail Preset</th>
                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-slate-500 uppercase hidden sm:table-cell">Kategori</th>
                    <th className="px-4 md:px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {presets.map((preset) => (
                    <tr key={preset.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-4 md:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={preset.thumbnail} className="w-14 h-9 object-cover rounded shadow-md border border-slate-700" alt="" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white truncate max-w-[120px] md:max-w-xs">{preset.title}</p>
                            <p className="text-[10px] text-slate-500 sm:hidden">{preset.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-4 hidden sm:table-cell">
                        <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-1 rounded font-bold">{preset.category}</span>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-right">
                        {deletingId === preset.id ? (
                          <div className="flex items-center justify-end gap-2 animate-in slide-in-from-right-2 duration-200">
                            <span className="text-[10px] text-rose-500 font-black uppercase mr-1">Hapus?</span>
                            <button 
                              onClick={() => confirmDelete(preset.id)}
                              className="px-3 py-1.5 bg-rose-600 text-white text-[10px] font-bold rounded-lg hover:bg-rose-500"
                            >
                              Ya
                            </button>
                            <button 
                              onClick={() => setDeletingId(null)}
                              className="px-3 py-1.5 bg-slate-700 text-slate-300 text-[10px] font-bold rounded-lg hover:bg-slate-600"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => startEdit(preset)}
                              className="p-2 bg-blue-500/10 hover:bg-blue-600 text-blue-500 hover:text-white rounded-lg transition-all"
                              title="Edit Data"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                            <button 
                              onClick={() => setDeletingId(preset.id)}
                              className="p-2 bg-rose-500/10 hover:bg-rose-600 text-rose-500 hover:text-white rounded-lg transition-all"
                              title="Hapus Preset"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {presets.length === 0 && (
              <div className="py-20 text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                  <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                </div>
                <p className="text-slate-500 font-medium">Belum ada preset yang diterbitkan.</p>
                <button onClick={() => { resetForm(); setView('form'); }} className="mt-4 text-indigo-400 hover:underline font-bold">Upload Preset Pertama</button>
              </div>
            )}
          </div>
        ) : (
          /* Form View (Add/Edit) */
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in zoom-in duration-300">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Judul Preset</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="Contoh: Jedag Jedug Viral" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kategori</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none">
                  {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Preview URL (TikTok/Direct Video)</label>
                <input 
                  required 
                  value={formData.videoUrl} 
                  onChange={e => setFormData({...formData, videoUrl: e.target.value})} 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" 
                  placeholder="https://tiktok.com/@user/video/..." 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Custom Thumbnail (URL Gambar)</label>
                <input value={formData.thumbnail} onChange={e => setFormData({...formData, thumbnail: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="https://..." />
              </div>
            </div>

            <div className="space-y-4">
               <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Alight Link (Link Import Resmi)</label>
                <input required value={formData.importUrl} onChange={e => setFormData({...formData, importUrl: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="https://alight.link/..." />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Rekomendasi Versi Alight Motion</label>
                <input value={formData.version} onChange={e => setFormData({...formData, version: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="Contoh: v5.0+ atau v4.2+" />
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-800/40 rounded-xl border border-slate-700/50">
                <input type="checkbox" id="isPro" checked={formData.isPro} onChange={e => setFormData({...formData, isPro: e.target.checked})} className="w-6 h-6 rounded bg-slate-700 border-slate-600 accent-indigo-500" />
                <label htmlFor="isPro" className="text-sm text-slate-300 font-bold select-none cursor-pointer">Fitur Alight Motion Pro Dibutuhkan?</label>
              </div>
               <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tagar / Tags (pisahkan koma)</label>
                <input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="shake, aesthetic, smooth, bass" />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Deskripsi Preset</label>
              <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none" placeholder="Berikan instruksi atau detail efek preset ini..." />
            </div>

            <div className="md:col-span-2 flex gap-4 mt-2">
              <button className="flex-1 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-cyan-500/10 active:scale-[0.98]">
                {editingId ? 'Simpan Perubahan Global' : 'Terbitkan Sekarang'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default UploaderModal;
