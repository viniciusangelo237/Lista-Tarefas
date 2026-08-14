import React from 'react';
import { Priority } from '../../types/task';
import { PRIORITY_CONFIG } from '../../data/categories';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  size = 'sm',
  showIcon = true,
  className = '',
}) => {
  const config = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.MEDIA;

  const sizeClasses = size === 'sm' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  const icons = {
    ALTA: <ArrowUp className="w-3 h-3 text-rose-600 shrink-0" strokeWidth={2.5} />,
    MEDIA: <ArrowRight className="w-3 h-3 text-amber-600 shrink-0" strokeWidth={2.5} />,
    BAIXA: <ArrowDown className="w-3 h-3 text-emerald-600 shrink-0" strokeWidth={2.5} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold rounded-md border tracking-wider uppercase ${sizeClasses} ${config.badgeClass} ${className}`}
    >
      {showIcon && icons[priority]}
      {config.label}
    </span>
  );
};
