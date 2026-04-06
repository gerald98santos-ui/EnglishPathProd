'use client';
import { useState, useCallback, useEffect } from 'react';
import type { UserProgress, CEFRLevel } from '@/types';
import { DEFAULT_PROGRESS, getTotalXP } from '@/lib/progress';
import { LESSONS } from '@/data/lessons';
import { LEVEL_ORDER } from '@/data/levels';

const STORAGE_KEY = 'englishpath_progress';

function deriveLevel(completed: string[]): CEFRLevel {
  const levels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  let current: CEFRLevel = 'A1';
  for (const lvl of levels) {
    const lvlLessons = LESSONS.filter((l) => l.level === lvl);
    const done = lvlLessons.filter((l) => completed.includes(l.id)).length;
    if (lvlLessons.length > 0 && done / lvlLessons.length >= 0.5) {
      const next = levels[LEVEL_ORDER[lvl] + 1];
      if (next) current = next;
    }
  }
  return current;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProgress(JSON.parse(stored));
    } catch {}
  }, []);

  const save = useCallback((next: UserProgress) => {
    setProgress(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, earnedXP: number) => {
      setProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        const completed = [...prev.completedLessons, lessonId];
        const next: UserProgress = {
          completedLessons: completed,
          xp: prev.xp + earnedXP,
          streak: prev.streak,
          level: deriveLevel(completed),
          lastActivity: new Date().toISOString(),
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
        return next;
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    save(DEFAULT_PROGRESS);
  }, [save]);

  return { progress, completeLesson, resetProgress };
}
