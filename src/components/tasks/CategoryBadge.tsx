import React from 'react';
import { DEFAULT_CATEGORIES } from '../../data/categories';

interface CategoryBadgeProps {
  category: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  size = 'sm',
  className = '',
}) => {
  const found = DEFAULT_CATEGORIES.find(
    c => c.id.toUpperCase() === category.toUpperCase() || c.name.toUpperCase() === category.toUpperCase()
  );

  const displayName = found ? found.name : category;
  const styleClasses = found
    ? found.bgClass
    : 'bg-zinc-100 text-zinc-700 border-zinc-200';
  const dotColor = found ? found.dotColor : 'bg-zinc-400';

  const sizeClasses = size === 'sm' ? 'text-[11px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-md border tracking-wider uppercase ${sizeClasses} ${styleClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      {displayName}
    </span>
  );
};
