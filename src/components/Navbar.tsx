import React, { useState } from 'react';
import { GraduationCap, LogOut, Menu, X } from 'lucide-react';
import { MainPane } from '../types/portal';

interface NavbarProps {
  activePane: MainPane;
  userName: string;
  onNavigate: (pane: MainPane) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePane, userName, onNavigate, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isCoreActive = activePane === 'core-subjects-view' || activePane === 'subject-workspace-view';

  const navItems: { id: MainPane; label: string; isActive: boolean }[] = [
    { id: 'core-subjects-view', label: 'Core Subjects', isActive: isCoreActive },
    { id: 'aptitude-view', label: 'Aptitude & Reasoning', isActive: activePane === 'aptitude-view' },
    { id: 'hr-view', label: 'HR Interview Prep', isActive: activePane === 'hr-view' },
  ];

  const handleNavClick = (pane: MainPane) => {
    setMobileMenuOpen(false);
    onNavigate(pane);
  };

  return (
    <header className="bg-white border-b border-slate-200 md:sticky md:top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand title (single line) */}
        <button
          type="button"
          onClick={() => handleNavClick('core-subjects-view')}
          className="flex items-center gap-2.5 text-slate-900 font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md py-1"
        >
          <GraduationCap className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />
          <span>Smart Learning Portal</span>
        </button>

        {/* Zone 2: Primary text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`py-5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                item.isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: User account & primary sign-out action */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <span className="text-sm font-medium text-slate-700 max-w-36 truncate" title={userName}>
            {userName}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile collapsible menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                item.isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between px-3 py-1.5">
            <span className="text-sm font-medium text-slate-700 truncate">{userName}</span>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
