import React from 'react';
import { NavTab } from '../types';
import { 
  LayoutDashboard, 
  Paintbrush, 
  FlaskConical, 
  Calculator, 
  Stethoscope, 
  Store, 
  BookOpen, 
  Plus, 
  Settings, 
  Menu, 
  Sparkles,
  Flame,
  User
} from 'lucide-react';

interface NavigationProps {
  currentTab: NavTab;
  setCurrentTab: (tab: NavTab) => void;
  onNewProject: () => void;
  onOpenSettings?: () => void;
}

export const Sidebar: React.FC<NavigationProps> = ({
  currentTab,
  setCurrentTab,
  onNewProject,
  onOpenSettings,
}) => {
  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Workbench', code: '01', icon: LayoutDashboard },
    { id: 'designer' as NavTab, label: 'Scent Designer', code: '02', icon: Paintbrush },
    { id: 'generator' as NavTab, label: 'AI Formulator', code: '03', icon: FlaskConical },
    { id: 'calculator' as NavTab, label: 'Batch Scale', code: '04', icon: Calculator },
    { id: 'troubleshooter' as NavTab, label: 'Lab Diagnostician', code: '05', icon: Stethoscope },
    { id: 'marketing' as NavTab, label: 'Editorial Romance', code: '06', icon: Store },
    { id: 'recipes' as NavTab, label: 'Archives & Logs', code: '07', icon: BookOpen },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 h-screen sticky top-0 bg-[#F0EEE6] border-r border-[#1A1A1A]/10 p-6 z-20 shrink-0 select-none">
      {/* Brand Header */}
      <div 
        className="mb-8 cursor-pointer pb-6 border-b border-[#1A1A1A]/10" 
        onClick={() => setCurrentTab('dashboard')}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="editorial-tag">
            <Flame className="w-3 h-3 text-[#F8F7F2]" />
            Vol. IV
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-[#1A1A1A]/60 font-semibold">
            EST. 2026
          </span>
        </div>
        <h1 className="serif text-[26px] font-bold text-[#1A1A1A] tracking-tight leading-none">
          LUMINA
        </h1>
        <p className="text-[11px] font-semibold text-[#1A1A1A]/70 tracking-[0.2em] uppercase mt-1">
          Artisan Olfactive Studio
        </p>
      </div>

      {/* Navigation Links */}
      <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1A1A1A]/40 mb-3 px-2">
        Studio Index
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex items-center justify-between px-3.5 py-2.5 text-left transition-all duration-150 border-l-2 ${
                isActive
                  ? 'border-[#1A1A1A] bg-[#F8F7F2] text-[#1A1A1A] font-semibold shadow-xs'
                  : 'border-transparent text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#F8F7F2]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/50'}`} />
                <span className="text-xs uppercase tracking-[0.12em] font-medium">
                  {item.label}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#1A1A1A]/40">
                {item.code}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Primary Action */}
      <div className="pt-4 border-t border-[#1A1A1A]/10 mb-4">
        <button
          onClick={onNewProject}
          className="w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Formulation</span>
        </button>
      </div>

      {/* Footer Profile & Settings */}
      <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs text-[#1A1A1A]/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#1A1A1A] text-[#F8F7F2] flex items-center justify-center font-mono font-bold text-xs">
            LA
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-[#1A1A1A] leading-tight tracking-tight">Atelier Master</span>
            <span className="text-[10px] font-mono text-[#1A1A1A]/50">CHEM-GRADE 464</span>
          </div>
        </div>
        <button
          onClick={onOpenSettings}
          className="p-1.5 text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#F8F7F2] transition-colors"
          title="Studio Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};

export const MobileHeader: React.FC<NavigationProps & { onToggleMenu: () => void }> = ({
  setCurrentTab,
  onToggleMenu,
}) => {
  return (
    <header className="md:hidden flex items-center justify-between px-5 py-3.5 bg-[#F0EEE6] sticky top-0 z-30 border-b border-[#1A1A1A]/10 shadow-xs">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentTab('dashboard')}>
        <div className="w-6 h-6 bg-[#1A1A1A] text-[#F8F7F2] flex items-center justify-center font-mono font-bold text-[10px]">
          LA
        </div>
        <div>
          <h1 className="serif text-lg font-bold text-[#1A1A1A] tracking-tight leading-none">
            LUMINA ARTISAN
          </h1>
          <span className="text-[9px] font-mono tracking-[0.2em] text-[#1A1A1A]/60 uppercase">
            VOL. IV
          </span>
        </div>
      </div>
      <button 
        onClick={onToggleMenu}
        className="p-2 text-[#1A1A1A] hover:bg-[#F8F7F2] transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>
    </header>
  );
};

export const TopHeader: React.FC<{
  title?: string;
  onNewProject: () => void;
  currentTab: NavTab;
  setCurrentTab: (tab: NavTab) => void;
}> = ({ title = 'AI Studio', onNewProject, currentTab, setCurrentTab }) => {
  return (
    <header className="hidden md:flex items-center justify-between px-10 py-5 w-full z-10 sticky top-0 bg-[#F8F7F2]/90 backdrop-blur-md border-b border-[#1A1A1A]/10">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <span className="editorial-tag">
            ISSUE NO. 42
          </span>
          <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#1A1A1A]/60">
            Autumn / Winter Studio
          </span>
        </div>

        {/* Editorial Breadcrumb / Top Nav Links */}
        <div className="flex items-center gap-6 text-xs uppercase tracking-[0.15em] font-semibold pl-6 border-l border-[#1A1A1A]/15">
          <button 
            onClick={() => setCurrentTab('dashboard')}
            className={`transition-colors py-1 ${currentTab === 'dashboard' ? 'text-[#1A1A1A] border-b border-[#1A1A1A]' : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setCurrentTab('generator')}
            className={`transition-colors py-1 ${currentTab === 'generator' ? 'text-[#1A1A1A] border-b border-[#1A1A1A]' : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'}`}
          >
            Formulator
          </button>
          <button 
            onClick={() => setCurrentTab('calculator')}
            className={`transition-colors py-1 ${currentTab === 'calculator' ? 'text-[#1A1A1A] border-b border-[#1A1A1A]' : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'}`}
          >
            Batching
          </button>
          <button 
            onClick={() => setCurrentTab('troubleshooter')}
            className={`transition-colors py-1 ${currentTab === 'troubleshooter' ? 'text-[#1A1A1A] border-b border-[#1A1A1A]' : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'}`}
          >
            Diagnostics
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-8 h-8 border border-[#1A1A1A]/20 rounded-full flex items-center justify-center font-mono text-[10px] text-[#1A1A1A]">
          EN
        </div>
        <button
          onClick={onNewProject}
          className="editorial-btn-primary flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Project</span>
        </button>
      </div>
    </header>
  );
};
