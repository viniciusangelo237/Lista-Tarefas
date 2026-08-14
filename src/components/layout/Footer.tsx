import React from 'react';
import { RotateCcw, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onResetData: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onResetData }) => {
  return (
    <footer className="mt-12 border-t border-zinc-200/80 bg-white/60 py-6 text-center text-xs text-zinc-600">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>FlowTask Pro — Dados persistidos com segurança no LocalStorage & Supabase Ready</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onResetData}
            className="flex items-center gap-1 text-zinc-600 hover:text-indigo-600 transition-colors"
            title="Restaurar tarefas padrão de demonstração"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar dados demo</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
