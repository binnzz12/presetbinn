
import React, { useState } from 'react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAQ_ITEMS = [
  {
    question: "Gimana caranya menggunakan preset?",
    answer: "Caranya sangat mudah! Cari preset yang kamu suka, klik tombol 'Import Preset' di detail preset, lalu kamu akan diarahkan ke aplikasi Alight Motion. Klik 'Import' di sana, dan preset otomatis masuk ke projekmu."
  },
  {
    question: "Cara mencari preset gimana?",
    answer: "Kamu bisa menggunakan kolom pencarian di bagian library dengan mengetik nama efek atau tag. Kamu juga bisa menggunakan fitur 'Presetbinn AI' untuk meminta rekomendasi gaya edit tertentu secara spesifik."
  },
  {
    question: "Gimana caranya masuk saluran presetbinn?",
    answer: "Klik tombol 'Join WhatsApp' di bagian atas halaman atau link 'WhatsApp Channel' di footer. Kamu akan diarahkan ke saluran resmi kami untuk mendapatkan update preset terbaru setiap harinya."
  }
];

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <div 
        className="absolute inset-0"
        onClick={onClose}
      />
      <div className="relative bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/10 text-cyan-400 mb-4 ring-4 ring-cyan-500/5">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white font-outfit">Pusat Bantuan</h2>
          <p className="text-slate-400 text-sm mt-1">FAQ & Layanan Customer Service</p>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Top Questions (FAQ)</h3>
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => (
              <div 
                key={idx} 
                className={`border border-slate-700/50 rounded-2xl overflow-hidden transition-all ${openFaq === idx ? 'bg-slate-800/50' : 'bg-slate-800/20'}`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left group"
                >
                  <span className={`text-sm font-bold transition-colors ${openFaq === idx ? 'text-cyan-400' : 'text-slate-200 group-hover:text-white'}`}>
                    {item.question}
                  </span>
                  <svg 
                    className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-cyan-400' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed animate-in fade-in slide-in-from-top-1">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <p className="text-center text-xs text-slate-500 mb-4">Masih butuh bantuan atau ingin report bug?</p>
          <a 
            href="https://wa.me/6285330105729?text=Halo%20Admin%20Presetbinn%2C%20saya%20butuh%20bantuan%20terkait%20preset..."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] hover:bg-[#20ba56] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-green-500/10 transition-all active:scale-95 group"
          >
            <svg className="w-6 h-6 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Hubungi CS (WhatsApp)
          </a>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;
