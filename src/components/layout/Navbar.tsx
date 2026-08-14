import React, { useState } from 'react';
import { TabType, TaskStats } from '../../types/task';
import { CheckSquare, BarChart3, Calendar, LogOut, CheckCircle2, Cloud, Database } from 'lucide-react';
import { isSupabaseConfigured } from '../../services/supabaseClient';
import { ConfirmDialog } from '../ui/ConfirmDialog';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  stats: TaskStats;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  stats,
  onLogout,
}) => {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'tasks', label: 'Tarefas', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'analytics', label: 'Análises', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'calendar', label: 'Calendário', icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-200/80 shadow-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo e Nome */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('tasks')}>
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
                <CheckCircle2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-zinc-900 tracking-tight flex items-center gap-1.5">
                  FlowTask
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">
                    Pro
                  </span>
                </span>
                <span className="text-xs text-zinc-600 hidden sm:block">
                  Gestão Inteligente de Tarefas
                </span>
              </div>
            </div>

            {/* Abas de Navegação */}
            <nav className="flex items-center gap-1 p-1 bg-zinc-100/80 rounded-xl border border-zinc-200/60" aria-label="Navegação Principal">
              {tabs.map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 select-none ${
                      isActive
                        ? 'bg-white text-indigo-600 shadow-sm font-semibold'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.id === 'tasks' && stats.pending > 0 && (
                      <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-bold rounded-full bg-indigo-100 text-indigo-700">
                        {stats.pending}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Ações / Status & Sair */}
            <div className="flex items-center gap-3">
              {/* Badge de Sincronização */}
              <div
                className="hidden md:flex items-center gap-1.5 text-xs text-zinc-600 bg-zinc-50 border border-zinc-200/80 px-2.5 py-1 rounded-lg"
                title={isSupabaseConfigured ? 'Conectado ao Supabase' : 'Armazenado no LocalStorage'}
              >
                {isSupabaseConfigured ? (
                  <>
                    <Cloud className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Supabase</span>
                  </>
                ) : (
                  <>
                    <Database className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Local</span>
                  </>
                )}
              </div>

              {/* Botão Sair */}
              <button
                onClick={() => setShowLogoutDialog(true)}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 hover:text-rose-600 px-3 py-1.5 rounded-lg hover:bg-rose-50/80 border border-transparent hover:border-rose-200/60 transition-colors"
                title="Encerrar sessão ou reiniciar"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Diálogo de confirmação de Logout */}
      <ConfirmDialog
        isOpen={showLogoutDialog}
        title="Deseja realmente sair?"
        message="Suas tarefas permanecem salvas com segurança no armazenamento local deste navegador. Você pode retornar a qualquer momento."
        confirmLabel="Sair da Sessão"
        cancelLabel="Permanecer"
        variant="danger"
        onConfirm={() => {
          setShowLogoutDialog(false);
          onLogout();
        }}
        onCancel={() => setShowLogoutDialog(false)}
      />
    </>
  );
};
