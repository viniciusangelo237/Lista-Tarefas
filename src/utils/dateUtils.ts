/**
 * Utilitários de data e hora em Português do Brasil
 */

export function parseDateString(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function formatDueDate(dateStr?: string): {
  text: string;
  isOverdue: boolean;
  isToday: boolean;
  isTomorrow: boolean;
  badgeClass: string;
} {
  if (!dateStr) {
    return {
      text: 'Sem data',
      isOverdue: false,
      isToday: false,
      isTomorrow: false,
      badgeClass: 'text-zinc-400 bg-zinc-100/70 border-zinc-200/50',
    };
  }

  const targetDate = parseDateString(dateStr);
  if (!targetDate) {
    return {
      text: dateStr,
      isOverdue: false,
      isToday: false,
      isTomorrow: false,
      badgeClass: 'text-zinc-500 bg-zinc-100',
    };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const absDays = Math.abs(diffDays);
    const label = absDays === 1 ? 'Atrasada há 1 dia' : `Atrasada há ${absDays} dias`;
    return {
      text: label,
      isOverdue: true,
      isToday: false,
      isTomorrow: false,
      badgeClass: 'text-rose-700 bg-rose-50 border-rose-200/80 font-medium',
    };
  }

  if (diffDays === 0) {
    return {
      text: 'Hoje',
      isOverdue: false,
      isToday: true,
      isTomorrow: false,
      badgeClass: 'text-amber-700 bg-amber-50 border-amber-200/80 font-medium',
    };
  }

  if (diffDays === 1) {
    return {
      text: 'Amanhã',
      isOverdue: false,
      isToday: false,
      isTomorrow: true,
      badgeClass: 'text-indigo-700 bg-indigo-50 border-indigo-200/80 font-medium',
    };
  }

  // Formato PT-BR curto: ex "18 de ago" ou "18/08"
  const formatted = target.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  }).replace('.', '');

  return {
    text: formatted,
    isOverdue: false,
    isToday: false,
    isTomorrow: false,
    badgeClass: 'text-zinc-600 bg-zinc-100 border-zinc-200',
  };
}

export function formatFullDate(dateStr?: string): string {
  if (!dateStr) return '';
  const date = parseDateString(dateStr);
  if (!date) return dateStr;

  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
