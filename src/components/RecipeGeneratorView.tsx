import React, { useState } from 'react';
import { CandleRecipe } from '../types';
import { WAX_PROFILES } from '../data/candleData';
import { 
  FlaskConical, 
  Sparkles, 
  Flame, 
  Layers, 
  Thermometer, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  Printer, 
  Calculator,
  RotateCw
} from 'lucide-react';

interface RecipeGeneratorViewProps {
  onGenerateRecipe: (params: {
    prompt: string;
    waxType: string;
    vesselSize: string;
    fragranceLoad: number;
    targetMood: string;
  }) => Promise<CandleRecipe | null>;
  isGenerating: boolean;
  onSaveRecipe: (recipe: CandleRecipe) => void;
  onOpenCalculatorWithRecipe: (recipe: CandleRecipe) => void;
  onOpenPrintModal: (recipe: CandleRecipe) => void;
}

export const RecipeGeneratorView: React.FC<RecipeGeneratorViewProps> = ({
  onGenerateRecipe,
  isGenerating,
  onSaveRecipe,
  onOpenCalculatorWithRecipe,
  onOpenPrintModal,
}) => {
  const [prompt, setPrompt] = useState('Smoked Santal, French lavender, and warm amber resin for evening meditation');
  const [waxType, setWaxType] = useState('Golden Brands 464 Soy');
  const [vesselSize, setVesselSize] = useState('8 oz (227g)');
  const [fragranceLoad, setFragranceLoad] = useState(8.5);
  const [targetMood, setTargetMood] = useState('Warm minimalist sanctuary, high hot throw');

  const [currentRecipe, setCurrentRecipe] = useState<CandleRecipe | null>({
    id: 'gen-rec-1',
    name: 'Velvet Santal & Amber',
    subtitle: 'Artisan Bespoke Pour No. 01',
    story: 'A warm, enveloping sanctuary anchored by aged cedarwood, creamy amber, and a whisper of spiced cardamom.',
    waxType: 'Golden Brands 464 Soy',
    fragranceLoad: 8.5,
    vesselCapacityOz: 8,
    candleCount: 1,
    topNotes: ['Cardamom Pod', 'Bergamot Zest', 'Pink Peppercorn'],
    midNotes: ['Smoked Lavender', 'Black Cedar', 'Warm Clove'],
    baseNotes: ['Amber Resin', 'Sandalwood', 'Tahitian Vanilla'],
    scentRatio: '30% Top : 40% Heart : 30% Base',
    wickRecommendation: 'CD 12 (Cotton Flat Braid) or Wooden Booster Wick 0.03"',
    meltTemp: '185°F (85°C)',
    fragranceAddTemp: '185°F (85°C)',
    pourTemp: '135°F (57°C)',
    cureTime: '14 Days at 70°F',
    safetyNotes: 'Golden Brands 464 has a maximum fragrance load of 10%. Ensure vessel has minimum 2.75" diameter for this wick selection.',
    marketingHeadline: 'Hand-poured tranquility for curated living spaces.',
    createdAt: new Date().toISOString().split('T')[0],
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleFormulate = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await onGenerateRecipe({
      prompt,
      waxType,
      vesselSize,
      fragranceLoad,
      targetMood,
    });
    if (result) {
      setCurrentRecipe(result);
    }
  };

  const handleSave = () => {
    if (currentRecipe) {
      onSaveRecipe(currentRecipe);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col gap-10">
      {/* Editorial Header */}
      <div className="max-w-3xl pb-6 border-b border-[#1A1A1A]/10">
        <div className="flex items-center gap-3 mb-3">
          <span className="editorial-tag">
            03 — FORMULATOR
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
            GENERATIVE MATRIX
          </span>
        </div>
        <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] tracking-tight leading-[1.15]">
          AI Recipe &amp; Chemical Formulation
        </h1>
        <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1 leading-relaxed font-serif italic max-w-xl">
          Input olfactory descriptors and container profiles. Our chemical AI engine computes exact thermal pour ramps, vapor curves, and wick calibers.
        </p>
      </div>

      {/* Main Grid: Form Inputs vs Generated Recipe */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form: Inputs */}
        <div className="lg:col-span-5 bg-[#F0EEE6] p-6 sm:p-7 border border-[#1A1A1A]/15 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
            <h3 className="serif text-xl font-bold text-[#1A1A1A]">
              Input Matrix
            </h3>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/50">PARAMETERS</span>
          </div>

          <form onSubmit={handleFormulate} className="space-y-4 text-xs">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                Candle Concept &amp; Aromas
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder="Describe scents, mood, target atmosphere..."
                className="w-full bg-white border border-[#1A1A1A]/20 p-3 text-xs font-serif text-[#1A1A1A] focus:border-[#1A1A1A] outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Wax Substrate
                </label>
                <select
                  value={waxType}
                  onChange={(e) => setWaxType(e.target.value)}
                  className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                >
                  {WAX_PROFILES.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Vessel Size
                </label>
                <select
                  value={vesselSize}
                  onChange={(e) => setVesselSize(e.target.value)}
                  className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                >
                  <option>4 oz Tin (113g)</option>
                  <option>8 oz Amber Jar (227g)</option>
                  <option>10 oz Tumbler (283g)</option>
                  <option>12 oz Heavy Glass (340g)</option>
                  <option>16 oz Apothecary (453g)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold">
                  Fragrance Load: {fragranceLoad}%
                </label>
                <span className="font-mono text-[10px] text-[#1A1A1A]/60">OPTIMAL RATIO</span>
              </div>
              <input
                type="range"
                min="5"
                max="12"
                step="0.5"
                value={fragranceLoad}
                onChange={(e) => setFragranceLoad(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-[#1A1A1A]/20 cursor-pointer"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                Aromatic Atmosphere &amp; Projection
              </label>
              <input
                type="text"
                value={targetMood}
                onChange={(e) => setTargetMood(e.target.value)}
                className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] focus:border-[#1A1A1A] outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 py-3 mt-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>FORMULATING...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>GENERATE RECIPE</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Card: Formulated Recipe Specification Sheet */}
        {currentRecipe && (
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-[#1A1A1A]/15 shadow-xs space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#1A1A1A]/10 pb-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block mb-0.5">
                  {currentRecipe.subtitle}
                </span>
                <h2 className="serif text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                  {currentRecipe.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-2 leading-relaxed font-serif italic">
                  "{currentRecipe.story}"
                </p>
              </div>

              <span className="editorial-tag self-start">
                {currentRecipe.fragranceLoad}% LOAD
              </span>
            </div>

            {/* Scent Accord Pyramid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#F0EEE6] border-t-2 border-[#1A1A1A]">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A] font-bold block mb-1">
                  Head Accord
                </span>
                <ul className="space-y-1 text-[#1A1A1A]/80 font-serif">
                  {currentRecipe.topNotes.map((n, i) => (
                    <li key={i}>• {n}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-[#F0EEE6] border-t-2 border-[#1A1A1A]/70">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A] font-bold block mb-1">
                  Heart Accord
                </span>
                <ul className="space-y-1 text-[#1A1A1A]/80 font-serif">
                  {currentRecipe.midNotes.map((n, i) => (
                    <li key={i}>• {n}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-[#F0EEE6] border-t-2 border-[#1A1A1A]/40">
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A] font-bold block mb-1">
                  Base Accord
                </span>
                <ul className="space-y-1 text-[#1A1A1A]/80 font-serif">
                  {currentRecipe.baseNotes.map((n, i) => (
                    <li key={i}>• {n}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Thermal & Physical Specifications */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs p-3.5 bg-[#F0EEE6] border border-[#1A1A1A]/10 font-mono">
              <div>
                <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Melt Temp</span>
                <span className="font-bold text-[#1A1A1A]">{currentRecipe.meltTemp}</span>
              </div>
              <div>
                <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Add Fragrance</span>
                <span className="font-bold text-[#1A1A1A]">{currentRecipe.fragranceAddTemp || '185°F'}</span>
              </div>
              <div>
                <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Pour Temp</span>
                <span className="font-bold text-[#1A1A1A]">{currentRecipe.pourTemp}</span>
              </div>
              <div>
                <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Cure Time</span>
                <span className="font-bold text-[#1A1A1A]">{currentRecipe.cureTime.split(' ')[0]} {currentRecipe.cureTime.split(' ')[1]}</span>
              </div>
            </div>

            {/* Wick Recommendation & Safety */}
            <div className="space-y-2.5 text-xs font-serif">
              <div className="flex items-start gap-2.5 p-3 bg-[#F0EEE6] border-l-2 border-[#1A1A1A]">
                <Flame className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1A1A1A] font-mono text-[10px] uppercase block mb-0.5">Wick Recommendation:</strong>
                  <span className="text-[#1A1A1A]/80">{currentRecipe.wickRecommendation}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-[#F0EEE6] border-l-2 border-[#1A1A1A]/50">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1A1A1A] font-mono text-[10px] uppercase block mb-0.5">Safety Precaution:</strong>
                  <span className="text-[#1A1A1A]/80">{currentRecipe.safetyNotes}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1A1A1A]/10">
              <button
                type="button"
                onClick={handleSave}
                className="editorial-btn-primary flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save to Archives</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCalculatorWithRecipe(currentRecipe)}
                className="editorial-btn-outline flex items-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Batch Calculator</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPrintModal(currentRecipe)}
                className="editorial-btn-outline flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Labels</span>
              </button>

              {savedSuccess && (
                <span className="text-xs font-mono text-[#1A1A1A] font-semibold ml-2">
                  SAVED_SUCCESSFULLY
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
