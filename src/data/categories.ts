import { CategoryOption } from '../types/task';

export const DEFAULT_CATEGORIES: CategoryOption[] = [
  {
    id: 'TRABALHO',
    name: 'Trabalho',
    color: '#3B82F6',
    bgClass: 'bg-blue-50 text-blue-700 border-blue-200/60',
    textClass: 'text-blue-700',
    borderClass: 'border-blue-200',
    dotColor: 'bg-blue-500'
  },
  {
    id: 'PESSOAL',
    name: 'Pessoal',
    color: '#10B981',
    bgClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    dotColor: 'bg-emerald-500'
  },
  {
    id: 'ESTUDO',
    name: 'Estudo',
    color: '#F59E0B',
    bgClass: 'bg-amber-50 text-amber-700 border-amber-200/60',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    dotColor: 'bg-amber-500'
  },
  {
    id: 'SAUDE',
    name: 'Saúde',
    color: '#EC4899',
    bgClass: 'bg-pink-50 text-pink-700 border-pink-200/60',
    textClass: 'text-pink-700',
    borderClass: 'border-pink-200',
    dotColor: 'bg-pink-500'
  },
  {
    id: 'FINANCAS',
    name: 'Finanças',
    color: '#8B5CF6',
    bgClass: 'bg-purple-50 text-purple-700 border-purple-200/60',
    textClass: 'text-purple-700',
    borderClass: 'border-purple-200',
    dotColor: 'bg-purple-500'
  }
];

export const PRIORITY_CONFIG = {
  ALTA: {
    label: 'Alta',
    color: '#EF4444',
    bgClass: 'bg-rose-50 text-rose-700 border-rose-200',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    dotColor: 'bg-rose-500',
    iconColor: 'text-rose-500'
  },
  MEDIA: {
    label: 'Média',
    color: '#F59E0B',
    bgClass: 'bg-amber-50 text-amber-700 border-amber-200',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    dotColor: 'bg-amber-500',
    iconColor: 'text-amber-500'
  },
  BAIXA: {
    label: 'Baixa',
    color: '#10B981',
    bgClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    dotColor: 'bg-emerald-500',
    iconColor: 'text-emerald-500'
  }
};
