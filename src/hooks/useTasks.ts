import { useState, useEffect, useMemo, useCallback } from 'react';
import { Task, FilterStatus, SortOption, TaskStats, Priority } from '../types/task';
import { taskService } from '../services';
import { useAuth } from './useAuth';
import { fireSuccessConfetti } from '../utils/confetti';
import { parseDateString } from '../utils/dateUtils';

export function useTasks() {
  const { user, isGuest } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('dueDate');
  const [toastMessage, setToastMessage] = useState<{ id: string; text: string; type?: 'success' | 'info' | 'error' } | null>(null);

  const showToast = useCallback((text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ id: Math.random().toString(), text, type });
  }, []);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error);
      showToast('Erro ao carregar tarefas.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks, user?.id, isGuest]);

  // Criação de tarefa
  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks(prev => [newTask, ...prev]);
      showToast('Tarefa criada com sucesso!', 'success');
      return newTask;
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
      showToast('Erro ao criar tarefa.', 'error');
      throw error;
    }
  };

  // Atualização de tarefa
  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const updated = await taskService.updateTask(id, updates);
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
      showToast('Tarefa atualizada!', 'info');
      return updated;
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
      showToast('Erro ao salvar alterações.', 'error');
      throw error;
    }
  };

  // Alternar conclusão
  const toggleComplete = async (id: string) => {
    try {
      const target = tasks.find(t => t.id === id);
      const willBeCompleted = target ? !target.completed : false;

      const updated = await taskService.toggleComplete(id);
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));

      if (willBeCompleted) {
        fireSuccessConfetti();
        showToast('Parabéns! Tarefa concluída 🎉', 'success');
      } else {
        showToast('Tarefa reaberta.', 'info');
      }
      return updated;
    } catch (error) {
      console.error('Erro ao alternar status da tarefa:', error);
      showToast('Erro ao atualizar status.', 'error');
      throw error;
    }
  };

  // Excluir tarefa
  const deleteTask = async (id: string) => {
    try {
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      showToast('Tarefa excluída.', 'info');
      return true;
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
      showToast('Erro ao excluir tarefa.', 'error');
      return false;
    }
  };

  // Duplicar tarefa
  const duplicateTask = async (task: Task) => {
    try {
      const newTask = await taskService.createTask({
        title: `${task.title} (Cópia)`,
        description: task.description,
        category: task.category,
        priority: task.priority,
        dueDate: task.dueDate,
        completed: false,
      });
      setTasks(prev => [newTask, ...prev]);
      showToast('Tarefa duplicada!', 'success');
    } catch (error) {
      console.error('Erro ao duplicar tarefa:', error);
      showToast('Erro ao duplicar tarefa.', 'error');
    }
  };

  // Restaurar dados padrão de demonstração
  const resetTasks = async () => {
    try {
      const reset = await taskService.resetToDefault();
      setTasks(reset);
      showToast('Dados de exemplo restaurados!', 'info');
    } catch (error) {
      console.error('Erro ao reiniciar tarefas:', error);
    }
  };

  // Estatísticas calculadas
  const stats = useMemo<TaskStats>(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const todayStr = new Date().toISOString().split('T')[0];
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    let overdue = 0;
    let dueToday = 0;
    let highPriorityPending = 0;

    tasks.forEach(t => {
      if (!t.completed) {
        if (t.priority === 'ALTA') highPriorityPending++;
        if (t.dueDate) {
          if (t.dueDate === todayStr) {
            dueToday++;
          } else {
            const d = parseDateString(t.dueDate);
            if (d && d < todayDate) {
              overdue++;
            }
          }
        }
      }
    });

    return {
      total,
      completed,
      pending,
      completionRate,
      overdue,
      dueToday,
      highPriorityPending,
    };
  }, [tasks]);

  // Lista filtrada e ordenada
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Busca textual
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          (t.description && t.description.toLowerCase().includes(query)) ||
          t.category.toLowerCase().includes(query)
      );
    }

    // Filtro de Status
    if (statusFilter === 'pending') {
      result = result.filter(t => !t.completed);
    } else if (statusFilter === 'completed') {
      result = result.filter(t => t.completed);
    }

    // Filtro de Categoria
    if (categoryFilter !== 'all') {
      result = result.filter(t => t.category.toUpperCase() === categoryFilter.toUpperCase());
    }

    // Filtro de Prioridade
    if (priorityFilter !== 'all') {
      result = result.filter(t => t.priority === priorityFilter);
    }

    // Ordenação
    result.sort((a, b) => {
      // Tarefas concluídas sempre vão para o final quando na ordenação padrão
      if (statusFilter === 'all' && a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }

      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }

      if (sortBy === 'priority') {
        const priorityWeight = { ALTA: 3, MEDIA: 2, BAIXA: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }

      if (sortBy === 'title') {
        return a.title.localeCompare(b.title, 'pt-BR');
      }

      if (sortBy === 'createdAt') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }

      return 0;
    });

    return result;
  }, [tasks, searchQuery, statusFilter, categoryFilter, priorityFilter, sortBy]);

  return {
    tasks,
    filteredTasks,
    loading,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    toastMessage,
    setToastMessage,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
    duplicateTask,
    resetTasks,
    refreshTasks: loadTasks,
  };
}
