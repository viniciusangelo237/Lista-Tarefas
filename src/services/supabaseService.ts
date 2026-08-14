import { Task } from '../types/task';
import { ITaskService } from './taskService';
import { supabase, isSupabaseConfigured } from './supabaseClient';
import { localStorageTaskService } from './localStorageService';

export class SupabaseTaskService implements ITaskService {
  async getTasks(): Promise<Task[]> {
    if (!isSupabaseConfigured || !supabase) {
      return localStorageTaskService.getTasks();
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erro ao buscar tarefas no Supabase:', error);
      return localStorageTaskService.getTasks();
    }

    return (data || []).map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      category: row.category,
      priority: row.priority,
      dueDate: row.due_date,
      completed: row.completed,
      completedAt: row.completed_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    if (!isSupabaseConfigured || !supabase) {
      return localStorageTaskService.createTask(taskData);
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert({
        title: taskData.title,
        description: taskData.description,
        category: taskData.category,
        priority: taskData.priority,
        due_date: taskData.dueDate,
        completed: taskData.completed,
      })
      .select()
      .single();

    if (error) {
      console.error('Erro ao criar tarefa no Supabase:', error);
      return localStorageTaskService.createTask(taskData);
    }

    return {
      id: data.id,
      title: data.title,
      description: data.description,
      category: data.category,
      priority: data.priority,
      dueDate: data.due_date,
      completed: data.completed,
      completedAt: data.completed_at,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    if (!isSupabaseConfigured || !supabase) {
      return localStorageTaskService.updateTask(id, updates);
    }

    const payload: Record<string, any> = {
      updated_at: new Date().toISOString(),
    };
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.description !== undefined) payload.description = updates.description;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.priority !== undefined) payload.priority = updates.priority;
    if (updates.dueDate !== undefined) payload.due_date = updates.dueDate;
    if (updates.completed !== undefined) payload.completed = updates.completed;
    if (updates.completedAt !== undefined) payload.completed_at = updates.completedAt;

    const { data, error } = await supabase
      .from('tasks')
      .update(payload)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Erro ao atualizar tarefa no Supabase:', error);
      return localStorageTaskService.updateTask(id, updates);
    }

    return {
      id: data.id,
      title: data.title,
      description: data.description,
      category: data.category,
      priority: data.priority,
      dueDate: data.due_date,
      completed: data.completed,
      completedAt: data.completed_at,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  async deleteTask(id: string): Promise<boolean> {
    if (!isSupabaseConfigured || !supabase) {
      return localStorageTaskService.deleteTask(id);
    }

    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      console.error('Erro ao excluir tarefa no Supabase:', error);
      return false;
    }
    return true;
  }

  async toggleComplete(id: string): Promise<Task> {
    if (!isSupabaseConfigured || !supabase) {
      return localStorageTaskService.toggleComplete(id);
    }

    const { data: currentTask, error: fetchErr } = await supabase
      .from('tasks')
      .select('completed')
      .eq('id', id)
      .single();

    if (fetchErr || !currentTask) {
      return localStorageTaskService.toggleComplete(id);
    }

    const nextCompleted = !currentTask.completed;
    return this.updateTask(id, {
      completed: nextCompleted,
      completedAt: nextCompleted ? new Date().toISOString() : undefined,
    });
  }

  async resetToDefault(): Promise<Task[]> {
    return localStorageTaskService.resetToDefault();
  }
}

export const supabaseTaskService = new SupabaseTaskService();
