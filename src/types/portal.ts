export type SubjectCategory = 'all' | 'languages' | 'web' | 'systems' | 'emerging';

export type SubjectKey =
  | 'python'
  | 'java'
  | 'c'
  | 'dbms'
  | 'html'
  | 'os'
  | 'ds'
  | 'css'
  | 'javascript'
  | 'react'
  | 'nodejs'
  | 'networks'
  | 'ai'
  | 'ml'
  | 'cybersecurity'
  | 'cloud';

export interface VideoResource {
  name: string;
  url: string;
}

export interface InterviewQA {
  q: string;
  a: string;
}

export interface CodingChallenge {
  id: string;
  title: string;
  desc: string;
  hint: string;
  template: string;
  expected: string;
}

export interface SubjectData {
  key: SubjectKey;
  label: string;
  title: string;
  shortDesc: string;
  category: Exclude<SubjectCategory, 'all'>;
  accentColor: string;
  notesUrl: string;
  videos: VideoResource[];
  interview: InterviewQA[];
  challenges: CodingChallenge[];
}

export interface QuizQuestion {
  id: string;
  q: string;
  hint: string;
  o: string[];
  a: number;
}

export type QuizDomain = 'apt' | 'reason';
export type QuizLevel = 1 | 2 | 3;

export type HrLevel = 'easy' | 'medium' | 'hard';

export interface HrQuestion {
  num: number;
  level: HrLevel;
  q: string;
  a: string;
}

export interface StoredUser {
  name: string;
  pass: string;
}

export interface UserSession {
  email: string;
  name: string;
}

export type MainPane = 'core-subjects-view' | 'subject-workspace-view' | 'aptitude-view' | 'hr-view';
