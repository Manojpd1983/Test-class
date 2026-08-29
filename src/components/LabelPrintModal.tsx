import React, { useState } from 'react';
import { CandleRecipe } from '../types';
import { Printer, X, ShieldAlert, Sparkles, Check } from 'lucide-react';

interface LabelPrintModalProps {
  recipe: CandleRecipe;
  onClose: () => void;
}

export const LabelPrintModal: React.FC<LabelPrintModalProps> = ({ recipe, onClose }) => {
  const [labelCount, setLabelCount] = useState<number>(6);
  const [includeSafetyWarning, setIncludeSafetyWarning] = useState<boolean>(true);
  const [batchCode, setBatchCode] = useState<string>(`LUM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white max-w-3xl w-full p-6 md:p-8 border border-[#1A1A1A]/30 shadow-2xl relative animate-fade-in my-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] no-print cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Controls (Hidden during print) */}
        <div className="no-print mb-6 border-b border-[#1A1A1A]/10 pb-5">
          <span className="editorial-tag mb-2">
            LABEL ATELIER
          </span>
          <h2 className="serif text-2xl font-bold text-[#1A1A1A]">
            Print Packaging Spec Labels
          </h2>
          <p className="text-xs text-[#1A1A1A]/60 mt-1 font-serif italic">
            Standard Avery 2" x 3" luxury vessel front labels and ASTM safety warning round bottom stickers
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs font-mono">
            <div>
              <label className="text-[10px] uppercase text-[#1A1A1A] font-bold block mb-1">
                Labels per Sheet
              </label>
              <select
                value={labelCount}
                onChange={(e) => setLabelCount(parseInt(e.target.value))}
                className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 outline-none"
              >
                <option value={2}>2 Labels (Sample)</option>
                <option value={4}>4 Labels</option>
                <option value={6}>6 Labels (Sheet)</option>
                <option value={8}>8 Labels</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase text-[#1A1A1A] font-bold block mb-1">
                Batch Code
              </label>
              <input
                type="text"
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
                className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 outline-none font-mono text-xs"
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={handlePrint}
                className="w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Sheets</span>
              </button>
            </div>
          </div>
        </div>

        {/* Printable Label Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-[#F0EEE6] border border-[#1A1A1A]/15">
          {Array.from({ length: labelCount }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-[#1A1A1A] p-6 flex flex-col justify-between text-center relative overflow-hidden shadow-xs min-h-[300px]"
            >
              {/* Top Studio Brand */}
              <div className="border-b border-[#1A1A1A] pb-3">
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#1A1A1A] block">
                  Lumina Artisan Atelier
                </span>
                <span className="text-[8px] text-[#1A1A1A]/70 uppercase tracking-widest block mt-0.5 font-mono">
                  Hand-Poured Botanical Candle
                </span>
              </div>

              {/* Center Title & Notes */}
              <div className="my-auto py-4">
                <h3 className="serif text-xl font-bold text-[#1A1A1A] tracking-tight leading-tight">
                  {recipe.name.toUpperCase()}
                </h3>
                <div className="w-10 h-px bg-[#1A1A1A] mx-auto my-2" />
                <p className="text-[9px] text-[#1A1A1A] font-semibold tracking-wider uppercase font-mono">
                  {recipe.topNotes.slice(0, 2).join(' • ')} • {recipe.baseNotes[0] || 'Amber'}
                </p>
                <p className="text-[9px] text-[#1A1A1A]/70 italic mt-1 font-serif">
                  {recipe.waxType} • Pure Cotton Wick
                </p>
              </div>

              {/* Bottom Specs */}
              <div className="border-t border-[#1A1A1A] pt-3 flex items-center justify-between text-[8px] text-[#1A1A1A] font-semibold uppercase tracking-wider font-mono">
                <span>Net Wt. {recipe.vesselCapacityOz} oz / {(recipe.vesselCapacityOz * 28.3495).toFixed(0)}g</span>
                <span>{batchCode}</span>
                <span>~50 Hr Burn</span>
              </div>
            </div>
          ))}
        </div>

        {/* ASTM Safety Warning Stickers */}
        {includeSafetyWarning && (
          <div className="mt-8 pt-6 border-t border-[#1A1A1A]/15">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A]/60 mb-4 text-center no-print">
              Bottom Container Safety Stickers (ASTM F2058 Compliant)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 2 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#1A1A1A] rounded-full p-6 text-center flex flex-col items-center justify-center shadow-xs"
                >
                  <div className="flex items-center gap-1 text-[#1A1A1A] mb-1 font-bold text-[10px] uppercase tracking-wider font-mono">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>WARNING / CANDLE CARE</span>
                  </div>
                  <p className="text-[8.5px] text-[#1A1A1A] leading-tight max-w-[240px] font-mono">
                    Burn within sight. Keep away from flammables. Keep away from children &amp; pets. Trim wick to 1/4" before each lighting. Keep candle free of any foreign materials. Burn on level fire-resistant surface for max 4 hours per burn.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
