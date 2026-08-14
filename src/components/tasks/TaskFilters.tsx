import React from 'react';
import { FilterStatus, Priority, SortOption, TaskStats } from '../../types/task';
import { DEFAULT_CATEGORIES } from '../../data/categories';
import { Search, ArrowUpDown, Filter, X } from 'lucide-react';

interface TaskFiltersProps {
  statusFilter: FilterStatus;
  onStatusChange: (status: FilterStatus) => void;
  categoryFilter: string;
  onCategoryChange: (category: string) => void;
  priorityFilter: Priority | 'all';
  onPriorityChange: (priority: Priority | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  stats: TaskStats;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  priorityFilter,
  onPriorityChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  stats,
}) => {
  const statusTabs: { id: FilterStatus; label: string; count: number }[] = [
    { id: 'all', label: 'Todas', count: stats.total },
    { id: 'pending', label: 'Pendentes', count: stats.pending },
    { id: 'completed', label: 'Concluídas', count: stats.completed },
  ];

  const hasActiveFilters =
    categoryFilter !== 'all' || priorityFilter !== 'all' || searchQuery.trim().length > 0;

  const clearFilters = () => {
    onCategoryChange('all');
    onPriorityChange('all');
    onSearchChange('');
  };

  return (
    <div className="space-y-3">
      {/* Linha Superior: Botões de Status (Todas, Pendentes, Concluídas) e Busca */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Pills */}
        <div className="inline-flex p-1 bg-zinc-200/60 rounded-xl border border-zinc-200/80">
          {statusTabs.map(tab => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onStatusChange(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all select-none ${
                  isActive
                    ? 'bg-white text-zinc-900 shadow-sm font-bold'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[11px] font-bold ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-800'
                      : 'bg-zinc-300/60 text-zinc-700'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Busca em Tempo Real */}
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Buscar por título ou tag..."
            className="w-full text-xs font-medium bg-white border border-zinc-200/90 rounded-xl pl-9 pr-8 py-2 text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Linha Inferior: Dropdowns de Categoria, Prioridade e Ordenação */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {/* Filtro por Categoria */}
          <div className="flex items-center gap-1.5 bg-white border border-zinc-200/80 rounded-xl px-2.5 py-1 text-xs text-zinc-700 shadow-subtle">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <select
              value={categoryFilter}
              onChange={e => onCategoryChange(e.target.value)}
              aria-label="Filtrar por Categoria"
              className="bg-transparent border-none text-xs font-medium text-zinc-700 focus:outline-none cursor-pointer pr-1"
            >
              <option value="all">Todas as Categorias</option>
              {DEFAULT_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por Prioridade */}
          <div className="flex items-center gap-1.5 bg-white border border-zinc-200/80 rounded-xl px-2.5 py-1 text-xs text-zinc-700 shadow-subtle">
            <select
              value={priorityFilter}
              onChange={e => onPriorityChange(e.target.value as Priority | 'all')}
              aria-label="Filtrar por Prioridade"
              className="bg-transparent border-none text-xs font-medium text-zinc-700 focus:outline-none cursor-pointer pr-1"
            >
              <option value="all">Todas as Prioridades</option>
              <option value="ALTA">Alta Prioridade</option>
              <option value="MEDIA">Média Prioridade</option>
              <option value="BAIXA">Baixa Prioridade</option>
            </select>
          </div>

          {/* Limpar filtros se houver algum ativo */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-medium px-2 py-1 rounded-lg hover:bg-rose-50 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Limpar filtros
            </button>
          )}
        </div>

        {/* Ordenação */}
        <div className="flex items-center gap-1.5 text-xs text-zinc-600">
          <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
          <span className="hidden sm:inline">Ordenar:</span>
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value as SortOption)}
            aria-label="Ordenar Tarefas"
            className="bg-white border border-zinc-200/80 rounded-xl px-2.5 py-1 text-xs font-medium text-zinc-700 focus:outline-none cursor-pointer shadow-subtle"
          >
            <option value="dueDate">Data de Vencimento</option>
            <option value="priority">Nível de Prioridade</option>
            <option value="title">Título (A-Z)</option>
            <option value="createdAt">Mais Recentes</option>
          </select>
        </div>
      </div>
    </div>
  );
};
