import React, { useState, useMemo } from 'react';
import { WAX_PROFILES } from '../data/candleData';
import { CandleRecipe } from '../types';
import { 
  FlaskConical, 
  Calculator, 
  AlertTriangle, 
  Save, 
  Printer, 
  ChevronDown, 
  CheckCircle2, 
  Layers,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface CalculatorViewProps {
  onSaveFormula: (recipe: CandleRecipe) => void;
  onOpenPrintModal: (recipe: CandleRecipe) => void;
  initialRecipe?: CandleRecipe | null;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({
  onSaveFormula,
  onOpenPrintModal,
  initialRecipe,
}) => {
  const [selectedWaxId, setSelectedWaxId] = useState<string>(
    initialRecipe ? WAX_PROFILES.find(w => w.name === initialRecipe.waxType)?.id || 'gb-464' : 'gb-464'
  );
  const [vesselCapacityOz, setVesselCapacityOz] = useState<number>(
    initialRecipe?.vesselCapacityOz || 8
  );
  const [candleCount, setCandleCount] = useState<number>(
    initialRecipe?.candleCount || 12
  );
  const [fragranceLoad, setFragranceLoad] = useState<number>(
    initialRecipe?.fragranceLoad || 8
  );
  const [formulaName, setFormulaName] = useState<string>(
    initialRecipe?.name || 'Artisan Small-Batch Pour'
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Selected Wax Profile
  const currentWax = useMemo(() => {
    return WAX_PROFILES.find((w) => w.id === selectedWaxId) || WAX_PROFILES[0];
  }, [selectedWaxId]);

  // Calculations
  const calculations = useMemo(() => {
    const totalBatchWeightOz = vesselCapacityOz * candleCount;
    const fragranceDecimal = fragranceLoad / 100;
    
    // Exact wax and fragrance breakdown
    const totalWaxOz = totalBatchWeightOz / (1 + fragranceDecimal);
    const totalFragranceOz = totalBatchWeightOz - totalWaxOz;

    const perCandleWaxOz = totalWaxOz / (candleCount || 1);
    const perCandleFragranceOz = totalFragranceOz / (candleCount || 1);

    const waxPercentage = (totalWaxOz / totalBatchWeightOz) * 100;
    const fragrancePercentage = (totalFragranceOz / totalBatchWeightOz) * 100;

    const OZ_TO_GRAMS = 28.3495;
    const totalWaxGrams = totalWaxOz * OZ_TO_GRAMS;
    const totalFragranceGrams = totalFragranceOz * OZ_TO_GRAMS;

    return {
      totalBatchWeightOz: Number(totalBatchWeightOz.toFixed(2)),
      totalWaxOz: Number(totalWaxOz.toFixed(2)),
      totalFragranceOz: Number(totalFragranceOz.toFixed(2)),
      perCandleWaxOz: Number(perCandleWaxOz.toFixed(2)),
      perCandleFragranceOz: Number(perCandleFragranceOz.toFixed(2)),
      waxPercentage: Number(waxPercentage.toFixed(1)),
      fragrancePercentage: Number(fragrancePercentage.toFixed(1)),
      totalWaxGrams: Number(totalWaxGrams.toFixed(1)),
      totalFragranceGrams: Number(totalFragranceGrams.toFixed(1)),
    };
  }, [vesselCapacityOz, candleCount, fragranceLoad]);

  const isExceedingSafety = fragranceLoad > currentWax.maxFragranceLoad;

  const currentFormulaObject: CandleRecipe = useMemo(() => ({
    id: `formula-${Date.now()}`,
    name: formulaName,
    subtitle: `${currentWax.name} • ${fragranceLoad}% Fragrance`,
    story: `Formulated batch of ${candleCount} candles in ${vesselCapacityOz}oz containers with ${currentWax.name}.`,
    waxType: currentWax.name,
    fragranceLoad,
    vesselCapacityOz,
    candleCount,
    topNotes: ['Artisan Fragrance Blend'],
    midNotes: ['Warm Heart Accord'],
    baseNotes: ['Botanical Base'],
    wickRecommendation: `CD 10-12 or ECO 8 for ${vesselCapacityOz}oz diameter`,
    meltTemp: `${currentWax.meltTempF}°F`,
    fragranceAddTemp: `${currentWax.fragranceAddTempF}°F`,
    pourTemp: `${currentWax.pourTempF}°F`,
    cureTime: `${currentWax.cureDays} Days`,
    safetyNotes: isExceedingSafety 
      ? `Safety Alert: Fragrance load exceeds ${currentWax.maxFragranceLoad}% maximum for ${currentWax.name}.`
      : `Safe formulation within the ${currentWax.maxFragranceLoad}% maximum fragrance threshold.`,
    calculatedMetrics: calculations,
    createdAt: new Date().toISOString().split('T')[0],
  }), [formulaName, currentWax, fragranceLoad, vesselCapacityOz, candleCount, isExceedingSafety, calculations]);

  const handleSave = () => {
    onSaveFormula(currentFormulaObject);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePrint = () => {
    onOpenPrintModal(currentFormulaObject);
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col">
      {/* Editorial Header Section */}
      <div className="mb-10 max-w-3xl pb-6 border-b border-[#1A1A1A]/10">
        <div className="flex items-center gap-3 mb-3">
          <span className="editorial-tag">
            SCALE &amp; METRIC SPECIFICATION
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
            04 — LABORATORY PRECISION
          </span>
        </div>

        <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] mb-3 tracking-tight leading-[1.15]">
          Candle Formulation &amp; Batching
        </h1>

        <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed font-serif italic max-w-xl">
          Physical density algorithms computing net wax substrate vs aromatic payload for small-batch and commercial candle runs.
        </p>
      </div>

      {/* Main Grid: Inputs vs Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Batch Details Form */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#F0EEE6] p-6 sm:p-7 border border-[#1A1A1A]/15 shadow-xs transition-all">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#1A1A1A]/10">
              <h2 className="serif text-xl font-bold text-[#1A1A1A]">
                Batch Parameters
              </h2>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/50">INPUT MATRIX</span>
            </div>

            <form className="space-y-5 text-xs" onSubmit={(e) => e.preventDefault()}>
              {/* Formula Custom Name */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold mb-1.5">
                  Formula / Batch Title
                </label>
                <input
                  type="text"
                  value={formulaName}
                  onChange={(e) => setFormulaName(e.target.value)}
                  className="w-full bg-white border border-[#1A1A1A]/20 focus:border-[#1A1A1A] p-3 text-xs font-serif text-[#1A1A1A] outline-none transition-colors"
                />
              </div>

              {/* Wax Foundation Selector */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold mb-1.5">
                  Wax Substrate
                </label>
                <div className="relative">
                  <select
                    value={selectedWaxId}
                    onChange={(e) => setSelectedWaxId(e.target.value)}
                    className="w-full bg-white border border-[#1A1A1A]/20 focus:border-[#1A1A1A] p-3 pr-8 text-xs text-[#1A1A1A] appearance-none outline-none cursor-pointer transition-colors"
                  >
                    {WAX_PROFILES.map((wax) => (
                      <option key={wax.id} value={wax.id}>
                        {wax.name} ({wax.type})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-3.5 text-[#1A1A1A]/60 pointer-events-none" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-[#1A1A1A]/60 mt-1.5">
                  <span>MAX LOAD: {currentWax.maxFragranceLoad}%</span>
                  <span>MELT: {currentWax.meltTempF}°F</span>
                </div>
              </div>

              {/* Vessel Capacity & Count Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold mb-1.5">
                    Vessel (oz)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="64"
                    step="0.5"
                    value={vesselCapacityOz}
                    onChange={(e) => setVesselCapacityOz(Math.max(0.5, parseFloat(e.target.value) || 0))}
                    className="w-full bg-white border border-[#1A1A1A]/20 focus:border-[#1A1A1A] p-3 text-xs text-[#1A1A1A] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold mb-1.5">
                    Batch Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={candleCount}
                    onChange={(e) => setCandleCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-white border border-[#1A1A1A]/20 focus:border-[#1A1A1A] p-3 text-xs text-[#1A1A1A] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Fragrance Load Slider */}
              <div className="pt-2">
                <div className="flex justify-between items-end mb-2">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-semibold">
                    Fragrance Load (%)
                  </label>
                  <span className="serif text-xl font-bold text-[#1A1A1A]">
                    {fragranceLoad}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.5"
                  value={fragranceLoad}
                  onChange={(e) => setFragranceLoad(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#1A1A1A]/20 appearance-none cursor-pointer"
                />

                <div className="flex justify-between mt-2 text-[10px] font-mono uppercase text-[#1A1A1A]/60">
                  <span>Subtle (4%)</span>
                  <span>Artisan (8%)</span>
                  <span>Max (12%+)</span>
                </div>
              </div>
            </form>
          </div>

          {/* Safety Threshold Alert in Editorial Layout */}
          <div
            className={`p-4 border text-xs flex items-start space-x-3 transition-colors ${
              isExceedingSafety
                ? 'bg-[#1A1A1A] text-[#F8F7F2] border-[#1A1A1A]'
                : 'bg-white border-[#1A1A1A]/15 text-[#1A1A1A]'
            }`}
          >
            <AlertTriangle
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                isExceedingSafety ? 'text-white' : 'text-[#1A1A1A]'
              }`}
            />
            <div>
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
                {isExceedingSafety ? 'SAFETY LIMIT EXCEEDED' : 'ASTM F2417 PHYSICAL THRESHOLD'}
              </h4>
              <p className="text-[11px] leading-relaxed opacity-85">
                {currentWax.name} maximum load is {currentWax.maxFragranceLoad}%.
                {isExceedingSafety
                  ? ` Your selected ${fragranceLoad}% load can cause candle flares, oil syneresis (sweating), and uncentered burn pools.`
                  : ' Optimal thermal binding occurs when fragrance is stirred for full 2 minutes at 185°F.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Measurement Results & Density Breakdown */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top 2 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#1A1A1A]/15 p-6 shadow-xs">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1A1A1A]/60 font-semibold mb-1.5">
                Total Batch Weight
              </div>
              <div className="serif text-[34px] sm:text-[38px] font-bold text-[#1A1A1A] leading-none">
                {calculations.totalBatchWeightOz}{' '}
                <span className="text-base font-mono font-normal text-[#1A1A1A]/60">oz</span>
              </div>
              <div className="text-[11px] font-mono text-[#1A1A1A]/70 mt-2">
                {(calculations.totalBatchWeightOz * 28.3495).toFixed(1)} grams net
              </div>
            </div>

            <div className="bg-white border border-[#1A1A1A]/15 p-6 shadow-xs">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1A1A1A]/60 font-semibold mb-1.5">
                Per-Candle Fill
              </div>
              <div className="serif text-[34px] sm:text-[38px] font-bold text-[#1A1A1A] leading-none">
                {vesselCapacityOz}{' '}
                <span className="text-base font-mono font-normal text-[#1A1A1A]/60">oz</span>
              </div>
              <div className="text-[11px] font-mono text-[#1A1A1A]/70 mt-2">
                {(vesselCapacityOz * 28.3495).toFixed(1)} grams per vessel
              </div>
            </div>
          </div>

          {/* Breakdown Panel with High-Contrast Editorial Cylinder Visual */}
          <div className="bg-white border border-[#1A1A1A]/15 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#1A1A1A]/10">
              <h3 className="serif text-2xl font-bold text-[#1A1A1A]">
                Volumetric Breakdown
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/50">RATIO DYNAMICS</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 items-center">
              {/* Visual Cylinder Graphic */}
              <div className="w-full sm:w-1/3 flex flex-col items-center">
                <div className="relative w-20 h-56 bg-[#F0EEE6] border border-[#1A1A1A]/30 overflow-hidden">
                  {/* Wax Substrate Fill */}
                  <div
                    className="absolute bottom-0 w-full bg-[#D3CFC3] transition-all duration-500"
                    style={{ height: '100%', zIndex: 1 }}
                  />
                  {/* Fragrance Payload Fill */}
                  <div
                    className="absolute bottom-0 w-full bg-[#1A1A1A] transition-all duration-500 shadow-sm"
                    style={{ height: `${Math.min(fragranceLoad * 4, 100)}%`, zIndex: 2 }}
                  />
                </div>

                <div className="mt-4 flex flex-col items-center gap-1 text-[11px] font-mono text-[#1A1A1A]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#D3CFC3] border border-[#1A1A1A]/40" />
                    <span>Wax ({calculations.waxPercentage}%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#1A1A1A]" />
                    <span>Fragrance ({calculations.fragrancePercentage}%)</span>
                  </div>
                </div>
              </div>

              {/* Quantitative Data List */}
              <div className="w-full sm:w-2/3 space-y-4 text-xs">
                {/* Total Wax */}
                <div className="flex justify-between items-end border-b border-[#1A1A1A]/10 pb-3">
                  <div>
                    <div className="font-semibold text-sm text-[#1A1A1A] mb-0.5">
                      Total Wax Substrate
                    </div>
                    <div className="text-[10px] font-mono text-[#1A1A1A]/60">
                      Base foundation ({calculations.waxPercentage}%)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="serif text-xl font-bold text-[#1A1A1A]">
                      {calculations.totalWaxOz} <span className="text-xs font-mono font-normal text-[#1A1A1A]/60">oz</span>
                    </div>
                    <div className="text-[10px] font-mono text-[#1A1A1A]/60">
                      {calculations.totalWaxGrams.toLocaleString()} g
                    </div>
                  </div>
                </div>

                {/* Total Fragrance */}
                <div className="flex justify-between items-end border-b border-[#1A1A1A]/10 pb-3">
                  <div>
                    <div className="font-semibold text-sm text-[#1A1A1A] mb-0.5">
                      Total Fragrance Oil
                    </div>
                    <div className="text-[10px] font-mono text-[#1A1A1A]/60">
                      Aromatic concentrate ({calculations.fragrancePercentage}%)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="serif text-xl font-bold text-[#1A1A1A]">
                      {calculations.totalFragranceOz} <span className="text-xs font-mono font-normal text-[#1A1A1A]/60">oz</span>
                    </div>
                    <div className="text-[10px] font-mono text-[#1A1A1A]/60">
                      {calculations.totalFragranceGrams.toLocaleString()} g
                    </div>
                  </div>
                </div>

                {/* Per Candle Unit Breakdown */}
                <div className="flex justify-between items-end pt-1">
                  <div>
                    <div className="font-semibold text-xs text-[#1A1A1A]">
                      Single Unit Allocation
                    </div>
                    <div className="text-[10px] font-mono text-[#1A1A1A]/60">Wax : Fragrance ratio</div>
                  </div>
                  <div className="text-right font-mono text-xs text-[#1A1A1A] font-semibold">
                    {calculations.perCandleWaxOz} oz : {calculations.perCandleFragranceOz} oz
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Export / Save Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleSave}
              className="editorial-btn-primary flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save to Archives</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="editorial-btn-outline flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Spec Sheet</span>
            </button>

            {savedSuccess && (
              <span className="text-xs font-mono text-[#1A1A1A] font-semibold flex items-center gap-1.5 ml-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                SAVED_TO_ARCHIVES
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
