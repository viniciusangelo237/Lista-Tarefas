import React from 'react';
import { Task } from '../../types/task';
import { TaskCard } from './TaskCard';
import { CheckCircle2, Inbox, Plus } from 'lucide-react';
import { Button } from '../ui/Button';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDuplicate: (task: Task) => void;
  onOpenNewModal: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  loading,
  onToggleComplete,
  onEdit,
  onDelete,
  onDuplicate,
  onOpenNewModal,
}) => {
  if (loading) {
    return (
      <div className="space-y-3 py-6">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="h-24 bg-white rounded-2xl border border-zinc-200/80 p-5 animate-pulse flex items-center justify-between"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-6 h-6 rounded-lg bg-zinc-200" />
              <div className="space-y-2 flex-1 max-w-md">
                <div className="h-4 bg-zinc-200 rounded w-3/4" />
                <div className="h-3 bg-zinc-100 rounded w-1/2" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-16 h-6 bg-zinc-200 rounded-md" />
              <div className="w-16 h-6 bg-zinc-200 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-zinc-200/90 p-8 sm:p-12 text-center shadow-sm my-4 animate-fadeIn">
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 mx-auto mb-4">
          <Inbox className="w-8 h-8 stroke-[1.8]" />
        </div>
        <h3 className="text-lg font-bold text-zinc-900 mb-1">Nenhuma tarefa encontrada</h3>
        <p className="text-sm text-zinc-500 max-w-sm mx-auto mb-6">
          Parece que você não possui tarefas nesta visualização ou todos os itens foram concluídos.
        </p>
        <Button
          onClick={onOpenNewModal}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Criar Nova Tarefa
        </Button>
      </div>
    );
  }

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-3">
      {/* Resumo de contagem */}
      <div className="flex items-center justify-between px-1 text-xs font-semibold text-zinc-600">
        <span>Exibindo {tasks.length} {tasks.length === 1 ? 'tarefa' : 'tarefas'}</span>
        {completedCount > 0 && (
          <span className="flex items-center gap-1 text-emerald-600">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedCount} {completedCount === 1 ? 'concluída' : 'concluídas'} ({pendingCount} pendentes)
          </span>
        )}
      </div>

      {/* Lista de Cards */}
      <div className="space-y-2.5">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
            onDuplicate={onDuplicate}
          />
        ))}
      </div>
    </div>
  );
};
