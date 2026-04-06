import { cn } from '@/lib/cn';
import type { CEFRLevel } from '@/types';

const levelStyles: Record<CEFRLevel, string> = {
  A1: 'bg-green-100 text-green-700 border-green-200',
  A2: 'bg-lime-100 text-lime-700 border-lime-200',
  B1: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  B2: 'bg-orange-100 text-orange-700 border-orange-200',
  C1: 'bg-red-100 text-red-700 border-red-200',
};

interface BadgeProps {
  level: CEFRLevel;
  className?: string;
}

export function LevelBadge({ level, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'level-badge border',
        levelStyles[level],
        className
      )}
    >
      {level}
    </span>
  );
}

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

const catStyles: Record<string, string> = {
  grammar: 'bg-brand-100 text-brand-700',
  vocabulary: 'bg-purple-100 text-purple-700',
  reading: 'bg-sky-100 text-sky-700',
  listening: 'bg-teal-100 text-teal-700',
  speaking: 'bg-pink-100 text-pink-700',
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span className={cn('level-badge', catStyles[category] ?? 'bg-slate-100 text-slate-600', className)}>
      {category}
    </span>
  );
}
