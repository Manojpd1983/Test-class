import React, { useState } from 'react';
import { TROUBLESHOOT_DEFECTS } from '../data/candleData';
import { TroubleshootDefect, TestLogEntry } from '../types';
import { 
  Wrench, 
  Search, 
  HelpCircle, 
  FlaskConical, 
  Plus, 
  CircleDot, 
  Snowflake, 
  Droplet, 
  Triangle, 
  Sprout, 
  Wind,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

interface TroubleshootViewProps {
  onAddToTestLog: (entry: Partial<TestLogEntry>) => void;
  onCustomTroubleshoot: (query: string) => Promise<TroubleshootDefect | null>;
}

export const TroubleshootView: React.FC<TroubleshootViewProps> = ({
  onAddToTestLog,
  onCustomTroubleshoot,
}) => {
  const [selectedId, setSelectedId] = useState<string>('tunneling');
  const [customQuery, setCustomQuery] = useState('');
  const [isAnalyzingCustom, setIsAnalyzingCustom] = useState(false);
  const [activeDefect, setActiveDefect] = useState<TroubleshootDefect>(
    TROUBLESHOOT_DEFECTS[0]
  );
  const [addedToast, setAddedToast] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleSelectProblem = (defect: TroubleshootDefect) => {
    setSelectedId(defect.id);
    setActiveDefect(defect);
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;

    setIsAnalyzingCustom(true);
    const result = await onCustomTroubleshoot(customQuery);
    setIsAnalyzingCustom(false);

    if (result) {
      setActiveDefect(result);
      setSelectedId('custom');
    }
  };

  const handleAddCurrentToLog = () => {
    onAddToTestLog({
      candleName: `Test Log: Fix ${activeDefect.title}`,
      defectsNoted: [activeDefect.title],
      resolutionNotes: `${activeDefect.recommendedFix} Next test: ${activeDefect.nextPourSuggestion}`,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  const getDefectIcon = (iconName: string) => {
    switch (iconName) {
      case 'radio_button_unchecked':
        return <CircleDot className="w-5 h-5" />;
      case 'ac_unit':
        return <Snowflake className="w-5 h-5" />;
      case 'water_drop':
        return <Droplet className="w-5 h-5" />;
      case 'change_history':
        return <Triangle className="w-5 h-5" />;
      case 'grass':
        return <Sprout className="w-5 h-5" />;
      case 'air':
        return <Wind className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col">
      {/* Editorial Header Section */}
      <div className="max-w-3xl mb-10 pb-6 border-b border-[#1A1A1A]/10">
        <div className="flex items-center gap-3 mb-3">
          <span className="editorial-tag">
            LABORATORY DIAGNOSTICS
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
            05 — ASTM PHYSICAL ANALYSIS
          </span>
        </div>

        <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] mb-3 tracking-tight leading-[1.15]">
          Physical Anomalies &amp; Defect Repair
        </h1>

        <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed font-serif italic max-w-xl">
          Thermal, crystalline, and adhesion diagnostics isolating root causes for tunneling, surface frosting, sinkholes, and throw irregularities.
        </p>
      </div>

      {/* Main 2-Column Troubleshooter Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Problem Selection Grid */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TROUBLESHOOT_DEFECTS.map((defect, idx) => {
              const isActive = selectedId === defect.id;
              return (
                <button
                  key={defect.id}
                  onClick={() => handleSelectProblem(defect)}
                  className={`text-left p-4 sm:p-5 border transition-all duration-150 relative cursor-pointer flex flex-col justify-between h-36 ${
                    isActive
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F8F7F2] shadow-sm'
                      : 'border-[#1A1A1A]/15 bg-[#F0EEE6] text-[#1A1A1A] hover:border-[#1A1A1A]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-mono text-[9px] uppercase tracking-widest ${isActive ? 'text-[#F8F7F2]/60' : 'text-[#1A1A1A]/50'}`}>
                      DEFECT 0{idx + 1}
                    </span>
                    <div className={isActive ? 'text-[#F8F7F2]' : 'text-[#1A1A1A]'}>
                      {getDefectIcon(defect.icon)}
                    </div>
                  </div>

                  <div>
                    <h3 className={`serif text-base font-bold mb-0.5 ${isActive ? 'text-[#F8F7F2]' : 'text-[#1A1A1A]'}`}>
                      {defect.title}
                    </h3>
                    <p className={`text-[11px] leading-snug ${isActive ? 'text-[#F8F7F2]/75 font-serif italic' : 'text-[#1A1A1A]/70'}`}>
                      {defect.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Custom Diagnostic Assistant Card */}
          <div className="mt-2 bg-white p-5 border border-[#1A1A1A]/15 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Custom Defect Analysis
              </span>
              <button 
                onClick={() => setShowCustomInput(!showCustomInput)}
                className="text-[11px] font-mono text-[#1A1A1A] uppercase tracking-widest underline hover:opacity-70 cursor-pointer"
              >
                {showCustomInput ? '[CLOSE]' : '[CUSTOM PROMPT]'}
              </button>
            </div>
            
            {showCustomInput ? (
              <form onSubmit={handleCustomSubmit} className="mt-3 flex flex-col gap-3">
                <textarea
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="Describe your candle anomaly (e.g., 'Radial crack with wooden wick, burning with black carbon smoke after 3 hours')..."
                  className="w-full text-xs p-3 bg-[#F0EEE6] border border-[#1A1A1A]/20 focus:border-[#1A1A1A] outline-none resize-none min-h-[80px] font-serif"
                />
                <button
                  type="submit"
                  disabled={isAnalyzingCustom}
                  className="editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isAnalyzingCustom ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>DIAGNOSING...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>RUN DIAGNOSIS</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-serif italic">
                Experiencing an unlisted anomaly? Submit your exact substrate, ambient pouring temperature, and cure conditions for chemical evaluation.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: AI Analysis & Solution Area */}
        <div className="lg:col-span-7 bg-white border border-[#1A1A1A]/15 p-6 sm:p-8 shadow-xs flex flex-col min-h-[580px]">
          {/* Analysis Header */}
          <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b border-[#1A1A1A]/10">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block mb-1">
                DIAGNOSTIC REPORT
              </span>
              <h2 className="serif text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
                {activeDefect.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed mt-2 font-serif italic">
                "{activeDefect.summary}"
              </p>
            </div>

            {/* Macro Image Preview */}
            {activeDefect.imageUrl && (
              <div className="hidden sm:block w-24 h-24 border border-[#1A1A1A]/20 shrink-0 bg-[#F0EEE6] overflow-hidden">
                <img
                  src={activeDefect.imageUrl}
                  alt={activeDefect.title}
                  className="w-full h-full object-cover grayscale opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>

          {/* Solution Modules Stack */}
          <div className="space-y-5 flex-grow">
            {/* 1. Possible Causes */}
            <div className="bg-[#F0EEE6] p-5 border-l-2 border-[#1A1A1A]">
              <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-3">
                <Search className="w-3.5 h-3.5" />
                Root Physical Causes
              </h4>
              <ul className="space-y-2 text-xs text-[#1A1A1A]/80 leading-relaxed">
                {activeDefect.causes.map((cause, idx) => {
                  const parts = cause.split(':');
                  if (parts.length > 1) {
                    return (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-[10px] text-[#1A1A1A]/50 shrink-0">0{idx + 1}.</span>
                        <div>
                          <strong className="text-[#1A1A1A] font-semibold">{parts[0]}:</strong>
                          <span>{parts.slice(1).join(':')}</span>
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-[10px] text-[#1A1A1A]/50 shrink-0">0{idx + 1}.</span>
                      <span>{cause}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 2. Recommended Fix (Current Candle) */}
            <div className="bg-[#F0EEE6] p-5 border-l-2 border-[#1A1A1A]/50">
              <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-2">
                <Lightbulb className="w-3.5 h-3.5" />
                Immediate Remediation Protocol
              </h4>
              <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-serif">
                {activeDefect.recommendedFix}
              </p>
            </div>

            {/* 3. Next Test Pour Suggestion */}
            <div className="bg-white p-5 border border-[#1A1A1A]/20 mt-auto">
              <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-2">
                <FlaskConical className="w-3.5 h-3.5" />
                Subsequent Pour Adjustment
              </h4>

              <p className="text-xs text-[#1A1A1A]/80 mb-4 leading-relaxed font-serif">
                {activeDefect.nextPourSuggestion}
              </p>

              {activeDefect.pourVariablesToAdjust && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4 text-[11px] font-mono">
                  {Object.entries(activeDefect.pourVariablesToAdjust).map(([k, v]) => (
                    <div key={k} className="bg-[#F0EEE6] border border-[#1A1A1A]/10 p-2.5">
                      <span className="text-[#1A1A1A]/60 uppercase text-[9px] block">
                        {k.replace(/([A-Z])/g, ' $1')}
                      </span>
                      <span className="font-semibold text-[#1A1A1A]">{v}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddCurrentToLog}
                  className="editorial-btn-primary flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log To Lab Records</span>
                </button>

                {addedToast && (
                  <span className="text-xs font-mono text-[#1A1A1A] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    RECORD_SAVED
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
