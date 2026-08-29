import React, { useState } from 'react';
import { CandleRecipe, TestLogEntry } from '../types';
import { 
  BookOpen, 
  FlaskConical, 
  Printer, 
  Trash2, 
  Plus, 
  Flame, 
  Star, 
  Calculator, 
  Clock, 
  Scale, 
  CheckCircle2,
  X,
  AlertCircle
} from 'lucide-react';

interface MyRecipesViewProps {
  recipes: CandleRecipe[];
  testLogs: TestLogEntry[];
  onSelectRecipe: (recipe: CandleRecipe) => void;
  onDeleteRecipe: (id: string) => void;
  onOpenPrintModal: (recipe: CandleRecipe) => void;
  onOpenCalculatorWithRecipe: (recipe: CandleRecipe) => void;
  onAddTestLog: (log: TestLogEntry) => void;
}

export const MyRecipesView: React.FC<MyRecipesViewProps> = ({
  recipes,
  testLogs,
  onSelectRecipe,
  onDeleteRecipe,
  onOpenPrintModal,
  onOpenCalculatorWithRecipe,
  onAddTestLog,
}) => {
  const [activeTab, setActiveTab] = useState<'recipes' | 'logs'>('recipes');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // New Log Form State
  const [candleName, setCandleName] = useState(recipes[0]?.name || 'Velvet Santal Batch #01');
  const [waxType, setWaxType] = useState('Golden Brands 464 Soy');
  const [wickSize, setWickSize] = useState('CD 12');
  const [burnHour, setBurnHour] = useState(4);
  const [meltPoolDiameter, setMeltPoolDiameter] = useState(2.8);
  const [flameQuality, setFlameQuality] = useState<'Steady & Calm' | 'Flickering' | 'Too High (>1.5")' | 'Drowning / Weak'>('Steady & Calm');
  const [hotThrow, setHotThrow] = useState(5);
  const [coldThrow, setColdThrow] = useState(5);
  const [defectNotes, setDefectNotes] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState('Full melt pool reached within 2.5 hours. Excellent hot throw diffusion.');

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: TestLogEntry = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      candleName,
      waxType,
      wickSize,
      fragranceName: 'Studio Blend',
      fragrancePercent: 8.5,
      vesselSize: '8oz Glass',
      cureDays: 14,
      burnTestHour: burnHour,
      meltPoolDiameterInches: meltPoolDiameter,
      meltPoolDepthInches: 0.25,
      flameQuality,
      hotThrowRating: hotThrow,
      coldThrowRating: coldThrow,
      defectsNoted: defectNotes ? [defectNotes] : [],
      resolutionNotes,
    };
    onAddTestLog(newLog);
    setIsLogModalOpen(false);
  };

  return (
    <div className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 md:py-14 flex flex-col gap-8">
      {/* Editorial Header & Sub-Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#1A1A1A]/10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="editorial-tag">
              07 — ARCHIVES
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#1A1A1A]/60">
              LABORATORY REGISTRY
            </span>
          </div>
          <h1 className="serif text-[34px] sm:text-[44px] md:text-[50px] font-bold text-[#1A1A1A] tracking-tight leading-[1.15]">
            Formulations &amp; Test Logs
          </h1>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1 font-serif italic max-w-xl">
            Archival repository of past candle recipes, batch parameters, and ASTM quality burn logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`cursor-pointer ${activeTab === 'recipes' ? 'editorial-btn-primary' : 'editorial-btn-outline'}`}
          >
            Formulations ({recipes.length})
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`cursor-pointer ${activeTab === 'logs' ? 'editorial-btn-primary' : 'editorial-btn-outline'}`}
          >
            Burn Logs ({testLogs.length})
          </button>
        </div>
      </div>

      {/* RECIPES TAB */}
      {activeTab === 'recipes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recipes.map((recipe, idx) => (
            <div
              key={recipe.id}
              className="bg-white p-6 sm:p-7 border border-[#1A1A1A]/15 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-[#1A1A1A]/10">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block mb-0.5">
                      RECIPE 0{idx + 1} — {recipe.subtitle}
                    </span>
                    <h3 className="serif text-2xl font-bold text-[#1A1A1A]">
                      {recipe.name}
                    </h3>
                  </div>
                  <span className="editorial-tag">
                    {recipe.fragranceLoad}% LOAD
                  </span>
                </div>

                <p className="text-xs text-[#1A1A1A]/75 font-serif italic leading-relaxed mb-5">
                  "{recipe.story}"
                </p>

                {/* Scent Accord Tags */}
                <div className="space-y-1.5 mb-5 text-xs font-serif bg-[#F0EEE6] p-3.5 border border-[#1A1A1A]/10">
                  <div className="text-[11px]">
                    <strong className="font-mono text-[10px] uppercase text-[#1A1A1A] tracking-wider mr-1.5">Top:</strong> {recipe.topNotes.join(', ')}
                  </div>
                  <div className="text-[11px]">
                    <strong className="font-mono text-[10px] uppercase text-[#1A1A1A] tracking-wider mr-1.5">Heart:</strong> {recipe.midNotes.join(', ')}
                  </div>
                  <div className="text-[11px]">
                    <strong className="font-mono text-[10px] uppercase text-[#1A1A1A] tracking-wider mr-1.5">Base:</strong> {recipe.baseNotes.join(', ')}
                  </div>
                </div>

                {/* Specs Pills */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-[#F0EEE6] text-center text-xs mb-5 font-mono">
                  <div>
                    <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Wax</span>
                    <span className="font-semibold text-[#1A1A1A] truncate block">{recipe.waxType.split(' ')[0]}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Wick</span>
                    <span className="font-semibold text-[#1A1A1A] truncate block">{recipe.wickRecommendation.split(' ')[0]}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-[#1A1A1A]/60 uppercase block">Cure</span>
                    <span className="font-semibold text-[#1A1A1A] truncate block">{recipe.cureTime.split(' ')[0]}</span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenCalculatorWithRecipe(recipe)}
                    className="editorial-btn-outline flex items-center gap-1.5 cursor-pointer text-[10px] py-1.5 px-3"
                    title="Scale in Batch Calculator"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Batch Scale</span>
                  </button>
                  <button
                    onClick={() => onOpenPrintModal(recipe)}
                    className="editorial-btn-outline flex items-center gap-1.5 cursor-pointer text-[10px] py-1.5 px-3"
                    title="Print Label"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Labels</span>
                  </button>
                </div>

                <button
                  onClick={() => onDeleteRecipe(recipe.id)}
                  className="p-1.5 text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors cursor-pointer"
                  title="Archive Formula"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TEST LOGS TAB */}
      {activeTab === 'logs' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-xs text-[#1A1A1A]/60 font-serif italic">
              Quality Assurance burns logged according to ASTM candle safety standards
            </p>
            <button
              onClick={() => setIsLogModalOpen(true)}
              className="editorial-btn-primary flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Burn Test</span>
            </button>
          </div>

          <div className="bg-white border border-[#1A1A1A]/15 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F0EEE6] border-b border-[#1A1A1A]/15 text-[#1A1A1A] font-mono text-[9px] uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Date &amp; Candle</th>
                    <th className="p-4">Wax / Wick</th>
                    <th className="p-4">Burn Test</th>
                    <th className="p-4">Melt Pool</th>
                    <th className="p-4">Flame Quality</th>
                    <th className="p-4">Hot Throw</th>
                    <th className="p-4">Observations / Fixes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/10">
                  {testLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#F0EEE6]/40 transition-colors">
                      <td className="p-4 font-semibold text-[#1A1A1A]">
                        <div className="font-serif">{log.candleName}</div>
                        <div className="text-[10px] font-mono text-[#1A1A1A]/50">{log.date}</div>
                      </td>
                      <td className="p-4 text-[#1A1A1A]/80 font-mono text-[11px]">
                        <div>{log.waxType}</div>
                        <div className="text-[10px] text-[#1A1A1A]/50">Wick: {log.wickSize}</div>
                      </td>
                      <td className="p-4 text-[#1A1A1A]/80 font-mono text-[11px]">
                        <span className="font-semibold text-[#1A1A1A]">{log.burnTestHour} hr test</span>
                        <div className="text-[10px] text-[#1A1A1A]/50">{log.cureDays} days cure</div>
                      </td>
                      <td className="p-4 text-[#1A1A1A]/80 font-mono text-[11px]">
                        <span className="font-semibold text-[#1A1A1A]">{log.meltPoolDiameterInches}"</span>
                        <div className="text-[10px] text-[#1A1A1A]/50">{log.meltPoolDepthInches}" depth</div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-2 py-0.5 text-[9px] font-mono uppercase font-semibold ${
                          log.flameQuality === 'Steady & Calm'
                            ? 'bg-[#1A1A1A] text-[#F8F7F2]'
                            : 'bg-transparent border border-[#1A1A1A] text-[#1A1A1A]'
                        }`}>
                          {log.flameQuality}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-0.5 text-[#1A1A1A]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < log.hotThrowRating
                                  ? 'fill-[#1A1A1A] text-[#1A1A1A]'
                                  : 'text-[#1A1A1A]/20'
                              }`}
                            />
                          ))}
                        </div>
                      </td>
                      <td className="p-4 max-w-xs text-[#1A1A1A]/80 text-xs font-serif leading-snug">
                        {log.defectsNoted.length > 0 && (
                          <div className="text-[#1A1A1A] font-semibold mb-0.5 font-mono text-[10px]">
                            DEFECT: {log.defectsNoted.join(', ')}
                          </div>
                        )}
                        <div>{log.resolutionNotes}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Burn Test Log Entry Modal */}
      {isLogModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 border border-[#1A1A1A]/30 shadow-2xl relative animate-fade-in">
            <button
              onClick={() => setIsLogModalOpen(false)}
              className="absolute top-5 right-5 p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block mb-1">
              ASTM LAB ENTRY
            </span>
            <h3 className="serif text-2xl font-bold text-[#1A1A1A] mb-1">
              Record Candle Burn Test
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 mb-6 font-serif italic">
              Log melt pool metrics, flame velocity, and hot throw ratings
            </p>

            <form onSubmit={handleCreateLog} className="space-y-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Candle / Formula Title
                </label>
                <input
                  type="text"
                  value={candleName}
                  onChange={(e) => setCandleName(e.target.value)}
                  className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Wax Used
                  </label>
                  <input
                    type="text"
                    value={waxType}
                    onChange={(e) => setWaxType(e.target.value)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Wick Size
                  </label>
                  <input
                    type="text"
                    value={wickSize}
                    onChange={(e) => setWickSize(e.target.value)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Burn Duration (Hours)
                  </label>
                  <input
                    type="number"
                    value={burnHour}
                    onChange={(e) => setBurnHour(parseInt(e.target.value) || 1)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Melt Pool (Inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={meltPoolDiameter}
                    onChange={(e) => setMeltPoolDiameter(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Flame Behavior
                  </label>
                  <select
                    value={flameQuality}
                    onChange={(e) => setFlameQuality(e.target.value as any)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  >
                    <option>Steady & Calm</option>
                    <option>Flickering</option>
                    <option>Too High (&gt;1.5")</option>
                    <option>Drowning / Weak</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                    Hot Throw (1-5)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={hotThrow}
                    onChange={(e) => setHotThrow(parseInt(e.target.value) || 5)}
                    className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs text-[#1A1A1A] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A] font-semibold block mb-1">
                  Observations &amp; Fixes
                </label>
                <textarea
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-2.5 text-xs font-serif text-[#1A1A1A] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full editorial-btn-primary cursor-pointer mt-2"
              >
                Log to Archive
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
