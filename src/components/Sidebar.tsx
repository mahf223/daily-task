/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, Link, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import { Task } from '../types';

interface SidebarProps {
  tasks: Task[];
  currentView: 'dashboard' | 'create' | 'task-details';
  selectedTaskId: string | null;
  onNavigate: (view: 'dashboard' | 'create' | 'task-details', taskId?: string | null) => void;
  onResetData: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  tasks,
  currentView,
  selectedTaskId,
  onNavigate,
  onResetData,
}) => {
  const [copiedTaskId, setCopiedTaskId] = useState<string | null>(null);

  const getTaskUrl = (taskId: string) => {
    // Return relative hash path that will work immediately in the iframe and on Vercel/production
    return `${window.location.origin}/#/task/${taskId}`;
  };

  const copyToClipboard = (e: React.MouseEvent, taskId: string) => {
    e.stopPropagation();
    const url = getTaskUrl(taskId);
    navigator.clipboard.writeText(url).then(() => {
      setCopiedTaskId(taskId);
      setTimeout(() => setCopiedTaskId(null), 2000);
    });
  };

  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white md:w-64 md:border-r md:border-b-0">
      <div className="flex h-full flex-col p-4 sm:p-6">
        {/* Navigation Items */}
        <div className="space-y-1.5">
          <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
            Navigation
          </p>

          <button
            onClick={() => onNavigate('dashboard')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              currentView === 'dashboard'
                ? 'bg-slate-100 text-znitho'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            Admin Dashboard
          </button>

          <button
            onClick={() => onNavigate('create')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              currentView === 'create'
                ? 'bg-slate-100 text-znitho'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
            }`}
          >
            <PlusCircle className="h-5 w-5" />
            Create New Task
          </button>
        </div>

        {/* Task Share Link Generator list */}
        <div className="mt-8 flex-1">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
              Active Task Links
            </p>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
              {tasks.length}
            </span>
          </div>

          <div className="mt-3 max-h-[280px] space-y-2 overflow-y-auto pr-1 md:max-h-[calc(100vh-420px)]">
            {tasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center">
                <p className="text-xs text-slate-400">No active tasks created yet.</p>
              </div>
            ) : (
              tasks.map((task) => {
                const isActive = currentView === 'task-details' && selectedTaskId === task.id;
                return (
                  <div
                    key={task.id}
                    onClick={() => onNavigate('task-details', task.id)}
                    className={`group relative flex cursor-pointer items-center justify-between rounded-xl border p-3 transition-all hover:shadow-sm ${
                      isActive
                        ? 'border-znitho/40 bg-slate-50'
                        : 'border-slate-150 bg-white hover:border-slate-200'
                    }`}
                  >
                    <div className="min-w-0 pr-8">
                      <p className="truncate text-xs font-bold text-slate-700 group-hover:text-znitho">
                        {task.title}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
                        <span className="font-mono text-slate-500">{task.id}</span>
                        <span>•</span>
                        <span className="truncate max-w-[100px]">{task.employeeName}</span>
                      </div>
                    </div>

                    <div className="absolute right-2 flex items-center space-x-1">
                      {/* Copy link button */}
                      <button
                        onClick={(e) => copyToClipboard(e, task.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-150 bg-white text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
                        title="Copy Public Link"
                      >
                        {copiedTaskId === task.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Demo Environment Utility */}
        <div className="mt-auto pt-6 border-t border-slate-100">
          <button
            onClick={() => {
              if (window.confirm('Reset app storage back to initial mock data? This will overwrite your current changes.')) {
                onResetData();
              }
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50/30 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset Initial Demo Data
          </button>
          <p className="mt-2 text-center text-[10px] text-slate-400 font-semibold">
            Internal Use Only • LocalStorage Active
          </p>
        </div>
      </div>
    </aside>
  );
};
