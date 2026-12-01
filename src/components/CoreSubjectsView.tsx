import React, { useMemo, useState } from 'react';
import {
  Atom,
  Bot,
  Brain,
  Cloud,
  Code,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Monitor,
  Network,
  Palette,
  Search,
  Server,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import { SubjectCategory, SubjectData, SubjectKey } from '../types/portal';
import { filterSubjects } from '../utils/portalLogic';

interface CoreSubjectsViewProps {
  subjects: SubjectData[];
  watchedVideos: Record<string, boolean>;
  solvedChallenges: Record<string, boolean>;
  onSelectSubject: (key: SubjectKey) => void;
}

const CATEGORY_TABS: { id: SubjectCategory; label: string }[] = [
  { id: 'all', label: 'All Subjects' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & Backend' },
  { id: 'systems', label: 'Systems & Data' },
  { id: 'emerging', label: 'AI & Cloud' },
];

function getSubjectIcon(key: SubjectKey) {
  switch (key) {
    case 'python':
      return Terminal;
    case 'java':
      return Cpu;
    case 'c':
      return Code;
    case 'dbms':
      return Database;
    case 'html':
      return FileCode2;
    case 'os':
      return Monitor;
    case 'ds':
      return GitBranch;
    case 'css':
      return Palette;
    case 'javascript':
      return Globe;
    case 'react':
      return Atom;
    case 'nodejs':
      return Server;
    case 'networks':
      return Network;
    case 'ai':
      return Bot;
    case 'ml':
      return Brain;
    case 'cybersecurity':
      return Shield;
    case 'cloud':
      return Cloud;
  }
}

export const CoreSubjectsView: React.FC<CoreSubjectsViewProps> = ({
  subjects,
  watchedVideos,
  solvedChallenges,
  onSelectSubject,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SubjectCategory>('all');

  const filteredSubjects = useMemo(
    () => filterSubjects(subjects, query, category),
    [subjects, query, category]
  );

  const totalChallenges = useMemo(
    () => subjects.reduce((sum, s) => sum + s.challenges.length, 0),
    [subjects]
  );
  const completedChallengesCount = useMemo(
    () => Object.values(solvedChallenges).filter(Boolean).length,
    [solvedChallenges]
  );
  const totalVideos = useMemo(
    () => subjects.reduce((sum, s) => sum + s.videos.length, 0),
    [subjects]
  );
  const watchedVideosCount = useMemo(
    () => Object.values(watchedVideos).filter(Boolean).length,
    [watchedVideos]
  );

  return (
    <section aria-labelledby="core-subjects-heading">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <h1 id="core-subjects-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
            Technical Expertise Fields
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Select a domain to explore curated video lectures, study notes, interview question banks, and interactive coding exercises.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs sm:text-sm text-slate-600 tabular-nums shrink-0">
          <span>
            <strong className="font-semibold text-slate-900">{subjects.length}</strong> domains
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-slate-900">{watchedVideosCount}/{totalVideos}</strong> lectures watched
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-slate-900">{completedChallengesCount}/{totalChallenges}</strong> challenges run
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto" role="tablist" aria-label="Filter subjects by category">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                category === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects or topics..."
            aria-label="Search subjects or topics"
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-slate-900 font-semibold mb-1">No matching subjects found</p>
          <p className="text-sm text-slate-600 mb-5">
            Try searching for another keyword or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSubjects.map((sub) => {
            const Icon = getSubjectIcon(sub.key);
            const watchedInSub = sub.videos.filter((v) => watchedVideos[`${sub.key}:${v.name}`]).length;
            const solvedInSub = sub.challenges.filter((c) => solvedChallenges[c.id]).length;

            return (
              <button
                key={sub.key}
                type="button"
                onClick={() => onSelectSubject(sub.key)}
                className="group text-left bg-white border border-slate-200 hover:border-indigo-500 rounded-xl p-6 transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-slate-50 border border-slate-100"
                    style={{ color: sub.accentColor }}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                    {sub.label}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {sub.shortDesc}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span>{watchedInSub}/{sub.videos.length} videos</span>
                  <span aria-hidden="true">·</span>
                  <span>{sub.interview.length} Q&amp;A</span>
                  <span aria-hidden="true">·</span>
                  <span>{solvedInSub}/{sub.challenges.length} code</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
