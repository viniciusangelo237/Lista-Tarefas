import { Task } from '../types/task';

export interface ITaskService {
  getTasks(): Promise<Task[]>;
  createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
  updateTask(id: string, updates: Partial<Task>): Promise<Task>;
  deleteTask(id: string): Promise<boolean>;
  toggleComplete(id: string): Promise<Task>;
  resetToDefault(): Promise<Task[]>;
}
