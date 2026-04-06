import type { CEFRLevel, UserProgress } from '@/types';
import { LEVEL_ORDER } from '@/data/levels';
import { LESSONS } from '@/data/lessons';

export const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  xp: 0,
  streak: 1,
  level: 'A1',
  lastActivity: new Date().toISOString(),
};

export function getLevelProgress(level: CEFRLevel, completed: string[]): number {
  const total = LESSONS.filter((l) => l.level === level).length;
  if (total === 0) return 0;
  const done = LESSONS.filter((l) => l.level === level && completed.includes(l.id)).length;
  return Math.round((done / total) * 100);
}

export function getTotalXP(completed: string[]): number {
  return LESSONS.filter((l) => completed.includes(l.id)).reduce((sum, l) => sum + l.xp, 0);
}

export function isLevelUnlocked(level: CEFRLevel, completed: string[]): boolean {
  if (level === 'A1') return true;
  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const idx = LEVEL_ORDER[level];
  const prev = levels[idx - 1];
  const prevLessons = LESSONS.filter((l) => l.level === prev);
  // unlock next level after completing at least 50% of previous
  const prevDone = prevLessons.filter((l) => completed.includes(l.id)).length;
  return prevLessons.length === 0 || prevDone / prevLessons.length >= 0.5;
}

export function xpToNextLevel(xp: number): { current: number; target: number; label: string } {
  const thresholds = [
    { target: 300, label: 'A2' },
    { target: 700, label: 'B1' },
    { target: 1300, label: 'B2' },
    { target: 2100, label: 'C1' },
    { target: 3000, label: 'Master' },
  ];
  for (const t of thresholds) {
    if (xp < t.target) return { current: xp, target: t.target, label: t.label };
  }
  return { current: xp, target: 3000, label: 'Master' };
}
