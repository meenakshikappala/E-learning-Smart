import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Code2, Eye, EyeOff, GraduationCap, MessageSquareText } from 'lucide-react';
import { StoredUser, UserSession } from '../types/portal';
import { authenticateUserAccount, registerUserAccount } from '../utils/portalLogic';

interface AuthViewProps {
  users: Record<string, StoredUser>;
  onRegisterUser: (users: Record<string, StoredUser>) => void;
  onLoginSuccess: (session: UserSession) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ users, onRegisterUser, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setFeedback(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authenticateUserAccount(users, email, password);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    setFeedback(null);
    onLoginSuccess(res.session);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = registerUserAccount(users, name, email, password);
    if (!res.ok) {
      setFeedback({ type: 'error', text: res.error });
      return;
    }
    onRegisterUser(res.users);
    setEmail(res.email);
    setMode('login');
    setFeedback({
      type: 'success',
      text: 'Account registered. Sign in below to open your portal.',
    });
  };

  const handleDemoStart = () => {
    onLoginSuccess({
      email: 'learner@smartportal.edu',
      name: 'Guest Learner',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Left informational overview */}
        <div className="lg:col-span-6 bg-slate-900 text-slate-100 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold tracking-tight">Smart Learning Portal</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug mb-4 [text-wrap:balance]">
              Prepare for technical interviews, aptitude rounds, and HR conversations in one place.
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Explore 16 core computer science subjects, test yourself across 3-tier aptitude and reasoning sets, and rehearse top HR interview questions with saved drafts.
            </p>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <Code2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white">16 Core Subjects</span>
                  <span className="text-slate-300"> — Video lectures, notes, interview Q&amp;A, and coding challenges.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white">Aptitude &amp; Reasoning</span>
                  <span className="text-slate-300"> — Easy, Medium, and Hard quizzes with step-by-step hints.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquareText className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white">30 HR Interview Prompts</span>
                  <span className="text-slate-300"> — Draft answers in your own words before checking sample responses.</span>
                </div>
              </li>
            </ul>
          </div>

          <p className="text-xs text-slate-400 mt-10 pt-6 border-t border-slate-800">
            Progress and practice drafts are saved locally in your browser.
          </p>
        </div>

        {/* Right authentication form */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-7" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`flex-1 py-2 px-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                  mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`flex-1 py-2 px-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                  mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-1">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              {mode === 'login'
                ? 'Sign in with your email to access your learning dashboard.'
                : 'Register your name and email to save your personal learning progress.'}
            </p>

            {feedback && (
              <div
                role="alert"
                className={`mb-5 px-4 py-3 rounded-lg border text-sm flex items-start gap-2.5 ${
                  feedback.type === 'error'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                {feedback.type === 'success' && <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />}
                <span>{feedback.text}</span>
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="login-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    autoComplete="email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label htmlFor="login-pass" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-pass"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-600"
                >
                  Sign In
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    autoComplete="email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label htmlFor="reg-pass" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-pass"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 4 characters"
                      autoComplete="new-password"
                      required
                      className="w-full px-3.5 py-2.5 pr-10 rounded-lg border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-600"
                >
                  Create Account
                </button>
              </form>
            )}

            <div className="mt-6 pt-5 border-t border-slate-200">
              <button
                type="button"
                onClick={handleDemoStart}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                Continue as Guest Learner
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
