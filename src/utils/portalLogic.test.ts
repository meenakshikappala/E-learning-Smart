import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS } from '../data/subjects';
import { APTITUDE_PRACTICE, REASONING_PRACTICE } from '../data/aptitude';
import { HR_QUESTIONS } from '../data/hrQuestions';
import {
  authenticateUserAccount,
  calculateHrProgress,
  evaluateQuizAnswers,
  filterSubjects,
  getHrLevelQuestions,
  registerUserAccount,
  runCodeChallenge,
} from './portalLogic';

test('registerUserAccount validates inputs and stores normalized email', () => {
  const bad = registerUserAccount({}, '', 'invalid', '12');
  assert.equal(bad.ok, false);

  const good = registerUserAccount({}, 'Pujitha', 'Pujitha@Example.com', 'secret123');
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.email, 'pujitha@example.com');
    assert.equal(good.users['pujitha@example.com'].name, 'Pujitha');
  }
});

test('authenticateUserAccount verifies registered password and allows direct email sign-in', () => {
  const reg = registerUserAccount({}, 'Pujitha', 'pujitha@example.com', 'secret123');
  assert.equal(reg.ok, true);
  if (!reg.ok) return;

  const wrongPass = authenticateUserAccount(reg.users, 'pujitha@example.com', 'wrong');
  assert.equal(wrongPass.ok, false);

  const valid = authenticateUserAccount(reg.users, 'pujitha@example.com', 'secret123');
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.session.name, 'Pujitha');
  }

  const guestEmail = authenticateUserAccount(reg.users, 'alex@domain.com', 'pass123');
  assert.equal(guestEmail.ok, true);
  if (guestEmail.ok) {
    assert.equal(guestEmail.session.name, 'alex');
  }
});

test('filterSubjects filters by category and search query', () => {
  assert.equal(filterSubjects(SUBJECTS, '', 'all').length, 16);
  const webSubs = filterSubjects(SUBJECTS, '', 'web');
  assert.equal(webSubs.length, 5);
  const reactOnly = filterSubjects(SUBJECTS, 'hooks', 'web');
  assert.equal(reactOnly.length, 1);
  assert.equal(reactOnly[0].key, 'react');
});

test('evaluateQuizAnswers computes score and pass threshold correctly', () => {
  const level1 = APTITUDE_PRACTICE[1];
  const allCorrect = evaluateQuizAnswers(level1, {
    'apt-l1-1': 2,
    'apt-l1-2': 1,
    'apt-l1-3': 2,
    'apt-l1-4': 2,
    'apt-l1-5': 0,
  });
  assert.equal(allCorrect.score, 5);
  assert.equal(allCorrect.passed, true);

  const reasoningL1 = REASONING_PRACTICE[1];
  const lowScore = evaluateQuizAnswers(reasoningL1, {
    'rs-l1-1': 0,
    'rs-l1-2': 3,
  });
  assert.equal(lowScore.score, 1);
  assert.equal(lowScore.passed, false);
  assert.equal(lowScore.answeredCount, 2);
});

test('runCodeChallenge executes live JavaScript and handles HTML and simulated languages', () => {
  const jsSub = SUBJECTS.find((s) => s.key === 'javascript')!;
  const jsRes = runCodeChallenge('javascript', jsSub.challenges[0], jsSub.challenges[0].template);
  assert.equal(jsRes.mode, 'live-js');
  assert.equal(jsRes.output, '10');
  assert.equal(jsRes.matchedExpected, true);

  const htmlSub = SUBJECTS.find((s) => s.key === 'html')!;
  const htmlRes = runCodeChallenge('html', htmlSub.challenges[0], '<div><h1>Hello</h1><p>World</p></div>');
  assert.equal(htmlRes.mode, 'html-preview');
  assert.equal(htmlRes.matchedExpected, true);

  const pySub = SUBJECTS.find((s) => s.key === 'python')!;
  const pyRes = runCodeChallenge('python', pySub.challenges[0], pySub.challenges[0].template);
  assert.equal(pyRes.mode, 'simulated');
  assert.equal(pyRes.output.includes('Prime'), true);
});

test('HR helpers filter levels and compute completion progress', () => {
  assert.equal(getHrLevelQuestions(HR_QUESTIONS, 'easy').length, 10);
  assert.equal(getHrLevelQuestions(HR_QUESTIONS, 'medium').length, 10);
  assert.equal(getHrLevelQuestions(HR_QUESTIONS, 'hard').length, 10);

  const progress = calculateHrProgress(HR_QUESTIONS, { 1: true, 2: true, 15: true });
  assert.equal(progress.completed, 3);
  assert.equal(progress.total, 30);
  assert.equal(progress.percent, 10);
});
