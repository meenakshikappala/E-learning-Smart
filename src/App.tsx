import { useEffect, useMemo, useState } from 'react';
import { AptitudeView } from './components/AptitudeView';
import { AuthView } from './components/AuthView';
import { CoreSubjectsView } from './components/CoreSubjectsView';
import { HrInterviewView } from './components/HrInterviewView';
import { Navbar } from './components/Navbar';
import { SubjectWorkspaceView } from './components/SubjectWorkspaceView';
import { SUBJECTS } from './data/subjects';
import { MainPane, StoredUser, SubjectKey, UserSession } from './types/portal';

const STORAGE_KEYS = {
  users: 'slp_users',
  session: 'slp_session',
  watchedVideos: 'slp_watched_videos',
  solvedChallenges: 'slp_solved_challenges',
  hrDrafts: 'slp_hr_drafts',
  hrCompleted: 'slp_hr_completed',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing restrictions
  }
}

export default function App() {
  const [users, setUsers] = useState<Record<string, StoredUser>>(() =>
    readJsonStorage<Record<string, StoredUser>>(STORAGE_KEYS.users, {})
  );

  const [session, setSession] = useState<UserSession | null>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return { email: 'learner@smartportal.edu', name: 'Guest Learner' };
    }
    return readJsonStorage<UserSession | null>(STORAGE_KEYS.session, null);
  });

  const [activePane, setActivePane] = useState<MainPane>('core-subjects-view');
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<SubjectKey | null>(null);

  const [watchedVideos, setWatchedVideos] = useState<Record<string, boolean>>(() =>
    readJsonStorage<Record<string, boolean>>(STORAGE_KEYS.watchedVideos, {})
  );
  const [solvedChallenges, setSolvedChallenges] = useState<Record<string, boolean>>(() =>
    readJsonStorage<Record<string, boolean>>(STORAGE_KEYS.solvedChallenges, {})
  );
  const [hrDrafts, setHrDrafts] = useState<Record<number, string>>(() =>
    readJsonStorage<Record<number, string>>(STORAGE_KEYS.hrDrafts, {})
  );
  const [hrCompleted, setHrCompleted] = useState<Record<number, boolean>>(() =>
    readJsonStorage<Record<number, boolean>>(STORAGE_KEYS.hrCompleted, {})
  );

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    if (session) {
      writeJsonStorage(STORAGE_KEYS.session, session);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEYS.session);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [session]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.watchedVideos, watchedVideos);
  }, [watchedVideos]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.solvedChallenges, solvedChallenges);
  }, [solvedChallenges]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.hrDrafts, hrDrafts);
  }, [hrDrafts]);

  useEffect(() => {
    writeJsonStorage(STORAGE_KEYS.hrCompleted, hrCompleted);
  }, [hrCompleted]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.key === selectedSubjectKey) ?? null,
    [selectedSubjectKey]
  );

  const handleSelectSubject = (key: SubjectKey) => {
    setSelectedSubjectKey(key);
    setActivePane('subject-workspace-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (pane: MainPane) => {
    setActivePane(pane);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (nextSession: UserSession) => {
    setSession(nextSession);
    setActivePane('core-subjects-view');
  };

  const handleLogout = () => {
    setSession(null);
    setSelectedSubjectKey(null);
    setActivePane('core-subjects-view');
  };

  if (!session) {
    return (
      <AuthView
        users={users}
        onRegisterUser={setUsers}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activePane={activePane}
        userName={session.name}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activePane === 'core-subjects-view' && (
          <CoreSubjectsView
            subjects={SUBJECTS}
            watchedVideos={watchedVideos}
            solvedChallenges={solvedChallenges}
            onSelectSubject={handleSelectSubject}
          />
        )}

        {activePane === 'subject-workspace-view' && activeSubject && (
          <SubjectWorkspaceView
            subject={activeSubject}
            watchedVideos={watchedVideos}
            solvedChallenges={solvedChallenges}
            onToggleWatchedVideo={(videoKey) =>
              setWatchedVideos((prev) => ({ ...prev, [videoKey]: !prev[videoKey] }))
            }
            onMarkSolvedChallenge={(challengeId) =>
              setSolvedChallenges((prev) => ({ ...prev, [challengeId]: true }))
            }
            onBack={() => handleNavigate('core-subjects-view')}
          />
        )}

        {activePane === 'aptitude-view' && <AptitudeView />}

        {activePane === 'hr-view' && (
          <HrInterviewView
            drafts={hrDrafts}
            completed={hrCompleted}
            onSaveDraft={(qNum, text) =>
              setHrDrafts((prev) => ({ ...prev, [qNum]: text }))
            }
            onToggleCompleted={(qNum) =>
              setHrCompleted((prev) => ({ ...prev, [qNum]: !prev[qNum] }))
            }
          />
        )}
      </main>
    </div>
  );
}
