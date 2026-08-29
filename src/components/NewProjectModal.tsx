import React, { useState } from 'react';
import { Sparkles, X, FlaskConical, Calculator, Stethoscope, Store } from 'lucide-react';
import { NavTab } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (tab: NavTab) => void;
  onQuickGenerate: (prompt: string) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onSelectAction,
  onQuickGenerate,
}) => {
  const [prompt, setPrompt] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onQuickGenerate(prompt.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full p-6 sm:p-8 border border-[#1A1A1A]/30 shadow-2xl relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="editorial-tag mb-3">
          NEW FORMULATION BRIEF
        </span>

        <h3 className="serif text-2xl font-bold text-[#1A1A1A] mb-1">
          Initiate Olfactive Creation
        </h3>
        <p className="text-xs text-[#1A1A1A]/70 mb-6 font-serif italic">
          Input your raw concept for AI chemical formulating or navigate to a specialized workstation.
        </p>

        {/* Prompt Input */}
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'Eucalyptus, spearmint, and Siberian pine in 8oz soy wax jar for spa aromatherapy'..."
              className="w-full bg-[#F0EEE6] border border-[#1A1A1A]/20 p-3.5 text-xs text-[#1A1A1A] outline-none focus:border-[#1A1A1A] resize-none min-h-[90px] font-serif"
            />
            <button
              type="submit"
              disabled={!prompt.trim()}
              className="mt-3 w-full editorial-btn-primary flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>FORMULATE WITH AI</span>
            </button>
          </div>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#1A1A1A]/10"></div>
          <span className="flex-shrink mx-4 text-[10px] font-mono text-[#1A1A1A]/50 uppercase tracking-widest">
            OR SELECT WORKBENCH
          </span>
          <div className="flex-grow border-t border-[#1A1A1A]/10"></div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
          <button
            onClick={() => {
              onSelectAction('designer');
              onClose();
            }}
            className="p-3.5 border border-[#1A1A1A]/15 bg-[#F0EEE6] hover:bg-white hover:border-[#1A1A1A] text-left transition-all flex items-center gap-3 cursor-pointer group"
          >
            <FlaskConical className="w-4 h-4 text-[#1A1A1A] group-hover:rotate-12 transition-transform" />
            <div>
              <span className="serif font-bold text-[#1A1A1A] block">Scent Designer</span>
              <span className="text-[10px] font-mono text-[#1A1A1A]/60">02 — Accords</span>
            </div>
          </button>

          <button
            onClick={() => {
              onSelectAction('calculator');
              onClose();
            }}
            className="p-3.5 border border-[#1A1A1A]/15 bg-[#F0EEE6] hover:bg-white hover:border-[#1A1A1A] text-left transition-all flex items-center gap-3 cursor-pointer group"
          >
            <Calculator className="w-4 h-4 text-[#1A1A1A] group-hover:rotate-12 transition-transform" />
            <div>
              <span className="serif font-bold text-[#1A1A1A] block">Batch Calculator</span>
              <span className="text-[10px] font-mono text-[#1A1A1A]/60">04 — Scale</span>
            </div>
          </button>

          <button
            onClick={() => {
              onSelectAction('troubleshooter');
              onClose();
            }}
            className="p-3.5 border border-[#1A1A1A]/15 bg-[#F0EEE6] hover:bg-white hover:border-[#1A1A1A] text-left transition-all flex items-center gap-3 cursor-pointer group"
          >
            <Stethoscope className="w-4 h-4 text-[#1A1A1A] group-hover:rotate-12 transition-transform" />
            <div>
              <span className="serif font-bold text-[#1A1A1A] block">Diagnostics</span>
              <span className="text-[10px] font-mono text-[#1A1A1A]/60">05 — Repair</span>
            </div>
          </button>

          <button
            onClick={() => {
              onSelectAction('marketing');
              onClose();
            }}
            className="p-3.5 border border-[#1A1A1A]/15 bg-[#1A1A1A] text-[#F8F7F2] hover:bg-[#333] text-left transition-all flex items-center gap-3 cursor-pointer group"
          >
            <Store className="w-4 h-4 text-[#F8F7F2] group-hover:rotate-12 transition-transform" />
            <div>
              <span className="serif font-bold text-[#F8F7F2] block">Romance Prose</span>
              <span className="text-[10px] font-mono text-[#F8F7F2]/60">06 — Copy</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
