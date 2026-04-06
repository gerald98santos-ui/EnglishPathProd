'use client';
import Link from 'next/link';
import { Lock, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LevelBadge } from '@/components/ui/Badge';
import type { LevelInfo, CEFRLevel } from '@/types';

interface LevelCardProps {
  info: LevelInfo;
  progress: number; // 0–100
  unlocked: boolean;
  completed: boolean;
}

const accentColors: Record<CEFRLevel, string> = {
  A1: 'border-l-green-400',
  A2: 'border-l-lime-400',
  B1: 'border-l-yellow-400',
  B2: 'border-l-orange-400',
  C1: 'border-l-red-400',
};

const progressColors: Record<CEFRLevel, 'green' | 'yellow' | 'red' | 'brand'> = {
  A1: 'green',
  A2: 'green',
  B1: 'yellow',
  B2: 'brand',
  C1: 'red',
};

export function LevelCard({ info, progress, unlocked, completed }: LevelCardProps) {
  const content = (
    <div
      className={cn(
        'card p-6 border-l-4 transition-all duration-200',
        accentColors[info.level as CEFRLevel],
        unlocked ? 'hover:-translate-y-1 hover:shadow-lg' : 'opacity-60 cursor-not-allowed'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <LevelBadge level={info.level as CEFRLevel} className="text-base px-3 py-1" />
          <div>
            <h3 className="font-bold text-slate-800 text-lg leading-tight">{info.label}</h3>
            <p className="text-xs text-slate-400">{info.lessons} lessons</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!unlocked && <Lock className="w-5 h-5 text-slate-400" />}
          {completed && <CheckCircle2 className="w-5 h-5 text-green-500" />}
          {unlocked && !completed && <ChevronRight className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-500 mb-4 leading-relaxed">{info.description}</p>

      {/* Progress */}
      <ProgressBar value={progress} color={progressColors[info.level as CEFRLevel]} showLabel size="md" />
    </div>
  );

  if (!unlocked) return content;

  return (
    <Link href={`/levels/${info.level.toLowerCase()}`} className="block">
      {content}
    </Link>
  );
}
