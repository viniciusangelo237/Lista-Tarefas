import React from 'react';
import { Task, TaskStats } from '../../types/task';
import { DEFAULT_CATEGORIES, PRIORITY_CONFIG } from '../../data/categories';
import { CheckCircle2, Clock, AlertTriangle, Flame, TrendingUp, Award, BarChart2 } from 'lucide-react';

interface AnalyticsViewProps {
  tasks: Task[];
  stats: TaskStats;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks, stats }) => {
  // Distribuição por Categoria
  const categoryStats = DEFAULT_CATEGORIES.map(cat => {
    const catTasks = tasks.filter(t => t.category.toUpperCase() === cat.id.toUpperCase());
    const total = catTasks.length;
    const completed = catTasks.filter(t => t.completed).length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      ...cat,
      total,
      completed,
      pending: total - completed,
      rate,
    };
  });

  // Distribuição por Prioridade
  const priorityStats = (['ALTA', 'MEDIA', 'BAIXA'] as const).map(p => {
    const pTasks = tasks.filter(t => t.priority === p);
    const total = pTasks.length;
    const completed = pTasks.filter(t => t.completed).length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      priority: p,
      config: PRIORITY_CONFIG[p],
      total,
      completed,
      pending: total - completed,
      rate,
    };
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Título da Seção */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200/80 pb-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-indigo-600" />
            Análises e Produtividade
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Acompanhe o progresso das suas metas e o equilíbrio entre áreas da sua vida.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 self-start sm:self-auto">
          <Award className="w-4 h-4 text-indigo-600" />
          <span>Taxa Geral: {stats.completionRate}%</span>
        </div>
      </div>

      {/* Cards de Métricas Principais */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Concluídas */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-zinc-200/80 shadow-subtle">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Concluídas</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">{stats.completed}</div>
          <div className="text-xs text-zinc-600 mt-1">de {stats.total} tarefas totais</div>
        </div>

        {/* Pendentes */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-zinc-200/80 shadow-subtle">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Pendentes</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900">{stats.pending}</div>
          <div className="text-xs text-zinc-600 mt-1">em andamento</div>
        </div>

        {/* Alta Prioridade */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-zinc-200/80 shadow-subtle">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Alta Prioridade</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-rose-600">{stats.highPriorityPending}</div>
          <div className="text-xs text-zinc-600 mt-1">pendentes críticas</div>
        </div>

        {/* Atrasadas */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-zinc-200/80 shadow-subtle">
          <div className="flex items-center justify-between text-zinc-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">Atrasadas</span>
            <div className="p-2 rounded-xl bg-orange-50 text-orange-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-orange-600">{stats.overdue}</div>
          <div className="text-xs text-zinc-600 mt-1">precisam de atenção</div>
        </div>
      </div>

      {/* Progresso Geral Visual */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-200/90 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-zinc-900">Progresso Geral de Produtividade</h3>
          </div>
          <span className="text-sm font-bold text-indigo-600">{stats.completionRate}% Concluído</span>
        </div>

        {/* Barra de Progresso Suave */}
        <div className="w-full h-4 bg-zinc-100 rounded-full overflow-hidden p-0.5 border border-zinc-200/50">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-zinc-600 mt-2 font-medium">
          <span>0%</span>
          <span>{stats.completed} de {stats.total} itens finalizados</span>
          <span>100%</span>
        </div>
      </div>

      {/* Grid de Distribuição: Categorias & Prioridades */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Desempenho por Categoria */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/90 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            Distribuição por Categorias
          </h3>

          <div className="space-y-3.5">
            {categoryStats.map(cat => (
              <div key={cat.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-800 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${cat.dotColor}`} />
                    {cat.name}
                  </span>
                  <span className="text-zinc-600 font-medium">
                    {cat.completed}/{cat.total} ({cat.rate}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${cat.dotColor}`}
                    style={{ width: `${cat.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Distribuição por Prioridade */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/90 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            Tarefas por Nível de Prioridade
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {priorityStats.map(item => (
              <div
                key={item.priority}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-50 border border-zinc-200/70 text-center"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                  {item.config.label}
                </span>
                <span className="text-2xl font-extrabold text-zinc-900">{item.total}</span>
                <span className="text-[11px] text-zinc-600 mt-1">
                  {item.pending} pendentes
                </span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-900 leading-relaxed">
            <span className="font-bold">💡 Dica de Foco:</span> Foque primeiro nas tarefas de{' '}
            <span className="font-bold text-rose-700">Alta Prioridade</span> no início do seu dia para
            reduzir a sobrecarga cognitiva e manter o ritmo de produtividade constante.
          </div>
        </div>
      </div>
    </div>
  );
};
