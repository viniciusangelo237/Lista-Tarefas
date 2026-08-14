import React, { useState } from 'react';
import { Priority } from '../../types/task';
import { DEFAULT_CATEGORIES } from '../../data/categories';
import { Plus, Calendar, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

interface QuickAddTaskProps {
  onAddTask: (data: {
    title: string;
    description?: string;
    category: string;
    priority: Priority;
    dueDate?: string;
    completed: boolean;
  }) => Promise<any>;
  onOpenFullModal: () => void;
}

export const QuickAddTask: React.FC<QuickAddTaskProps> = ({
  onAddTask,
  onOpenFullModal,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('TRABALHO');
  const [priority, setPriority] = useState<Priority>('MEDIA');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setLoading(true);
      await onAddTask({
        title: title.trim(),
        category,
        priority,
        dueDate: dueDate || undefined,
        completed: false,
      });
      setTitle('');
      setDueDate('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-zinc-200/90 transition-all duration-200 focus-within:shadow-card focus-within:border-indigo-300">
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Campo de Entrada de Título */}
        <div className="relative flex items-center">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="O que você precisa fazer hoje? Pressione Enter para adicionar..."
            className="w-full text-sm sm:text-base font-medium text-zinc-900 placeholder:text-zinc-400 bg-transparent border-0 focus:outline-none focus:ring-0 pr-20"
          />
          <div className="absolute right-0 flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenFullModal}
              className="p-1.5 text-zinc-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
              title="Criar tarefa detalhada"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <Button
              type="submit"
              size="sm"
              loading={loading}
              disabled={!title.trim()}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Adicionar
            </Button>
          </div>
        </div>

        {/* Linha de Opções Rápidas (Categoria, Prioridade e Data) */}
        {(isFocused || title.trim().length > 0 || dueDate) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-zinc-100 animate-fadeIn">
            <div className="flex flex-wrap items-center gap-2">
              {/* Categoria */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-zinc-600 font-medium hidden sm:inline">Categoria:</span>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  aria-label="Selecionar Categoria da tarefa"
                  className="text-xs font-semibold rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  {DEFAULT_CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Prioridade */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-zinc-600 font-medium hidden sm:inline">Prioridade:</span>
                <select
                  value={priority}
                  onChange={e => setPriority(e.target.value as Priority)}
                  aria-label="Selecionar Prioridade da tarefa"
                  className="text-xs font-semibold rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="BAIXA">Baixa</option>
                  <option value="MEDIA">Média</option>
                  <option value="ALTA">Alta</option>
                </select>
              </div>

              {/* Data de Vencimento */}
              <div className="flex items-center gap-1.5">
                <div className="relative flex items-center">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400 absolute left-2 pointer-events-none" />
                  <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    aria-label="Data de vencimento da tarefa"
                    className="text-xs rounded-lg border border-zinc-200 bg-zinc-50 pl-7 pr-2.5 py-1 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-600">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span className="hidden md:inline">Dica: defina a data para organizar seu calendário</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
