import React, { useState, useRef } from 'react';
import { NavTab, CandleRecipe } from '../types';
import { 
  Sparkles, 
  Image as ImageIcon, 
  Mic, 
  MicOff, 
  FlaskConical, 
  Calculator, 
  Bandage, 
  PenTool, 
  ArrowRight,
  Flame,
  Scale,
  Clock,
  X
} from 'lucide-react';

interface DashboardViewProps {
  setCurrentTab: (tab: NavTab) => void;
  onGenerateFromPrompt: (prompt: string, imageBase64?: string) => Promise<void>;
  isGenerating: boolean;
  recipes: CandleRecipe[];
  onSelectRecipe: (recipe: CandleRecipe) => void;
  onQuickFormulate: (presetType: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  setCurrentTab,
  onGenerateFromPrompt,
  isGenerating,
  recipes,
  onSelectRecipe,
  onQuickFormulate,
}) => {
  const [promptText, setPromptText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const samplePrompts = [
    "A cozy autumn cabin candle with smoked cedar, clove bud, and warm vanilla in an 8oz amber jar",
    "Calming French lavender, crushed rosemary, and Atlas cedarwood for evening relaxation in soy wax",
    "Sunlit Calabrian bergamot, green fig leaf, and white driftwood for a luxury boutique summer line",
    "Rich roasted espresso bean, Bourbon vanilla, and golden caramel with maximum hot throw",
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your prompt.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setPromptText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleGenerate = () => {
    const query = promptText.trim() || 'A relaxing lavender and cedarwood blend using soy wax for an 8oz tin container';
    onGenerateFromPrompt(query, imagePreview || undefined);
  };

  return (
    <div className="flex-1 px-4 md:px-12 py-8 md:py-12 max-w-[1200px] mx-auto w-full flex flex-col gap-12">
      {/* Hero / Main Creation Section in Editorial Style */}
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto w-full gap-6 mt-2 md:mt-4">
        <div className="flex items-center gap-3">
          <span className="editorial-tag">
            FEATURED ATELIER
          </span>
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#1A1A1A]/60">
            BOTANICAL ESSENCE MATRIX
          </span>
        </div>

        <h2 className="serif text-[38px] sm:text-[48px] md:text-[56px] font-bold text-[#1A1A1A] tracking-tight leading-[1.08]">
          What are you formulating <br className="hidden sm:inline" />
          <span className="italic font-normal">today?</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-lg leading-relaxed">
          An exploration of botanical olfactive architecture through the lens of chemistry, temperature curves, and olfactory accords.
        </p>

        {/* Input Box Card: Crisp Editorial Container */}
        <div className="w-full relative group mt-2">
          <div className="bg-white border border-[#1A1A1A]/20 p-4 sm:p-5 flex flex-col transition-all focus-within:border-[#1A1A1A] shadow-xs">
            {imagePreview && (
              <div className="relative inline-flex items-center gap-3 bg-[#F0EEE6] p-2 mb-3 border border-[#1A1A1A]/10 self-start max-w-full">
                <img src={imagePreview} alt="Reference" className="w-12 h-12 object-cover" />
                <span className="text-[11px] font-mono text-[#1A1A1A] truncate max-w-[180px]">IMAGE_REF_LOADED</span>
                <button 
                  onClick={() => setImagePreview(null)}
                  className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
              placeholder="Describe the candle formulation... (e.g., 'Smoked cedar, Bourbon vanilla, and spiced clove in 8oz soy wax for evening contemplation')"
              className="w-full bg-transparent border-none outline-none resize-none min-h-[110px] font-serif text-base sm:text-lg text-[#1A1A1A] placeholder-[#1A1A1A]/35 focus:ring-0 leading-relaxed"
            />

            {/* Bottom Bar: Attachments & Generate Button */}
            <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#1A1A1A]/10">
              <div className="flex items-center gap-1.5">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F0EEE6] transition-all flex items-center gap-1 text-[11px] font-mono"
                  title="Upload moodboard or inspiration"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">ATTACH</span>
                </button>

                <button
                  type="button"
                  onClick={toggleSpeechRecognition}
                  className={`p-2 transition-all flex items-center gap-1 text-[11px] font-mono ${
                    isListening 
                      ? 'bg-[#1A1A1A] text-white animate-pulse' 
                      : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F0EEE6]'
                  }`}
                  title={isListening ? 'Listening...' : 'Voice prompt'}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span className="hidden sm:inline">{isListening ? 'RECORDING' : 'DICTATE'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="editorial-btn-primary flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-[#F8F7F2]/30 border-t-[#F8F7F2] rounded-full animate-spin" />
                    <span>FORMULATING...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>GENERATE FORMULA</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Prompt Inspiration Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/50 mr-1">Concepts:</span>
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setPromptText(p)}
              className="text-[11px] font-medium text-[#1A1A1A] bg-[#F0EEE6] hover:bg-[#1A1A1A] hover:text-[#F8F7F2] border border-[#1A1A1A]/10 px-3 py-1 transition-all text-left"
            >
              {p.slice(0, 34)}...
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Quick Actions Bento Grid */}
      <section className="w-full mt-2">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#1A1A1A]/10">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#1A1A1A]/50 block">Directory</span>
            <h3 className="serif text-2xl font-bold text-[#1A1A1A]">
              Atelier Workspaces
            </h3>
          </div>
          <span className="text-xs font-mono text-[#1A1A1A]/50">04 MODULES</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Action Card 1: Create Recipe */}
          <div
            onClick={() => setCurrentTab('generator')}
            className="group relative bg-[#F0EEE6] p-6 border border-[#1A1A1A]/15 hover:border-[#1A1A1A] transition-all duration-200 flex flex-col justify-between h-52 cursor-pointer"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-semibold">01 — FORMULATION</span>
                <FlaskConical className="w-4 h-4 text-[#1A1A1A]/70 group-hover:rotate-12 transition-transform" />
              </div>
              <h4 className="serif text-xl font-bold text-[#1A1A1A] mb-1.5 group-hover:italic transition-all">
                Recipe Generator
              </h4>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                Compute chemical temperatures, wick calibers, and note hierarchies.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#1A1A1A] pt-3 border-t border-[#1A1A1A]/10">
              <span>EXPLORE</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Action Card 2: Calculate Batch */}
          <div
            onClick={() => setCurrentTab('calculator')}
            className="group relative bg-[#F0EEE6] p-6 border border-[#1A1A1A]/15 hover:border-[#1A1A1A] transition-all duration-200 flex flex-col justify-between h-52 cursor-pointer"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-semibold">02 — BATCH SCALE</span>
                <Calculator className="w-4 h-4 text-[#1A1A1A]/70 group-hover:rotate-12 transition-transform" />
              </div>
              <h4 className="serif text-xl font-bold text-[#1A1A1A] mb-1.5 group-hover:italic transition-all">
                Batch Calculator
              </h4>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                Physical density equations for exact wax and fragrance oil weights.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#1A1A1A] pt-3 border-t border-[#1A1A1A]/10">
              <span>SCALE NOW</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Action Card 3: Fix Problem */}
          <div
            onClick={() => setCurrentTab('troubleshooter')}
            className="group relative bg-[#F0EEE6] p-6 border border-[#1A1A1A]/15 hover:border-[#1A1A1A] transition-all duration-200 flex flex-col justify-between h-52 cursor-pointer"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#1A1A1A]/60 font-semibold">03 — DIAGNOSTICS</span>
                <Bandage className="w-4 h-4 text-[#1A1A1A]/70 group-hover:rotate-12 transition-transform" />
              </div>
              <h4 className="serif text-xl font-bold text-[#1A1A1A] mb-1.5 group-hover:italic transition-all">
                Troubleshooter
              </h4>
              <p className="text-xs text-[#1A1A1A]/70 leading-relaxed">
                Diagnose tunneling, frosting, sinkholes, and throw irregularities.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#1A1A1A] pt-3 border-t border-[#1A1A1A]/10">
              <span>DIAGNOSE</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Action Card 4: Product Name & Romance */}
          <div
            onClick={() => setCurrentTab('marketing')}
            className="group relative bg-[#1A1A1A] text-[#F8F7F2] p-6 border border-[#1A1A1A] transition-all duration-200 flex flex-col justify-between h-52 cursor-pointer"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F8F7F2]/60 font-semibold">04 — EDITORIAL</span>
                <PenTool className="w-4 h-4 text-[#F8F7F2]/70 group-hover:rotate-12 transition-transform" />
              </div>
              <h4 className="serif text-xl font-bold text-[#F8F7F2] mb-1.5 group-hover:italic transition-all">
                Romance Studio
              </h4>
              <p className="text-xs text-[#F8F7F2]/70 leading-relaxed">
                Curate boutique label typography, prose stories, and marketing copy.
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-[#F8F7F2] pt-3 border-t border-[#F8F7F2]/20">
              <span>COMPOSE</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Studio Workbench & Recent Formulations */}
      <section className="w-full mt-2">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#1A1A1A]/10">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#1A1A1A]/50 block">Archive Series</span>
            <h3 className="serif text-2xl font-bold text-[#1A1A1A]">
              Recent Atelier Formulations
            </h3>
          </div>
          <button 
            onClick={() => setCurrentTab('recipes')}
            className="text-xs uppercase tracking-widest font-semibold text-[#1A1A1A] hover:underline flex items-center gap-1.5 transition-colors font-mono"
          >
            View All ({recipes.length})
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {recipes.slice(0, 2).map((recipe, idx) => (
            <div
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="bg-white p-6 border border-[#1A1A1A]/15 hover:border-[#1A1A1A] transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 font-semibold block">
                      FORMULA NO. 0{idx + 1} — {recipe.subtitle}
                    </span>
                    <h4 className="serif text-2xl font-bold text-[#1A1A1A] mt-0.5 group-hover:italic transition-all">
                      {recipe.name}
                    </h4>
                  </div>
                  <span className="editorial-tag">
                    {recipe.fragranceLoad}% LOAD
                  </span>
                </div>
                <p className="text-xs text-[#1A1A1A]/70 line-clamp-2 leading-relaxed mb-6 font-serif italic">
                  "{recipe.story}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-[11px] font-mono text-[#1A1A1A]/70">
                <span className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  {recipe.waxType}
                </span>
                <span className="flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  {recipe.vesselCapacityOz} oz VESSEL
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  {recipe.cureTime.split(' ')[0]} {recipe.cureTime.split(' ')[1]} CURE
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
