'use client';
import Link from 'next/link';
import { Clock, Star, CheckCircle2, Lock } from 'lucide-react';
import { cn } from '@/lib/cn';
import { LevelBadge, CategoryBadge } from '@/components/ui/Badge';
import type { Lesson } from '@/types';

interface LessonCardProps {
  lesson: Lesson;
  completed: boolean;
  unlocked: boolean;
}

export function LessonCard({ lesson, completed, unlocked }: LessonCardProps) {
  const content = (
    <div
      className={cn(
        'card p-5 flex items-start gap-4 transition-all duration-200',
        unlocked ? 'hover:-translate-y-0.5 hover:shadow-md cursor-pointer' : 'opacity-50 cursor-not-allowed'
      )}
    >
      {/* Status icon */}
      <div
        className={cn(
          'flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold',
          completed
            ? 'bg-green-100 text-green-600'
            : unlocked
            ? 'bg-brand-50 text-brand-600'
            : 'bg-slate-100 text-slate-400'
        )}
      >
        {completed ? (
          <CheckCircle2 className="w-6 h-6" />
        ) : unlocked ? (
          <Star className="w-5 h-5" />
        ) : (
          <Lock className="w-5 h-5" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-semibold text-slate-800 text-base">{lesson.title}</h3>
          <LevelBadge level={lesson.level} />
          <CategoryBadge category={lesson.category} />
        </div>
        <p className="text-sm text-slate-500 mb-3 leading-relaxed">{lesson.description}</p>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lesson.duration} min
          </span>
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-400" />
            {lesson.xp} XP
          </span>
          <span>{lesson.exercises.length} exercises</span>
        </div>
      </div>

      {/* Completed badge */}
      {completed && (
        <span className="flex-shrink-0 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-200">
          Done
        </span>
      )}
    </div>
  );

  if (!unlocked) return content;

  return (
    <Link href={`/lessons/${lesson.id}`} className="block">
      {content}
    </Link>
  );
}
