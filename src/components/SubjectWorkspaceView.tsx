import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Terminal,
  Video,
  XCircle,
} from 'lucide-react';
import { SubjectData } from '../types/portal';
import { CodeRunResult, runCodeChallenge } from '../utils/portalLogic';

interface SubjectWorkspaceViewProps {
  subject: SubjectData;
  watchedVideos: Record<string, boolean>;
  solvedChallenges: Record<string, boolean>;
  onToggleWatchedVideo: (videoKey: string) => void;
  onMarkSolvedChallenge: (challengeId: string) => void;
  onBack: () => void;
}

type WorkspaceTab = 'videos' | 'notes' | 'qa' | 'compiler';

export const SubjectWorkspaceView: React.FC<SubjectWorkspaceViewProps> = ({
  subject,
  watchedVideos,
  solvedChallenges,
  onToggleWatchedVideo,
  onMarkSolvedChallenge,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('videos');
  const [qaSearch, setQaSearch] = useState('');
  const [openQaIndices, setOpenQaIndices] = useState<Record<number, boolean>>({ 0: true });
  const [selectedChallengeIdx, setSelectedChallengeIdx] = useState(0);
  const [codeText, setCodeText] = useState(subject.challenges[0]?.template ?? '');
  const [runResult, setRunResult] = useState<CodeRunResult | null>(null);

  useEffect(() => {
    setActiveTab('videos');
    setQaSearch('');
    setOpenQaIndices({ 0: true });
    setSelectedChallengeIdx(0);
    setCodeText(subject.challenges[0]?.template ?? '');
    setRunResult(null);
  }, [subject]);

  const currentChallenge = subject.challenges[selectedChallengeIdx] ?? subject.challenges[0];

  const filteredQa = useMemo(() => {
    const q = qaSearch.trim().toLowerCase();
    return subject.interview
      .map((item, idx) => ({ ...item, idx }))
      .filter(
        (item) =>
          !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      );
  }, [subject.interview, qaSearch]);

  const syllabusTopics = useMemo(
    () =>
      subject.shortDesc
        .replace(/\.$/, '')
        .split(/,|&/)
        .map((part) => part.replace(/\band\b/gi, '').trim())
        .filter(Boolean),
    [subject.shortDesc]
  );

  const handleSelectChallenge = (idx: number) => {
    setSelectedChallengeIdx(idx);
    setCodeText(subject.challenges[idx]?.template ?? '');
    setRunResult(null);
  };

  const handleRunCode = () => {
    if (!currentChallenge) return;
    const res = runCodeChallenge(subject.key, currentChallenge, codeText);
    setRunResult(res);
    if (res.matchedExpected) {
      onMarkSolvedChallenge(currentChallenge.id);
    }
  };

  const handleResetCode = () => {
    if (!currentChallenge) return;
    setCodeText(currentChallenge.template);
    setRunResult(null);
  };

  const toggleQaItem = (idx: number) => {
    setOpenQaIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const expandAllQa = () => {
    const next: Record<number, boolean> = {};
    filteredQa.forEach((item) => {
      next[item.idx] = true;
    });
    setOpenQaIndices(next);
  };

  const collapseAllQa = () => {
    setOpenQaIndices({});
  };

  const tabs: { id: WorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'videos', label: 'Video Lectures', icon: Video },
    { id: 'notes', label: 'Notes Documentation', icon: BookOpen },
    { id: 'qa', label: 'Interview Q&A', icon: ClipboardList },
    { id: 'compiler', label: 'Coding Terminal', icon: Terminal },
  ];

  return (
    <section aria-labelledby="workspace-heading">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 mb-4 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Subjects</span>
        </button>

        <h1 id="workspace-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2 [text-wrap:balance]">
          {subject.title}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          {subject.shortDesc}
        </p>
      </div>

      {/* Sub-navigation tabs */}
      <div className="border-b border-slate-200 mb-8 flex items-center gap-2 overflow-x-auto" role="tablist" aria-label="Subject learning modules">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                isActive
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

      {/* Video Lectures Panel */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subject.videos.map((vid) => {
            const vidKey = `${subject.key}:${vid.name}`;
            const isWatched = Boolean(watchedVideos[vidKey]);
            return (
              <div
                key={vid.name}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 bg-slate-900 flex items-center justify-center relative">
                    <div className="w-12 h-12 rounded-full bg-red-600/95 text-white flex items-center justify-center">
                      <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-semibold text-slate-900 leading-snug mb-1">
                      {vid.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isWatched ? 'Completed' : 'External YouTube lecture'}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between gap-2">
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Watch Lecture</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleWatchedVideo(vidKey)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                      isWatched
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isWatched ? 'Watched' : 'Mark Watched'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Notes Documentation Panel */}
      {activeTab === 'notes' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Curated Study Material</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
            Access the reference guide for structured syllabus study, diagrams, syntax walkthroughs, and revision examples.
          </p>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Key Topics Covered
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {syllabusTopics.map((topic) => (
                <li key={topic} className="flex items-center gap-2 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={subject.notesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            <span>Open Notes Resource</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Interview Q&A Panel */}
      {activeTab === 'qa' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={qaSearch}
                onChange={(e) => setQaSearch(e.target.value)}
                placeholder="Filter interview questions..."
                aria-label="Filter interview questions"
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAllQa}
                className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAllQa}
                className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Collapse All
              </button>
            </div>
          </div>

          {filteredQa.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <p className="text-sm font-semibold text-slate-900 mb-1">No matching questions</p>
              <p className="text-sm text-slate-600">Try clearing your search filter to see all {subject.interview.length} questions.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredQa.map((item) => {
                const isOpen = Boolean(openQaIndices[item.idx]);
                return (
                  <div key={item.q} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleQaItem(item.idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-600"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {item.idx + 1}. {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/70 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Interactive Coding Terminal Panel */}
      {activeTab === 'compiler' && currentChallenge && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Challenge Sidebar */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 h-fit">
            <h2 className="text-sm font-bold text-slate-900 pb-3 mb-3 border-b border-slate-100">
              Practice Challenges ({subject.challenges.length})
            </h2>
            <div className="space-y-2">
              {subject.challenges.map((ch, idx) => {
                const active = idx === selectedChallengeIdx;
                const solved = Boolean(solvedChallenges[ch.id]);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChallenge(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium border transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{ch.title}</span>
                    {solved && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${active ? 'text-indigo-100' : 'text-emerald-600'}`}
                        aria-label="Completed"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Editor & Output */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="text-lg font-bold text-slate-900 mb-1">{currentChallenge.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{currentChallenge.desc}</p>
              <div className="bg-amber-50/80 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-900 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold">Hint: </span>
                  <span>{currentChallenge.hint}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <div className="px-4 py-2.5 bg-slate-800 flex items-center justify-between gap-3">
                <label htmlFor="code-editor" className="text-xs font-semibold text-slate-200">
                  Interactive Code Workspace · {subject.label}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRunCode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Run Code</span>
                  </button>
                </div>
              </div>

              <textarea
                id="code-editor"
                value={codeText}
                onChange={(e) => setCodeText(e.target.value)}
                spellCheck={false}
                className="w-full h-52 p-4 bg-slate-950 text-slate-100 font-mono text-sm leading-relaxed focus:outline-none resize-y"
              />
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Console Output
                </span>
                {runResult && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      runResult.matchedExpected ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {runResult.matchedExpected ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Expected output verified</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Output differs from expected</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <pre className="font-mono text-sm text-emerald-300 whitespace-pre-wrap break-words">
                {runResult ? runResult.output : 'Ready. Click "Run Code" to execute or preview output.'}
              </pre>
            </div>

            {runResult?.mode === 'html-preview' && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Rendered HTML Preview
                </div>
                <iframe
                  title="HTML Preview"
                  sandbox=""
                  srcDoc={runResult.output}
                  className="w-full h-40 bg-white border-0"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
