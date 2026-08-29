import React, { useState } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const [modalText, setModalText] = useState<string | null>(null);

  return (
    <footer className="w-full border-t border-[#1A1A1A]/10 bg-[#F0EEE6] py-10 px-6 md:px-12 mt-auto no-print">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="serif text-xl font-bold text-[#1A1A1A]">
              LUMINA ARTISAN
            </span>
            <span className="editorial-tag">
              VOL. IV
            </span>
          </div>
          <p className="text-[11px] font-mono text-[#1A1A1A]/60 mt-1.5">
            © 2026 LUMINA ARTISAN ATELIER. ASTM CHEMICAL SAFETY &amp; QUALITY STANDARDS.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A]/70">
          <button
            onClick={() => setModalText('ASTM F2058 / F2417 Safety Protocol: Always conduct quality burns in 4-hour increments, maintain 1/4" wick trimming, and preserve fragrance load under manufacturer flash thresholds.')}
            className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
          >
            Safety Directives
          </button>
          <span className="text-[#1A1A1A]/20">•</span>
          <button
            onClick={() => setModalText('Lumina Formulation Metrics: Physical density equations calculate exact wax-to-fragrance ratios with 0.86g/ml standard botanical wax density.')}
            className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
          >
            Formulation Metrics
          </button>
          <span className="text-[#1A1A1A]/20">•</span>
          <button
            onClick={() => setModalText('Studio Archives: All custom formulas, aroma chemical notes, and test logs are retained in local atelier memory.')}
            className="hover:text-[#1A1A1A] transition-colors cursor-pointer"
          >
            Studio Archive Policy
          </button>
        </div>
      </div>

      {modalText && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-6 border border-[#1A1A1A]/30 shadow-2xl animate-fade-in">
            <span className="editorial-tag mb-2">STUDIO DIRECTIVE</span>
            <p className="text-xs text-[#1A1A1A]/80 font-serif leading-relaxed mt-2">{modalText}</p>
            <button 
              onClick={() => setModalText(null)}
              className="mt-4 editorial-btn-primary w-full cursor-pointer"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
