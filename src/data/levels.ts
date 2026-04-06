import type { LevelInfo } from '@/types';

export const LEVELS: LevelInfo[] = [
  {
    level: 'A1',
    label: 'Beginner',
    description: 'Learn basic greetings, numbers, colors, and simple everyday phrases.',
    color: 'level-a1',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
    lessons: 8,
  },
  {
    level: 'A2',
    label: 'Elementary',
    description: 'Talk about family, routines, shopping, and simple past events.',
    color: 'level-a2',
    bgColor: 'bg-lime-50',
    borderColor: 'border-lime-200',
    textColor: 'text-lime-700',
    lessons: 10,
  },
  {
    level: 'B1',
    label: 'Intermediate',
    description: 'Express opinions, describe experiences, and handle most travel situations.',
    color: 'level-b1',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    textColor: 'text-yellow-700',
    lessons: 12,
  },
  {
    level: 'B2',
    label: 'Upper-Intermediate',
    description: 'Discuss abstract topics, understand native speakers, and write detailed texts.',
    color: 'level-b2',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-700',
    lessons: 12,
  },
  {
    level: 'C1',
    label: 'Advanced',
    description: 'Use English fluently and spontaneously for academic and professional purposes.',
    color: 'level-c1',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-700',
    lessons: 10,
  },
];

export const LEVEL_ORDER: Record<string, number> = {
  A1: 0, A2: 1, B1: 2, B2: 3, C1: 4,
};
