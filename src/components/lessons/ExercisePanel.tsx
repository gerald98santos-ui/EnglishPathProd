'use client';
import { useState } from 'react';
import { CheckCircle2, XCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import type { Exercise } from '@/types';

interface ExercisePanelProps {
  exercises: Exercise[];
  onComplete: (score: number) => void;
}

export function ExercisePanel({ exercises, onComplete }: ExercisePanelProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [fillValue, setFillValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const exercise = exercises[current];
  const isLast = current === exercises.length - 1;
  const progress = Math.round(((current) / exercises.length) * 100);

  const userAnswer =
    exercise.type === 'fill-blank' ? fillValue.trim().toLowerCase() : selected ?? '';

  const handleSubmit = () => {
    const correctAnswer =
      typeof exercise.correctAnswer === 'string'
        ? exercise.correctAnswer.toLowerCase()
        : exercise.correctAnswer;

    const isCorrect =
      typeof correctAnswer === 'string'
        ? userAnswer === correctAnswer
        : (correctAnswer as string[]).map((a) => a.toLowerCase()).includes(userAnswer);

    setCorrect(isCorrect);
    setSubmitted(true);
    if (isCorrect) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (isLast) {
      onComplete(score + (correct ? 1 : 0));
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setFillValue('');
      setSubmitted(false);
      setCorrect(false);
      setShowHint(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div>
        <div className="flex justify-between text-sm text-slate-500 mb-2">
          <span>Question {current + 1} of {exercises.length}</span>
          <span className="font-semibold text-brand-600">{score} correct</span>
        </div>
        <ProgressBar value={progress} size="sm" />
      </div>

      {/* Question card */}
      <div className="card p-6 space-y-5">
        <p className="text-lg font-semibold text-slate-800 leading-relaxed">
          {exercise.question}
        </p>

        {/* Hint */}
        {exercise.hint && !submitted && (
          <div>
            {!showHint ? (
              <button
                onClick={() => setShowHint(true)}
                className="flex items-center gap-1.5 text-xs text-amber-600 hover:text-amber-700 font-medium"
              >
                <Lightbulb className="w-3.5 h-3.5" /> Show hint
              </button>
            ) : (
              <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                <Lightbulb className="w-4 h-4 flex-shrink-0" />
                {exercise.hint}
              </div>
            )}
          </div>
        )}

        {/* Multiple choice */}
        {exercise.type === 'multiple-choice' && exercise.options && (
          <div className="grid gap-2.5">
            {exercise.options.map((opt) => {
              const isCorrectOpt =
                typeof exercise.correctAnswer === 'string'
                  ? opt === exercise.correctAnswer
                  : (exercise.correctAnswer as string[]).includes(opt);

              return (
                <button
                  key={opt}
                  disabled={submitted}
                  onClick={() => !submitted && setSelected(opt)}
                  className={cn(
                    'w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-150',
                    submitted
                      ? isCorrectOpt
                        ? 'border-green-400 bg-green-50 text-green-800'
                        : opt === selected && !isCorrectOpt
                        ? 'border-red-400 bg-red-50 text-red-800'
                        : 'border-slate-100 bg-slate-50 text-slate-400'
                      : selected === opt
                      ? 'border-brand-400 bg-brand-50 text-brand-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill in the blank */}
        {exercise.type === 'fill-blank' && (
          <input
            type="text"
            disabled={submitted}
            value={fillValue}
            onChange={(e) => setFillValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !submitted && fillValue.trim() && handleSubmit()}
            placeholder="Type your answer…"
            className={cn(
              'w-full px-4 py-3 rounded-xl border-2 text-sm font-medium transition-colors outline-none',
              submitted
                ? correct
                  ? 'border-green-400 bg-green-50 text-green-800'
                  : 'border-red-400 bg-red-50 text-red-800'
                : 'border-slate-200 focus:border-brand-400 bg-white text-slate-800'
            )}
          />
        )}

        {/* Feedback */}
        {submitted && (
          <div
            className={cn(
              'flex items-start gap-3 rounded-xl px-4 py-3 text-sm',
              correct
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            )}
          >
            {correct ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-500" />
            )}
            <div>
              <p className="font-semibold mb-0.5">{correct ? 'Correct!' : 'Not quite.'}</p>
              {exercise.explanation && (
                <p className="text-xs leading-relaxed opacity-80">{exercise.explanation}</p>
              )}
              {!correct && (
                <p className="text-xs mt-1 font-medium">
                  Correct answer:{' '}
                  <span className="underline">
                    {Array.isArray(exercise.correctAnswer)
                      ? exercise.correctAnswer.join(' / ')
                      : exercise.correctAnswer}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-400">
          {submitted && !isLast && 'Keep going!'}
          {submitted && isLast && '🎉 Last question!'}
        </div>
        {!submitted ? (
          <Button
            onClick={handleSubmit}
            disabled={exercise.type === 'multiple-choice' ? !selected : !fillValue.trim()}
          >
            Check Answer
          </Button>
        ) : (
          <Button onClick={handleNext} className="gap-2">
            {isLast ? 'Finish Lesson' : 'Next Question'}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
