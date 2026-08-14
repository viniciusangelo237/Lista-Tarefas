import React, { useState } from 'react';
import { Task } from '../../types/task';
import { CategoryBadge } from './CategoryBadge';
import { PriorityBadge } from './PriorityBadge';
import { formatDueDate } from '../../utils/dateUtils';
import { Calendar, Trash2, Edit3, Check, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import { ConfirmDialog } from '../ui/ConfirmDialog';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDuplicate: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  onDuplicate,
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const dueInfo = formatDueDate(task.dueDate);

  return (
    <>
      <div
        className={`group relative flex flex-col p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-200 shadow-sm hover:shadow-card-hover ${
          task.completed
            ? 'border-zinc-200/60 bg-zinc-50/50 opacity-65'
            : 'border-zinc-200/90 hover:border-indigo-300'
        }`}
      >
        <div className="flex items-start gap-3.5 sm:gap-4">
          {/* Checkbox customizado */}
          <button
            type="button"
            onClick={() => onToggleComplete(task.id)}
            className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 ${
              task.completed
                ? 'bg-emerald-500 border-emerald-500 text-white animate-checkPop shadow-sm'
                : 'bg-white border-zinc-300 hover:border-indigo-500 hover:bg-indigo-50/30'
            }`}
            aria-label={task.completed ? 'Marcar como pendente' : 'Marcar como concluída'}
          >
            {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
          </button>

          {/* Conteúdo Central */}
          <div className="flex-1 min-w-0">
            {/* Linha superior: Tags de Categoria e Prioridade */}
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <CategoryBadge category={task.category} />
              <PriorityBadge priority={task.priority} />

              {/* Data de Vencimento com ícone de calendário */}
              {task.dueDate && (
                <div
                  className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md border ${dueInfo.badgeClass}`}
                  title={`Vencimento: ${task.dueDate}`}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{dueInfo.text}</span>
                </div>
              )}
            </div>

            {/* Título da Tarefa em Destaque */}
            <h3
              onClick={() => onToggleComplete(task.id)}
              className={`text-base font-semibold text-zinc-900 cursor-pointer select-none transition-colors leading-snug ${
                task.completed ? 'line-through text-zinc-400 font-medium' : 'hover:text-indigo-600'
              }`}
            >
              {task.title}
            </h3>

            {/* Descrição opcional */}
            {task.description && (
              <div className="mt-1.5">
                <p
                  className={`text-sm text-zinc-500 leading-relaxed ${
                    !expanded ? 'line-clamp-2' : ''
                  } ${task.completed ? 'line-through text-zinc-400' : ''}`}
                >
                  {task.description}
                </p>
                {task.description.length > 90 && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-xs text-indigo-600 font-medium hover:underline mt-0.5 inline-flex items-center gap-0.5"
                  >
                    {expanded ? (
                      <>
                        Ver menos <ChevronUp className="w-3 h-3" />
                      </>
                    ) : (
                      <>
                        Ver mais <ChevronDown className="w-3 h-3" />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Ações Rápidas à Direita */}
          <div className="flex items-center gap-1 shrink-0 opacity-85 sm:opacity-0 group-hover:opacity-100 transition-opacity">
            {/* Duplicar */}
            <button
              type="button"
              onClick={() => onDuplicate(task)}
              className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Duplicar tarefa"
              aria-label="Duplicar tarefa"
            >
              <Copy className="w-4 h-4" />
            </button>

            {/* Editar */}
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Editar tarefa"
              aria-label="Editar tarefa"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            {/* Excluir (Lixeira) */}
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              title="Excluir tarefa"
              aria-label="Excluir tarefa"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Confirmação de exclusão */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Excluir Tarefa"
        message={`Tem certeza que deseja excluir "${task.title}"? Esta ação não pode ser desfeita.`}
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
        variant="danger"
        onConfirm={() => {
          setShowDeleteConfirm(false);
          onDelete(task.id);
        }}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </>
  );
};
