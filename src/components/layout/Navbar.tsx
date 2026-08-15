import React, { useState } from 'react';
import { TabType, TaskStats } from '../../types/task';
import { CheckSquare, BarChart3, Calendar, LogOut, CheckCircle2, Cloud, Database, User } from 'lucide-react';
import { isSupabaseConfigured } from '../../services/supabaseClient';
import { useAuth } from '../../hooks/useAuth';
import { ConfirmDialog } from '../ui/ConfirmDialog';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  stats: TaskStats;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  stats,
  onLogout,
}) => {
  const { user, isGuest, signOut } = useAuth();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'tasks', label: 'Tarefas', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'analytics', label: 'Análises', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'calendar', label: 'Calendário', icon: <Calendar className="w-4 h-4" /> },
  ];

  const handleConfirmLogout = async () => {
    setShowLogoutDialog(false);
    if (onLogout) onLogout();
    await signOut();
  };

  const getUserInitials = () => {
    if (user?.fullName) {
      const parts = user.fullName.trim().split(' ');
      if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (user?.email) return user.email.slice(0, 2).toUpperCase();
    return 'VT';
  };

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

            {/* Ações / Status & Usuário */}
            <div className="flex items-center gap-2.5">
              {/* Badge de Sincronização */}
              <div
                className="hidden md:flex items-center gap-1.5 text-xs text-zinc-600 bg-zinc-50 border border-zinc-200/80 px-2.5 py-1 rounded-lg"
                title={user ? 'Conectado ao Supabase com Autenticação' : isSupabaseConfigured ? 'Conectado ao Supabase' : 'Armazenado no LocalStorage'}
              >
                {isSupabaseConfigured && !isGuest ? (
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

              {/* Informações do Usuário */}
              {user ? (
                <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
                  <div
                    className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-bold text-xs flex items-center justify-center shadow-sm"
                    title={user.email}
                  >
                    {getUserInitials()}
                  </div>
                  <div className="hidden lg:block text-left">
                    <div className="text-xs font-semibold text-zinc-800 leading-tight truncate max-w-[120px]">
                      {user.fullName || user.email?.split('@')[0]}
                    </div>
                    <div className="text-[10px] text-zinc-500 truncate max-w-[120px]">
                      {user.email}
                    </div>
                  </div>
                </div>
              ) : isGuest ? (
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200/80 px-2 py-1 rounded-lg">
                  <User className="w-3.5 h-3.5 text-amber-600" />
                  <span>Visitante</span>
                </div>
              ) : null}

              {/* Botão Sair */}
              <button
                onClick={() => setShowLogoutDialog(true)}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 hover:text-rose-600 px-2.5 py-1.5 rounded-lg hover:bg-rose-50/80 border border-transparent hover:border-rose-200/60 transition-colors cursor-pointer"
                title={user ? 'Encerrar sessão da sua conta' : 'Sair do modo visitante'}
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
        title={user ? "Deseja encerrar a sessão?" : "Deseja sair do modo visitante?"}
        message={
          user
            ? "Suas tarefas estão sincronizadas com segurança no Supabase. Você poderá acessá-las novamente ao fazer login."
            : "Você está no modo visitante. Para salvar suas tarefas na nuvem e acessá-las de qualquer lugar, recomendamos criar uma conta."
        }
        confirmLabel="Sair da Conta"
        cancelLabel="Cancelar"
        variant="danger"
        onConfirm={handleConfirmLogout}
        onCancel={() => setShowLogoutDialog(false)}
      />
    </>
  );
};
