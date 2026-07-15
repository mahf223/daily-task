/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClipboardList, Clock, Loader2, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { Task, DailyReport } from '../types';

interface DashboardCardsProps {
  tasks: Task[];
  reports: DailyReport[];
}

export const DashboardCards: React.FC<DashboardCardsProps> = ({ tasks, reports }) => {
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalReports = reports.length;

  const stats = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      icon: ClipboardList,
      color: 'text-slate-600',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-200',
      description: 'Total active tasks in company',
    },
    {
      title: 'Pending Tasks',
      value: pendingTasks,
      icon: Clock,
      color: 'text-amber-500',
      bgColor: 'bg-amber-50/50',
      borderColor: 'border-slate-200',
      description: 'Tasks at 0% progress',
    },
    {
      title: 'In Progress Tasks',
      value: inProgressTasks,
      icon: Loader2,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50/50',
      borderColor: 'border-slate-200',
      description: 'Active development / 1-99%',
    },
    {
      title: 'Completed Tasks',
      value: completedTasks,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50/50',
      borderColor: 'border-slate-200',
      description: 'Tasks finalized at 100%',
    },
    {
      title: 'Reports Submitted',
      value: totalReports,
      icon: FileSpreadsheet,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-50/50',
      borderColor: 'border-slate-200',
      description: 'Chronological daily submissions',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className={`relative overflow-hidden rounded-xl border ${stat.borderColor} bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {stat.title}
              </span>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor} ${stat.color}`}>
                <Icon className={`h-5 w-5 ${stat.title === 'In Progress Tasks' ? 'animate-spin-slow' : ''}`} />
              </div>
            </div>
            
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </span>
              <span className="text-xs font-bold text-slate-400">
                {stat.value === 1 ? 'item' : 'items'}
              </span>
            </div>

            <p className="mt-2 text-xs font-semibold text-slate-500">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};
