export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface Lesson {
  id: string;
  title: string;
  level: CEFRLevel;
  category: LessonCategory;
  description: string;
  duration: number; // minutes
  xp: number;
  exercises: Exercise[];
}

export type LessonCategory = 'grammar' | 'vocabulary' | 'reading' | 'listening' | 'speaking';

export type ExerciseType = 'multiple-choice' | 'fill-blank' | 'match' | 'reorder';

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  hint?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface UserProgress {
  completedLessons: string[];
  xp: number;
  streak: number;
  level: CEFRLevel;
  lastActivity: string;
}

export interface LevelInfo {
  level: CEFRLevel;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  lessons: number;
}
