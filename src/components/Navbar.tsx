/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClipboardList, ShieldAlert, FileSpreadsheet, UserCheck } from 'lucide-react';

interface NavbarProps {
  currentView: 'dashboard' | 'create' | 'task-details';
  selectedTaskId: string | null;
  onNavigate: (view: 'dashboard' | 'create' | 'task-details', taskId?: string | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, selectedTaskId, onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Branding Logo */}
        <div 
          onClick={() => onNavigate('dashboard')} 
          className="flex cursor-pointer items-center space-x-3 transition duration-150 hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-znitho text-white shadow-md shadow-znitho/20">
            <ClipboardList className="h-5.5 w-5.5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-slate-900">
              Znitho<span className="text-znitho">Daily</span>
            </h1>
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
              Task Reporting System
            </p>
          </div>
        </div>

        {/* Dynamic Mode / Action Badge */}
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block">
            {currentView === 'task-details' ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 ring-1 ring-sky-600/10">
                <UserCheck className="h-3.5 w-3.5" />
                Employee Task Portal
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-600/10">
                <ShieldAlert className="h-3.5 w-3.5" />
                Management Dashboard
              </span>
            )}
          </div>

          <button
            onClick={() => onNavigate('dashboard')}
            className={`rounded-lg px-3.5 py-2 text-sm font-bold transition-all ${
              currentView !== 'task-details'
                ? 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                : 'bg-znitho text-white shadow-sm hover:bg-znitho-hover'
            }`}
          >
            {currentView === 'task-details' ? 'Go to Admin Panel' : 'Overview'}
          </button>
        </div>
      </div>
    </header>
  );
};
