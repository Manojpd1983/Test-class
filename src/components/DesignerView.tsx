import React, { useState } from 'react';
import { SCENT_LIBRARY, WAX_PROFILES } from '../data/candleData';
import { CandleRecipe } from '../types';
import { 
  Sparkles, 
  FlaskConical, 
  Flame, 
  Check, 
  Plus, 
  X, 
  Clock, 
  Thermometer, 
  ShieldCheck, 
  ChevronRight,
  Droplets,
  Package
} from 'lucide-react';

interface DesignerViewProps {
  onSaveRecipe: (recipe: CandleRecipe) => void;
  onOpenCalculatorWithRecipe: (recipe: CandleRecipe) => void;
  onGenerateAI: (prompt: string) => Promise<void>;
  isGenerating: boolean;
}

export const DesignerView: React.FC<DesignerViewProps> = ({
  onSaveRecipe,
  onOpenCalculatorWithRecipe,
  onGenerateAI,
  isGenerating,
}) => {
  const [candleName, setCandleName] = useState('Smoked Santal & Black Cardamom');
  const [subtitle, setSubtitle] = useState('Artisan Signature No. 03');
  const [selectedWax, setSelectedWax] = useState('Golden Brands 464 Soy');
  const [vesselType, setVesselType] = useState('8oz Amber Straight Sided Glass');
  const [fragranceLoad, setFragranceLoad] = useState(8.5);
  
  const [selectedTopNotes, setSelectedTopNotes] = useState<string[]>(['Cardamom Pod', 'Calabrian Bergamot']);
  const [selectedMidNotes, setSelectedMidNotes] = useState<string[]>(['Smoked Lavender', 'Black Cedar']);
  const [selectedBaseNotes, setSelectedBaseNotes] = useState<string[]>(['Warm Amber Resin', 'Sandalwood', 'Tahitian Vanilla Bean']);

  const [customNoteInput, setCustomNoteInput] = useState('');
  const [customNoteTier, setCustomNoteTier] = useState<'top' | 'mid' | 'base'>('top');

  const toggleNote = (tier: 'top' | 'mid' | 'base', note: string) => {
    if (tier === 'top') {
      setSelectedTopNotes(prev => prev.includes(note) ? prev.filter(n => n !== note) : [...prev, note]);
    } else if (tier === 'mid') {
      setSelectedMidNotes(prev => prev.includes(note) ? prev.filter(n => n !== note) : [...prev, note]);
    } else {
      setSelectedBaseNotes(prev => prev.includes(note) ? prev.filter(n => n !== note) : [...prev, note]);
    }
  };

  const handleAddCustomNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNoteInput.trim()) return;
    toggleNote(customNoteTier, customNoteInput.trim());
    setCustomNoteInput('');
  };

  const handleAIFineTune = () => {
    const allNotes = [...selectedTopNotes, ...selectedMidNotes, ...selectedBaseNotes].join(', ');
    const prompt = `Formulate a luxury artisan candle named "${candleName}" using ${selectedWax} in a ${vesselType} with fragrance notes of ${allNotes}. Target fragrance load ${fragranceLoad}%.`;
    onGenerateAI(prompt);
  };

  const handleSaveCurrent = () => {
    const newRecipe: CandleRecipe = {
      id: `recipe-${Date.now()}`,
      name: candleName,
      subtitle: subtitle,
      story: `An evocative bespoke blend pairing top notes of ${selectedTopNotes.join(', ')} with a rich heart of ${selectedMidNotes.join(', ')} anchored by ${selectedBaseNotes.join(', ')}.`,
      waxType: selectedWax,
      fragranceLoad: fragranceLoad,
      vesselCapacityOz: 8,
      candleCount: 1,
      topNotes: selectedTopNotes,
      midNotes: selectedMidNotes,
      baseNotes: selectedBaseNotes,
      scentRatio: '30% Top : 40% Heart : 30% Base',
      wickRecommendation: 'CD 12 or Wooden Booster Wick 0.03"',
      meltTemp: '185°F (85°C)',
      fragranceAddTemp: '185°F (85°C)',
      pourTemp: '135°F (57°C)',
      cureTime: '14 Days at 70°F',
      safetyNotes: 'Maintain 1/4" wick trim before each lighting. Never leave burning candle unattended.',
      marketingHeadline: 'Slow-poured tranquility in bespoke artisan vessels.',
      vesselType: vesselType,
      createdAt: new Date().toISOString().split('T')[0],
    };
    onSaveRecipe(newRecipe);
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col gap-10">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#1A1A1A]/10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="editorial-tag">
              02 — ARCHITECTURE
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
              PYRAMID FORMULATION
            </span>
          </div>
          <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] tracking-tight leading-[1.15]">
            Scent Pyramid &amp; Pour Profile
          </h1>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1 max-w-2xl font-serif italic">
            Construct complex olfactive accords from top, heart, and base notes. Our AI balances vapor pressure, flash points, and wick compatibility.
          </p>
        </div>

        <button
          onClick={handleAIFineTune}
          disabled={isGenerating}
          className="editorial-btn-primary flex items-center gap-2 shrink-0 self-start md:self-auto cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isGenerating ? 'ANALYZING...' : 'AI FINE-TUNE FORMULA'}</span>
        </button>
      </div>

      {/* Main Grid: Visual Scent Pyramid + Formulation Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Scent Pyramid */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-[#1A1A1A]/15 shadow-xs flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block mb-0.5">
                ACCORD COMPOSER
              </span>
              <h2 className="serif text-2xl font-bold text-[#1A1A1A]">
                Fragrance Architecture
              </h2>
            </div>
            <span className="editorial-tag">
              {selectedTopNotes.length + selectedMidNotes.length + selectedBaseNotes.length} ACTIVE
            </span>
          </div>

          {/* 1. TOP NOTES (Head) */}
          <div className="bg-[#F0EEE6] p-5 border-l-2 border-[#1A1A1A]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] block">
                  1. Top Notes (Head Accord — 25-30%)
                </span>
                <span className="text-[11px] text-[#1A1A1A]/70 font-serif italic">
                  First impression aroma that flashes within initial 15-20 minutes of melt pool
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCENT_LIBRARY.top.map(note => {
                const isSelected = selectedTopNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote('top', note)}
                    className={`text-xs px-3 py-1.5 border transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#F8F7F2] border-[#1A1A1A] font-semibold'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{note}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. MID NOTES (Heart) */}
          <div className="bg-[#F0EEE6] p-5 border-l-2 border-[#1A1A1A]/70">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] block">
                  2. Heart Notes (Mid Accord — 40-45%)
                </span>
                <span className="text-[11px] text-[#1A1A1A]/70 font-serif italic">
                  The true character and body of the candle during hours 1 through 4
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCENT_LIBRARY.mid.map(note => {
                const isSelected = selectedMidNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote('mid', note)}
                    className={`text-xs px-3 py-1.5 border transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#F8F7F2] border-[#1A1A1A] font-semibold'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{note}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. BASE NOTES (Foundation) */}
          <div className="bg-[#F0EEE6] p-5 border-l-2 border-[#1A1A1A]/40">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] block">
                  3. Base Notes (Foundation Accord — 30-35%)
                </span>
                <span className="text-[11px] text-[#1A1A1A]/70 font-serif italic">
                  Heavy molecular anchors giving long-lasting hot throw and lingering room scent
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCENT_LIBRARY.base.map(note => {
                const isSelected = selectedBaseNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleNote('base', note)}
                    className={`text-xs px-3 py-1.5 border transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#F8F7F2] border-[#1A1A1A] font-semibold'
                        : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{note}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add Custom Note Bar */}
          <form onSubmit={handleAddCustomNote} className="flex items-center gap-2 pt-3 border-t border-[#1A1A1A]/10">
            <select
              value={customNoteTier}
              onChange={(e) => setCustomNoteTier(e.target.value as any)}
              className="text-xs bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-[#1A1A1A] outline-none font-mono"
            >
              <option value="top">Top Accord</option>
              <option value="mid">Heart Accord</option>
              <option value="base">Base Accord</option>
            </select>
            <input
              type="text"
              value={customNoteInput}
              onChange={(e) => setCustomNoteInput(e.target.value)}
              placeholder="Add custom essential oil / aroma chemical..."
              className="flex-1 text-xs bg-white border border-[#1A1A1A]/20 p-2.5 outline-none focus:border-[#1A1A1A] font-serif"
            />
            <button
              type="submit"
              className="editorial-btn-primary flex items-center gap-1 cursor-pointer py-2.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

        {/* Right: Formulation Specs & Chemical Timeline */}
        <div className="lg:col-span-5 space-y-5">
          {/* Identity & Vessel Card */}
          <div className="bg-[#F0EEE6] p-6 border border-[#1A1A1A]/15 shadow-xs">
            <h3 className="serif text-xl font-bold text-[#1A1A1A] mb-4 pb-2 border-b border-[#1A1A1A]/10">
              Candle Identity
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Candle Title
                </label>
                <input
                  type="text"
                  value={candleName}
                  onChange={(e) => setCandleName(e.target.value)}
                  className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] focus:border-[#1A1A1A] outline-none"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Subtitle / Collection
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] focus:border-[#1A1A1A] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Wax Foundation
                  </label>
                  <select
                    value={selectedWax}
                    onChange={(e) => setSelectedWax(e.target.value)}
                    className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  >
                    {WAX_PROFILES.map(w => (
                      <option key={w.id} value={w.name}>{w.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Vessel Type
                  </label>
                  <select
                    value={vesselType}
                    onChange={(e) => setVesselType(e.target.value)}
                    className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  >
                    <option>8oz Amber Straight Glass</option>
                    <option>10oz Matte Charcoal Vessel</option>
                    <option>4oz Travel Tin</option>
                    <option>12oz Heavy Luxury Glass</option>
                    <option>Ceramic Minimalist Pot</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold">
                    Fragrance Load: {fragranceLoad}%
                  </label>
                  <span className="font-mono text-[10px] text-[#1A1A1A]/60">OPTIMAL RANGE</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="12"
                  step="0.5"
                  value={fragranceLoad}
                  onChange={(e) => setFragranceLoad(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#1A1A1A]/20 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Pour Temperature Timeline */}
          <div className="bg-white p-6 border border-[#1A1A1A]/15 shadow-xs">
            <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-4 pb-2 border-b border-[#1A1A1A]/10">
              <Thermometer className="w-3.5 h-3.5" />
              Pour Schedule &amp; Chemistry
            </h4>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between p-2.5 bg-[#F0EEE6] border border-[#1A1A1A]/10">
                <span className="text-[#1A1A1A]/70">1. Melt Wax:</span>
                <span className="font-bold text-[#1A1A1A]">185°F (85°C)</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[#1A1A1A] text-[#F8F7F2]">
                <span className="font-bold">2. Add Fragrance strictly:</span>
                <span className="font-bold">185°F (2 min stir)</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[#F0EEE6] border border-[#1A1A1A]/10">
                <span className="text-[#1A1A1A]/70">3. Pour Target:</span>
                <span className="font-bold text-[#1A1A1A]">135°F (57°C)</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-[#F0EEE6] border border-[#1A1A1A]/10">
                <span className="text-[#1A1A1A]/70">4. Cure Time:</span>
                <span className="font-bold text-[#1A1A1A]">14 Days @ 72°F</span>
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-[#1A1A1A]/10">
              <button
                type="button"
                onClick={handleSaveCurrent}
                className="w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Save Formulation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
