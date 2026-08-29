import React, { useState, useEffect } from 'react';
import { NavTab, CandleRecipe, TestLogEntry, TroubleshootDefect, MarketingPackage } from './types';
import { INITIAL_RECIPES, INITIAL_TEST_LOGS } from './data/candleData';
import { Sidebar, MobileHeader, TopHeader } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { TroubleshootView } from './components/TroubleshootView';
import { CalculatorView } from './components/CalculatorView';
import { DesignerView } from './components/DesignerView';
import { RecipeGeneratorView } from './components/RecipeGeneratorView';
import { MarketingStudioView } from './components/MarketingStudioView';
import { MyRecipesView } from './components/MyRecipesView';
import { LabelPrintModal } from './components/LabelPrintModal';
import { NewProjectModal } from './components/NewProjectModal';
import { Footer } from './components/Footer';
import { X, Sparkles } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [printRecipe, setPrintRecipe] = useState<CandleRecipe | null>(null);

  // Recipes & Test Logs with localStorage persistence
  const [recipes, setRecipes] = useState<CandleRecipe[]>(() => {
    try {
      const saved = localStorage.getItem('lumina_artisan_recipes');
      return saved ? JSON.parse(saved) : INITIAL_RECIPES;
    } catch {
      return INITIAL_RECIPES;
    }
  });

  const [testLogs, setTestLogs] = useState<TestLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem('lumina_artisan_logs');
      return saved ? JSON.parse(saved) : INITIAL_TEST_LOGS;
    } catch {
      return INITIAL_TEST_LOGS;
    }
  });

  const [selectedRecipeForCalc, setSelectedRecipeForCalc] = useState<CandleRecipe | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('lumina_artisan_recipes', JSON.stringify(recipes));
    } catch (e) {
      console.error(e);
    }
  }, [recipes]);

  useEffect(() => {
    try {
      localStorage.setItem('lumina_artisan_logs', JSON.stringify(testLogs));
    } catch (e) {
      console.error(e);
    }
  }, [testLogs]);

  // Server API: Generate Recipe
  const handleGenerateRecipe = async (params: {
    prompt: string;
    waxType?: string;
    vesselSize?: string;
    fragranceLoad?: number;
    targetMood?: string;
    referenceImage?: string;
  }): Promise<CandleRecipe | null> => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/gemini/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recipe');
      }

      const data = await response.json();
      const newRecipe: CandleRecipe = {
        id: `recipe-${Date.now()}`,
        name: data.name || 'Artisan Candle Blend',
        subtitle: data.subtitle || 'Bespoke Pour No. 04',
        story: data.story || 'A balanced handcrafted botanical formulation.',
        waxType: data.waxType || params.waxType || 'Golden Brands 464 Soy',
        fragranceLoad: data.fragranceLoad || params.fragranceLoad || 8.5,
        vesselCapacityOz: 8,
        candleCount: 1,
        topNotes: data.topNotes || ['Bergamot', 'Cardamom'],
        midNotes: data.midNotes || ['Lavender', 'Cedar'],
        baseNotes: data.baseNotes || ['Amber', 'Sandalwood'],
        scentRatio: data.scentRatio || '30% Top : 40% Heart : 30% Base',
        wickRecommendation: data.wickRecommendation || 'CD 12 or ECO 8',
        meltTemp: data.meltTemp || '185°F (85°C)',
        fragranceAddTemp: data.fragranceAddTemp || '185°F (85°C)',
        pourTemp: data.pourTemp || '135°F (57°C)',
        cureTime: data.cureTime || '14 Days at 70°F',
        safetyNotes: data.safetyNotes || 'Keep wick trimmed to 1/4 inch before each lighting.',
        marketingHeadline: data.marketingHeadline || 'Hand-poured tranquility.',
        createdAt: new Date().toISOString().split('T')[0],
      };

      setRecipes((prev) => [newRecipe, ...prev]);
      return newRecipe;
    } catch (err) {
      console.error(err);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  // Quick generate from dashboard prompt
  const handleDashboardGenerate = async (prompt: string, referenceImage?: string) => {
    const recipe = await handleGenerateRecipe({ prompt, referenceImage });
    if (recipe) {
      setSelectedRecipeForCalc(recipe);
      setCurrentTab('generator');
    }
  };

  // Server API: Custom Troubleshooter
  const handleCustomTroubleshoot = async (query: string): Promise<TroubleshootDefect | null> => {
    try {
      const response = await fetch('/api/gemini/troubleshoot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customIssue: query }),
      });

      if (!response.ok) throw new Error('Troubleshooter error');
      const data = await response.json();

      return {
        id: `custom-${Date.now()}`,
        title: data.title || 'Custom Defect Diagnosis',
        subtitle: 'Bespoke AI Analysis',
        icon: 'help_outline',
        summary: data.summary || 'Chemical analysis of anomaly.',
        causes: data.causes || ['Temperature imbalance during cooling'],
        recommendedFix: data.recommendedFix || 'Apply gentle heat gun to surface.',
        nextPourSuggestion: data.nextPourSuggestion || 'Adjust pour temperature by 5°F.',
        pourVariablesToAdjust: data.pourVariablesToAdjust,
      };
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  // Server API: Marketing Copy
  const handleGenerateMarketing = async (data: {
    candleName: string;
    scentNotes: string;
    mood: string;
  }): Promise<MarketingPackage | null> => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/gemini/marketing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Marketing generation error');
      return await response.json();
    } catch (err) {
      console.error(err);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveFormula = (newRecipe: CandleRecipe) => {
    setRecipes((prev) => [newRecipe, ...prev.filter((r) => r.id !== newRecipe.id)]);
  };

  const handleDeleteRecipe = (id: string) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddTestLog = (logData: Partial<TestLogEntry>) => {
    const newLog: TestLogEntry = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      candleName: logData.candleName || 'Studio Test Pour',
      waxType: logData.waxType || 'Golden Brands 464 Soy',
      wickSize: logData.wickSize || 'CD 12',
      fragranceName: logData.fragranceName || 'Fragrance Blend',
      fragrancePercent: logData.fragrancePercent || 8.5,
      vesselSize: logData.vesselSize || '8oz Jar',
      cureDays: logData.cureDays || 14,
      burnTestHour: logData.burnTestHour || 4,
      meltPoolDiameterInches: logData.meltPoolDiameterInches || 2.85,
      meltPoolDepthInches: logData.meltPoolDepthInches || 0.25,
      flameQuality: logData.flameQuality || 'Steady & Calm',
      hotThrowRating: logData.hotThrowRating || 5,
      coldThrowRating: logData.coldThrowRating || 5,
      defectsNoted: logData.defectsNoted || [],
      resolutionNotes: logData.resolutionNotes || 'Logged from troubleshooter.',
    };
    setTestLogs((prev) => [newLog, ...prev]);
  };

  const handleOpenCalculatorWithRecipe = (recipe: CandleRecipe) => {
    setSelectedRecipeForCalc(recipe);
    setCurrentTab('calculator');
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#1A1A1A] flex flex-col md:flex-row antialiased selection:bg-[#1A1A1A] selection:text-[#F8F7F2]">
      {/* Desktop Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onNewProject={() => setIsNewProjectModalOpen(true)}
      />

      {/* Mobile Top Header */}
      <MobileHeader
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onNewProject={() => setIsNewProjectModalOpen(true)}
        onToggleMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden flex">
          <div className="w-4/5 max-w-xs bg-[#F0EEE6] h-full p-6 flex flex-col justify-between border-r border-[#1A1A1A]/20 shadow-xl animate-fade-in">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#1A1A1A]/10">
                <div>
                  <h2 className="serif text-2xl font-bold text-[#1A1A1A]">
                    LUMINA ARTISAN
                  </h2>
                  <span className="text-[10px] font-mono text-[#1A1A1A]/60 uppercase tracking-widest">
                    ATELIER VOL. IV
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {[
                  { id: 'dashboard', label: '01 — Atelier Dashboard' },
                  { id: 'designer', label: '02 — Scent Designer' },
                  { id: 'generator', label: '03 — AI Formulator' },
                  { id: 'calculator', label: '04 — Batch Calculator' },
                  { id: 'troubleshooter', label: '05 — Diagnostics' },
                  { id: 'marketing', label: '06 — Editorial Studio' },
                  { id: 'recipes', label: '07 — Studio Archives' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id as NavTab);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 text-left text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      currentTab === item.id
                        ? 'bg-[#1A1A1A] text-[#F8F7F2]'
                        : 'text-[#1A1A1A] hover:bg-[#F8F7F2]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsNewProjectModalOpen(true);
              }}
              className="w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>NEW CREATION</span>
            </button>
          </div>

          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopHeader
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          onNewProject={() => setIsNewProjectModalOpen(true)}
        />

        <main className="flex-1 flex flex-col">
          {currentTab === 'dashboard' && (
            <DashboardView
              setCurrentTab={setCurrentTab}
              onGenerateFromPrompt={handleDashboardGenerate}
              isGenerating={isGenerating}
              recipes={recipes}
              onSelectRecipe={(recipe) => {
                setSelectedRecipeForCalc(recipe);
                setCurrentTab('calculator');
              }}
              onQuickFormulate={(preset) => {
                setCurrentTab('generator');
              }}
            />
          )}

          {currentTab === 'troubleshooter' && (
            <TroubleshootView
              onAddToTestLog={handleAddTestLog}
              onCustomTroubleshoot={handleCustomTroubleshoot}
            />
          )}

          {currentTab === 'calculator' && (
            <CalculatorView
              initialRecipe={selectedRecipeForCalc}
              onSaveFormula={handleSaveFormula}
              onOpenPrintModal={(recipe) => setPrintRecipe(recipe)}
            />
          )}

          {currentTab === 'designer' && (
            <DesignerView
              onSaveRecipe={handleSaveFormula}
              onOpenCalculatorWithRecipe={handleOpenCalculatorWithRecipe}
              onGenerateAI={async (prompt) => {
                await handleDashboardGenerate(prompt);
              }}
              isGenerating={isGenerating}
            />
          )}

          {currentTab === 'generator' && (
            <RecipeGeneratorView
              onGenerateRecipe={handleGenerateRecipe}
              isGenerating={isGenerating}
              onSaveRecipe={handleSaveFormula}
              onOpenCalculatorWithRecipe={handleOpenCalculatorWithRecipe}
              onOpenPrintModal={(recipe) => setPrintRecipe(recipe)}
            />
          )}

          {currentTab === 'marketing' && (
            <MarketingStudioView
              currentRecipe={selectedRecipeForCalc || recipes[0]}
              onGenerateMarketing={handleGenerateMarketing}
              isGenerating={isGenerating}
            />
          )}

          {currentTab === 'recipes' && (
            <MyRecipesView
              recipes={recipes}
              testLogs={testLogs}
              onSelectRecipe={(recipe) => {
                setSelectedRecipeForCalc(recipe);
                setCurrentTab('calculator');
              }}
              onDeleteRecipe={handleDeleteRecipe}
              onOpenPrintModal={(recipe) => setPrintRecipe(recipe)}
              onOpenCalculatorWithRecipe={handleOpenCalculatorWithRecipe}
              onAddTestLog={(log) => setTestLogs((prev) => [log, ...prev])}
            />
          )}
        </main>

        <Footer />
      </div>

      {/* Printable Label Modal */}
      {printRecipe && (
        <LabelPrintModal
          recipe={printRecipe}
          onClose={() => setPrintRecipe(null)}
        />
      )}

      {/* New Project Modal */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onSelectAction={(tab) => setCurrentTab(tab)}
        onQuickGenerate={(prompt) => handleDashboardGenerate(prompt)}
      />
    </div>
  );
}
