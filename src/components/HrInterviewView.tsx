import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { HR_QUESTIONS } from '../data/hrQuestions';
import { HrLevel } from '../types/portal';
import { calculateHrProgress, getHrLevelQuestions } from '../utils/portalLogic';

interface HrInterviewViewProps {
  drafts: Record<number, string>;
  completed: Record<number, boolean>;
  onSaveDraft: (qNum: number, text: string) => void;
  onToggleCompleted: (qNum: number) => void;
}

const LEVEL_TABS: { id: HrLevel; label: string; subtitle: string }[] = [
  { id: 'easy', label: 'Easy (1–10)', subtitle: 'Easy (1–10) · Basic HR Preparation' },
  { id: 'medium', label: 'Medium (11–20)', subtitle: 'Medium (11–20) · Personality & Workplace Skills' },
  { id: 'hard', label: 'Hard (21–30)', subtitle: 'Hard (21–30) · Situational & Placement Questions' },
];

export const HrInterviewView: React.FC<HrInterviewViewProps> = ({
  drafts,
  completed,
  onSaveDraft,
  onToggleCompleted,
}) => {
  const [level, setLevel] = useState<HrLevel>('easy');
  const [indexByLevel, setIndexByLevel] = useState<Record<HrLevel, number>>({
    easy: 0,
    medium: 0,
    hard: 0,
  });
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const levelQuestions = useMemo(() => getHrLevelQuestions(HR_QUESTIONS, level), [level]);
  const currentIdx = indexByLevel[level] ?? 0;
  const currentQuestion = levelQuestions[currentIdx] ?? levelQuestions[0];
  const progress = useMemo(() => calculateHrProgress(HR_QUESTIONS, completed), [completed]);
  const activeLevelMeta = LEVEL_TABS.find((t) => t.id === level)!;

  if (!currentQuestion) return null;

  const isRevealed = Boolean(revealed[currentQuestion.num]);
  const isCompleted = Boolean(completed[currentQuestion.num]);

  const setQuestionIndex = (idx: number) => {
    setIndexByLevel((prev) => ({ ...prev, [level]: idx }));
  };

  return (
    <section aria-labelledby="hr-heading">
      <div className="max-w-2xl mb-8">
        <h1 id="hr-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
          Top 30 HR Interview Preparation
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Practice one question at a time across Easy, Medium, and Hard tiers. Draft your response first, then compare with the suggested answer.
        </p>
      </div>

      {/* Level Selector & Progress Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto" role="tablist" aria-label="HR difficulty tier">
            {LEVEL_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={level === tab.id}
                onClick={() => setLevel(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  level === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-sm font-semibold text-slate-700 tabular-nums shrink-0">
            Completed: {progress.completed} / {progress.total} ({progress.percent}%)
          </div>
        </div>

        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4" aria-hidden="true">
          <div
            className="h-full bg-indigo-600 transition-all duration-200"
            style={{ width: `${progress.percent}%` }}
          />
        </div>

        {/* Quick Question Jump Strip */}
        <div className="flex items-center gap-1.5 flex-wrap" aria-label="Jump to question in current level">
          {levelQuestions.map((qItem, idx) => {
            const isCurrent = idx === currentIdx;
            const isDone = Boolean(completed[qItem.num]);
            return (
              <button
                key={qItem.num}
                type="button"
                onClick={() => setQuestionIndex(idx)}
                aria-label={`Question ${qItem.num}${isDone ? ' (completed)' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`h-9 min-w-9 px-2.5 rounded-lg text-xs font-semibold tabular-nums border inline-flex items-center justify-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isCurrent
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>Q{qItem.num}</span>
                {isDone && !isCurrent && <Check className="w-3 h-3" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Question Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-500 mb-3">
          <span className="font-medium text-slate-700">{activeLevelMeta.subtitle}</span>
          <span className="tabular-nums">
            Question {currentIdx + 1} of {levelQuestions.length}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 leading-snug">
          <span className="text-indigo-600 mr-2 tabular-nums">Q{currentQuestion.num}.</span>{' '}
          <span>{currentQuestion.q}</span>
        </h2>

        <div className="mb-5">
          <label htmlFor="hr-draft-input" className="block text-sm font-semibold text-slate-700 mb-2">
            Your Practice Answer (draft your response before viewing the suggested answer)
          </label>
          <textarea
            id="hr-draft-input"
            value={drafts[currentQuestion.num] ?? ''}
            onChange={(e) => onSaveDraft(currentQuestion.num, e.target.value)}
            placeholder="Write how you would answer this question naturally in your own words..."
            className="w-full min-h-28 p-3.5 rounded-lg border border-slate-300 text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 resize-y"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setRevealed((prev) => ({ ...prev, [currentQuestion.num]: !prev[currentQuestion.num] }))
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              {isRevealed ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
              <span>{isRevealed ? 'Hide Answer' : 'View Answer'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleted(currentQuestion.num)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{isCompleted ? 'Completed' : 'Mark as Completed'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setQuestionIndex(currentIdx - 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Question</span>
            </button>
            <button
              type="button"
              disabled={currentIdx === levelQuestions.length - 1}
              onClick={() => setQuestionIndex(currentIdx + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Next Question</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {isRevealed && (
          <div className="mt-5 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base text-slate-800 leading-relaxed">
            <span className="font-semibold text-slate-900">Suggested Answer: </span>
            <span>{currentQuestion.a}</span>
          </div>
        )}

        <p className="mt-5 text-xs sm:text-sm text-slate-500">
          <strong className="text-slate-700">Tip:</strong> Understand the key points and speak naturally instead of memorizing answers word for word.
        </p>
      </div>
    </section>
  );
};
