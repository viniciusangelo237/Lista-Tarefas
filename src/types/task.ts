export type Priority = 'ALTA' | 'MEDIA' | 'BAIXA';

export type StandardCategory = 'TRABALHO' | 'PESSOAL' | 'ESTUDO' | 'SAUDE' | 'FINANCAS';

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  dueDate?: string; // Formato YYYY-MM-DD
  completed: boolean;
  completedAt?: string;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

export type TabType = 'tasks' | 'analytics' | 'calendar';

export type FilterStatus = 'all' | 'pending' | 'completed';

export type SortOption = 'dueDate' | 'priority' | 'title' | 'createdAt';

export interface CategoryOption {
  id: string;
  name: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  dotColor: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;
  overdue: number;
  dueToday: number;
  highPriorityPending: number;
}
