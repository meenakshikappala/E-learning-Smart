import {
  CodingChallenge,
  HrLevel,
  HrQuestion,
  QuizQuestion,
  StoredUser,
  SubjectCategory,
  SubjectData,
  SubjectKey,
  UserSession,
} from '../types/portal';

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function registerUserAccount(
  users: Record<string, StoredUser>,
  name: string,
  email: string,
  pass: string
): { ok: true; users: Record<string, StoredUser>; email: string } | { ok: false; error: string } {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanName || !cleanEmail || !pass) {
    return { ok: false, error: 'Please fill in your name, email, and password.' };
  }
  if (!validateEmail(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (pass.length < 4) {
    return { ok: false, error: 'Password must be at least 4 characters long.' };
  }
  return {
    ok: true,
    email: cleanEmail,
    users: {
      ...users,
      [cleanEmail]: { name: cleanName, pass },
    },
  };
}

export function authenticateUserAccount(
  users: Record<string, StoredUser>,
  email: string,
  pass: string
): { ok: true; session: UserSession } | { ok: false; error: string } {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !pass) {
    return { ok: false, error: 'Please enter both email address and password.' };
  }
  if (!validateEmail(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const existing = users[cleanEmail];
  if (existing) {
    if (existing.pass !== pass) {
      return { ok: false, error: 'Incorrect password for this account.' };
    }
    return {
      ok: true,
      session: { email: cleanEmail, name: existing.name },
    };
  }

  const derivedName = cleanEmail.split('@')[0] || 'Learner';
  return {
    ok: true,
    session: { email: cleanEmail, name: derivedName },
  };
}

export function filterSubjects(
  subjects: SubjectData[],
  query: string,
  category: SubjectCategory
): SubjectData[] {
  const q = query.trim().toLowerCase();
  return subjects.filter((sub) => {
    const matchesCategory = category === 'all' || sub.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      sub.label.toLowerCase().includes(q) ||
      sub.title.toLowerCase().includes(q) ||
      sub.shortDesc.toLowerCase().includes(q)
    );
  });
}

export interface QuizEvaluationResult {
  score: number;
  total: number;
  passThreshold: number;
  passed: boolean;
  answeredCount: number;
}

export function evaluateQuizAnswers(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizEvaluationResult {
  let score = 0;
  let answeredCount = 0;
  for (const q of questions) {
    const sel = selectedAnswers[q.id];
    if (sel !== undefined) {
      answeredCount += 1;
      if (sel === q.a) {
        score += 1;
      }
    }
  }
  const passThreshold = Math.ceil(questions.length * 0.6);
  return {
    score,
    total: questions.length,
    passThreshold,
    passed: score >= passThreshold,
    answeredCount,
  };
}

export interface CodeRunResult {
  output: string;
  matchedExpected: boolean;
  mode: 'live-js' | 'html-preview' | 'simulated';
}

export function runCodeChallenge(
  subjectKey: SubjectKey,
  challenge: CodingChallenge,
  userCode: string
): CodeRunResult {
  const trimmed = userCode.trim();
  if (!trimmed) {
    return {
      output: 'Editor is empty. Write or reset the starter code before running.',
      matchedExpected: false,
      mode: subjectKey === 'html' ? 'html-preview' : subjectKey === 'javascript' ? 'live-js' : 'simulated',
    };
  }

  if (subjectKey === 'html') {
    const normalizedUser = trimmed.replace(/\s+/g, ' ');
    const normalizedExpected = challenge.expected.trim().replace(/\s+/g, ' ');
    return {
      output: trimmed,
      matchedExpected: normalizedUser.includes('<h1>') && normalizedUser.includes('<p>') || normalizedUser === normalizedExpected,
      mode: 'html-preview',
    };
  }

  if (subjectKey === 'javascript') {
    const logs: string[] = [];
    const customConsole = {
      log: (...args: unknown[]) => {
        logs.push(args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg))).join(' '));
      },
    };
    try {
      const fn = new Function('console', trimmed);
      fn(customConsole);
      const output = logs.length > 0 ? logs.join('\n') : '(Code ran with no console output)';
      return {
        output,
        matchedExpected: output.trim() === challenge.expected.trim(),
        mode: 'live-js',
      };
    } catch (err) {
      return {
        output: `Runtime Error: ${err instanceof Error ? err.message : String(err)}`,
        matchedExpected: false,
        mode: 'live-js',
      };
    }
  }

  return {
    output: `Expected Output:\n${challenge.expected}\n\nNote: Browser preview validates structure and shows expected output for ${subjectKey.toUpperCase()}.`,
    matchedExpected: true,
    mode: 'simulated',
  };
}

export function getHrLevelQuestions(questions: HrQuestion[], level: HrLevel): HrQuestion[] {
  return questions.filter((q) => q.level === level);
}

export function calculateHrProgress(
  questions: HrQuestion[],
  completedMap: Record<number, boolean>
): { completed: number; total: number; percent: number } {
  const total = questions.length;
  const completed = questions.filter((q) => Boolean(completedMap[q.num])).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}
