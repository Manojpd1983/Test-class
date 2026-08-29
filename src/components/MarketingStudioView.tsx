import React, { useState } from 'react';
import { MarketingPackage, CandleRecipe } from '../types';
import { 
  PenTool, 
  Sparkles, 
  Copy, 
  Check, 
  Share2, 
  FileText, 
  Store, 
  Send,
  Instagram,
  Tag
} from 'lucide-react';

interface MarketingStudioViewProps {
  currentRecipe?: CandleRecipe | null;
  onGenerateMarketing: (data: { candleName: string; scentNotes: string; mood: string }) => Promise<MarketingPackage | null>;
  isGenerating: boolean;
}

export const MarketingStudioView: React.FC<MarketingStudioViewProps> = ({
  currentRecipe,
  onGenerateMarketing,
  isGenerating,
}) => {
  const [candleName, setCandleName] = useState(currentRecipe?.name || 'Velvet Santal & Amber');
  const [scentNotes, setScentNotes] = useState(
    currentRecipe
      ? [...currentRecipe.topNotes, ...currentRecipe.midNotes, ...currentRecipe.baseNotes].join(', ')
      : 'Cardamom Pod, Smoked Lavender, Sandalwood, Warm Amber Resin'
  );
  const [mood, setMood] = useState('Editorial luxury boutique, calm warm minimalist sanctuary');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [marketingData, setMarketingData] = useState<MarketingPackage>({
    collectionName: 'The Sanctuary Reserve',
    candleNames: [
      'Velvet Santal No. 07',
      'Amber & Smoked Cardamom',
      'Nocturne Hearthside',
      'Cotswolds Botanical Pour',
    ],
    romanceStory:
      'Crafted for slow mornings and quiet dusk, this hand-poured candle unfolds with luminous crushed cardamom, soothing smoked lavender, and rich sandalwood. Poured in small studio batches with sustainable botanical waxes and braided cotton wicks.',
    scentPyramidCopy: {
      top: 'Bright cardamom pod and bergamot peel that greet you the instant you light the wick.',
      heart: 'Smoked French lavender and crushed black cedarwood that blossom as the melt pool deepens.',
      base: 'Golden amber resin and creamy sandalwood that anchor the space for hours.',
    },
    packagingLabelText:
      'HAND-POURED BOTANICAL CANDLE\nLUMINA ARTISAN ATELIER\nVELVET SANTAL & AMBER\nTop: Cardamom • Heart: Smoked Lavender • Base: Sandalwood\nNet Wt. 8 oz / 227g | ~50 Hr Burn Time\nBatch No. 04 / Studio Handcrafted',
    socialCaption:
      'A quiet invitation to slow down. ✨ Our newest small-batch pour is infused with warm amber resin, smoked lavender, and Australian sandalwood. Hand-poured with pure botanical wax for a clean, peaceful flame. Now available in the atelier. #LuminaArtisan #CandleCraft #BespokeFragrance #SlowLiving',
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await onGenerateMarketing({ candleName, scentNotes, mood });
    if (result) {
      setMarketingData(result);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col gap-10">
      {/* Editorial Header */}
      <div className="max-w-3xl pb-6 border-b border-[#1A1A1A]/10">
        <div className="flex items-center gap-3 mb-3">
          <span className="editorial-tag">
            06 — EDITORIAL
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
            PROSE &amp; BRAND ATELIER
          </span>
        </div>
        <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] tracking-tight leading-[1.15]">
          Candle Romance &amp; Packaging Studio
        </h1>
        <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1 leading-relaxed font-serif italic max-w-xl">
          Evocative scent narratives, vessel label typography, and editorial publication copy tailored for luxury apothecary brands.
        </p>
      </div>

      {/* Main Grid: Prompt Form vs Generated Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="lg:col-span-5 bg-[#F0EEE6] p-6 sm:p-7 border border-[#1A1A1A]/15 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
            <h3 className="serif text-xl font-bold text-[#1A1A1A]">
              Concept Brief
            </h3>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/50">PARAMETERS</span>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4 text-xs">
            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                Working Candle Title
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
                Scent Notes Accord
              </label>
              <textarea
                value={scentNotes}
                onChange={(e) => setScentNotes(e.target.value)}
                rows={3}
                className="w-full bg-white border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] focus:border-[#1A1A1A] outline-none resize-none"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                Aesthetic &amp; Atmosphere
              </label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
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
                  <span>COMPOSING PROSE...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>GENERATE PROSE &amp; LABELS</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Generated Luxury Output Cards */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Evocative Product Romance Story */}
          <div className="bg-white p-6 sm:p-7 border border-[#1A1A1A]/15 shadow-xs">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1A1A1A]/10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Editorial Romance Prose
              </span>
              <button
                onClick={() => handleCopy(marketingData.romanceStory, 'story')}
                className="text-[11px] font-mono text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'story' ? <Check className="w-3 h-3 text-[#1A1A1A]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'story' ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
            <p className="serif text-base sm:text-lg text-[#1A1A1A] leading-relaxed italic">
              "{marketingData.romanceStory}"
            </p>
          </div>

          {/* 2. Boutique Name Concepts */}
          <div className="bg-[#F0EEE6] p-6 border border-[#1A1A1A]/15 shadow-xs">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1A1A1A]/10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Collection Nomenclature ({marketingData.collectionName})
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {marketingData.candleNames.map((name, idx) => (
                <div
                  key={idx}
                  onClick={() => handleCopy(name, `name-${idx}`)}
                  className="bg-white p-3 border border-[#1A1A1A]/15 hover:border-[#1A1A1A] flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="serif text-xs font-bold text-[#1A1A1A]">{name}</span>
                  {copiedKey === `name-${idx}` ? (
                    <Check className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#1A1A1A]/50" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3. Front & Back Jar Label Text */}
          <div className="bg-white p-6 border border-[#1A1A1A]/15 shadow-xs">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1A1A1A]/10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5" />
                Jar Packaging Label Layout
              </span>
              <button
                onClick={() => handleCopy(marketingData.packagingLabelText, 'label')}
                className="text-[11px] font-mono text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'label' ? <Check className="w-3 h-3 text-[#1A1A1A]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'label' ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
            <pre className="font-mono text-[11px] bg-[#F0EEE6] p-4 text-[#1A1A1A] border border-[#1A1A1A]/10 whitespace-pre-wrap leading-relaxed">
              {marketingData.packagingLabelText}
            </pre>
          </div>

          {/* 4. Social Launch Caption */}
          <div className="bg-white p-6 border border-[#1A1A1A]/15 shadow-xs">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1A1A1A]/10">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5" />
                Editorial Launch Communication
              </span>
              <button
                onClick={() => handleCopy(marketingData.socialCaption, 'social')}
                className="text-[11px] font-mono text-[#1A1A1A] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'social' ? <Check className="w-3 h-3 text-[#1A1A1A]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'social' ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>
            <p className="text-xs text-[#1A1A1A]/80 leading-relaxed bg-[#F0EEE6] p-4 border border-[#1A1A1A]/10 font-serif">
              {marketingData.socialCaption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
