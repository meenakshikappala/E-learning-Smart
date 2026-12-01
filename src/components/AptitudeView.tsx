import React, { useState } from 'react';
import {
  Brain,
  Calculator,
  CheckCircle2,
  Clapperboard,
  Lightbulb,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { APTITUDE_PRACTICE, APTITUDE_VIDEOS, REASONING_PRACTICE } from '../data/aptitude';
import { QuizDomain, QuizLevel } from '../types/portal';
import { evaluateQuizAnswers } from '../utils/portalLogic';

type AptTab = 'videos' | 'aptitude' | 'reasoning';

const LEVEL_LABELS: Record<QuizLevel, string> = {
  1: 'Level 1 · Easy',
  2: 'Level 2 · Medium',
  3: 'Level 3 · Hard',
};

export const AptitudeView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AptTab>('videos');

  const [levels, setLevels] = useState<Record<QuizDomain, QuizLevel>>({
    apt: 1,
    reason: 1,
  });

  const [answers, setAnswers] = useState<Record<QuizDomain, Record<string, number>>>({
    apt: {},
    reason: {},
  });

  const [evaluated, setEvaluated] = useState<Record<QuizDomain, boolean>>({
    apt: false,
    reason: false,
  });

  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const selectAnswer = (domain: QuizDomain, qId: string, optIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [domain]: { ...prev[domain], [qId]: optIdx },
    }));
  };

  const changeLevel = (domain: QuizDomain, level: QuizLevel) => {
    setLevels((prev) => ({ ...prev, [domain]: level }));
    setEvaluated((prev) => ({ ...prev, [domain]: false }));
  };

  const resetCurrentLevel = (domain: QuizDomain) => {
    const bank = domain === 'apt' ? APTITUDE_PRACTICE : REASONING_PRACTICE;
    const currentQuestions = bank[levels[domain]];
    setAnswers((prev) => {
      const copy = { ...prev[domain] };
      currentQuestions.forEach((q) => {
        delete copy[q.id];
      });
      return { ...prev, [domain]: copy };
    });
    setEvaluated((prev) => ({ ...prev, [domain]: false }));
  };

  const renderQuizDomain = (domain: QuizDomain) => {
    const level = levels[domain];
    const bank = domain === 'apt' ? APTITUDE_PRACTICE : REASONING_PRACTICE;
    const questions = bank[level];
    const domainAnswers = answers[domain];
    const isEvaluated = evaluated[domain];
    const result = isEvaluated ? evaluateQuizAnswers(questions, domainAnswers) : null;

    return (
      <div>
        {/* Toolbar with Level Selector & Evaluate CTA */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-6 scroll-mt-20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto" role="tablist" aria-label="Difficulty level">
              {([1, 2, 3] as QuizLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={level === lvl}
                  onClick={() => changeLevel(domain, lvl)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    level === lvl
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {LEVEL_LABELS[lvl]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => resetCurrentLevel(domain)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setEvaluated((prev) => ({ ...prev, [domain]: true }))}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                Evaluate Level Score
              </button>
            </div>
          </div>

          {result && (
            <div
              className={`pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-sm ${
                result.passed ? 'text-emerald-900' : 'text-indigo-900'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold tabular-nums">
                {result.passed && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />}
                <span>
                  Score: {result.score} / {result.total} ·{' '}
                  {result.passed ? 'Level cleared' : 'Review highlighted answers below'}
                </span>
              </div>
              {level < 3 && (
                <button
                  type="button"
                  onClick={() => changeLevel(domain, (level + 1) as QuizLevel)}
                  className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                >
                  Move to Level {level + 1}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Questions List */}
        <div className="space-y-5">
          {questions.map((q) => {
            const selected = domainAnswers[q.id];
            const hintOpen = Boolean(openHints[q.id]);
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                <h3 className="text-base font-semibold text-slate-900 mb-4">{q.q}</h3>

                <div className="space-y-2.5 mb-4">
                  {q.o.map((opt, idx) => {
                    const isSelected = selected === idx;
                    const isCorrectOption = idx === q.a;
                    let optionStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (isEvaluated) {
                      if (isCorrectOption) {
                        optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isSelected) {
                        optionStyle = 'border-red-400 bg-red-50 text-red-950';
                      }
                    } else if (isSelected) {
                      optionStyle = 'border-indigo-500 bg-indigo-50/60 text-indigo-950';
                    }

                    return (
                      <label
                        key={opt}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-colors min-h-11 ${optionStyle}`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium">
                          <input
                            type="radio"
                            name={q.id}
                            value={idx}
                            checked={isSelected}
                            onChange={() => selectAnswer(domain, q.id, idx)}
                            className="w-4 h-4 text-indigo-600 focus:ring-indigo-600"
                          />
                          <span>{opt}</span>
                        </span>

                        {isEvaluated && isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Correct</span>
                          </span>
                        )}
                        {isEvaluated && !isCorrectOption && isSelected && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <button
                  type="button"
                  aria-expanded={hintOpen}
                  onClick={() => setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 rounded-md transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                </button>

                {hintOpen && (
                  <div className="mt-3 px-4 py-3 bg-amber-50/70 border border-amber-200 rounded-lg text-sm text-amber-900">
                    {q.hint}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Score Banner */}
        {result && (
          <div
            role="status"
            className={`mt-6 rounded-xl border p-6 text-center ${
              result.passed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-indigo-50 border-indigo-200 text-indigo-950'
            }`}
          >
            <p className="text-lg font-bold tabular-nums mb-1">
              Score: {result.score} / {result.total}
            </p>
            <p className="text-sm mb-4">
              {result.passed
                ? 'Great job. You cleared this level.'
                : `You answered ${result.answeredCount} of ${result.total} questions. Review the highlighted answers and try again.`}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {level < 3 ? (
                <button
                  type="button"
                  onClick={() => changeLevel(domain, (level + 1) as QuizLevel)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Move to Level {level + 1}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => changeLevel(domain, 1)}
                  className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-semibold rounded-lg transition-colors"
                >
                  Restart from Level 1
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const tabs: { id: AptTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'videos', label: 'Video Lessons', icon: Clapperboard },
    { id: 'aptitude', label: 'Aptitude Practice', icon: Calculator },
    { id: 'reasoning', label: 'Reasoning Practice', icon: Brain },
  ];

  return (
    <section aria-labelledby="aptitude-heading">
      <div className="max-w-2xl mb-8">
        <h1 id="aptitude-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
          Reasoning &amp; Aptitude Preparation
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Build speed and accuracy with curated topic lessons and 3-tier leveled practice sets.
        </p>
      </div>

      <div className="border-b border-slate-200 mb-8 flex items-center gap-2 overflow-x-auto" role="tablist" aria-label="Aptitude and reasoning sections">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                active
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {APTITUDE_VIDEOS.map((vid) => (
            <div
              key={vid.topic}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-36 bg-slate-900 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-red-600/95 text-white flex items-center justify-center">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="text-base font-semibold text-slate-900 mb-1">{vid.topic}</h2>
                  <p className="text-xs text-slate-500">CareerRide lesson playlist</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Watch Lesson</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'aptitude' && renderQuizDomain('apt')}
      {activeTab === 'reasoning' && renderQuizDomain('reason')}
    </section>
  );
};
