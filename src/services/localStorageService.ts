import { Task } from '../types/task';
import { ITaskService } from './taskService';
import { INITIAL_TASKS } from '../data/initialData';

const STORAGE_KEY = 'flowtask_tasks_v1';

export class LocalStorageTaskService implements ITaskService {
  private getStoredTasks(): Task[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        // Inicializa com dados padrão se estiver vazio
        this.saveStoredTasks(INITIAL_TASKS);
        return INITIAL_TASKS;
      }
      return JSON.parse(data);
    } catch (error) {
      console.error('Erro ao ler do LocalStorage:', error);
      return INITIAL_TASKS;
    }
  }

  private saveStoredTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Erro ao salvar no LocalStorage:', error);
    }
  }

  async getTasks(): Promise<Task[]> {
    return this.getStoredTasks();
  }

  async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const tasks = this.getStoredTasks();
    const newTask: Task = {
      ...taskData,
      id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.unshift(newTask);
    this.saveStoredTasks(tasks);
    return newTask;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const tasks = this.getStoredTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error(`Tarefa com ID ${id} não encontrada.`);
    }

    const updatedTask: Task = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    tasks[index] = updatedTask;
    this.saveStoredTasks(tasks);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    const tasks = this.getStoredTasks();
    const filtered = tasks.filter(t => t.id !== id);
    if (filtered.length === tasks.length) return false;
    this.saveStoredTasks(filtered);
    return true;
  }

  async toggleComplete(id: string): Promise<Task> {
    const tasks = this.getStoredTasks();
    const task = tasks.find(t => t.id === id);
    if (!task) {
      throw new Error(`Tarefa com ID ${id} não encontrada.`);
    }

    const completed = !task.completed;
    return this.updateTask(id, {
      completed,
      completedAt: completed ? new Date().toISOString() : undefined,
    });
  }

  async resetToDefault(): Promise<Task[]> {
    this.saveStoredTasks(INITIAL_TASKS);
    return INITIAL_TASKS;
  }
}

export const localStorageTaskService = new LocalStorageTaskService();
