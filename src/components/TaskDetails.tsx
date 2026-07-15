/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, AlertCircle, Clock, CheckCircle2, User, FileText, ArrowLeft, Download, Paperclip } from 'lucide-react';
import { Task, DailyReport } from '../types';
import { DailyReportForm } from './DailyReportForm';
import { TaskProgressTimeChart } from './ProgressCharts';

interface TaskDetailsProps {
  task: Task;
  reports: DailyReport[];
  onSubmitReport: (report: Omit<DailyReport, 'id' | 'taskId' | 'submittedAt'>) => void;
  onBackToDashboard?: () => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({
  task,
  reports,
  onSubmitReport,
  onBackToDashboard,
}) => {
  // Extract and sort reports for this task (newest first for the history list)
  const taskReports = reports
    .filter((r) => r.taskId === task.id)
    .sort((a, b) => new Date(b.reportDate).getTime() - new Date(a.reportDate).getTime());

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-50 text-red-700 ring-red-600/10';
      case 'Medium':
        return 'bg-amber-50 text-amber-800 ring-amber-600/10';
      default:
        return 'bg-slate-50 text-slate-600 ring-slate-600/10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 ring-emerald-600/15';
      case 'In Progress':
        return 'bg-sky-50 text-sky-700 ring-sky-600/15';
      default:
        return 'bg-amber-50 text-amber-700 ring-amber-600/15';
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="space-y-6">
      {/* Back button and title */}
      {onBackToDashboard && (
        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Admin Dashboard
        </button>
      )}

      {/* Hero Banner with Title and Metadata */}
      <div className="rounded-xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold tracking-wider uppercase text-znitho">
                {task.id}
              </span>
              <span className="text-slate-700">•</span>
              <span className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-[11px] font-bold ring-1 ring-inset ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
              <span className={`inline-flex items-center rounded-lg px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${getPriorityColor(task.priority)}`}>
                {task.priority} Priority
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {task.title}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-znitho" />
                Assignee: <strong className="text-white">{task.employeeName}</strong>
              </span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-500" />
                Start: <strong className="text-white">{formatDate(task.startDate)}</strong>
              </span>
              <span className="hidden md:inline text-slate-700">|</span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-400" />
                Deadline: <strong className="text-white">{formatDate(task.deadline)}</strong>
              </span>
            </div>
          </div>

          {/* Current Progress Wheel or Block */}
          <div className="shrink-0 flex items-center gap-4 rounded-lg bg-white/5 border border-white/10 p-4">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <svg className="absolute transform -rotate-90" width="56" height="56">
                <circle
                  className="text-white/10"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="transparent"
                  r="24"
                  cx="28"
                  cy="28"
                />
                <circle
                  className="text-znitho transition-all duration-500"
                  strokeWidth="4"
                  strokeDasharray={`${2 * Math.PI * 24}`}
                  strokeDashoffset={`${2 * Math.PI * 24 * (1 - task.progress / 100)}`}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="24"
                  cx="28"
                  cy="28"
                />
              </svg>
              <span className="text-sm font-extrabold tracking-tight">{task.progress}%</span>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400">Current Status</p>
              <p className="text-sm font-bold text-white mt-0.5">{task.status}</p>
            </div>
          </div>
        </div>

        {/* Task Description Detail */}
        <div className="mt-6 border-t border-white/10 pt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Deliverable Requirements</h3>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed font-semibold whitespace-pre-line">
            {task.description}
          </p>
        </div>
      </div>

      {/* Grid: Reporting Form & Charts */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Charts & Statistics */}
        <div className="space-y-6 lg:col-span-7">
          {/* Progress chart */}
          <TaskProgressTimeChart task={task} reports={reports} />

          {/* Quick Metrics */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                Reports Logged
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-slate-800">
                {taskReports.length}
              </p>
              <p className="mt-1 text-xs text-slate-400 font-semibold">Total daily check-ins recorded</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                Last Submission Date
              </span>
              <p className="mt-1 text-sm font-bold text-slate-800">
                {taskReports.length > 0
                  ? formatDate(taskReports[0].reportDate)
                  : 'No reports filed'}
              </p>
              <p className="mt-1.5 text-xs text-slate-400 font-semibold">Based on newest record</p>
            </div>
          </div>
        </div>

        {/* Right: Submission Form */}
        <div className="lg:col-span-5">
          <DailyReportForm
            taskId={task.id}
            currentProgress={task.progress}
            onSubmitReport={onSubmitReport}
          />
        </div>
      </div>

      {/* Bottom: Chronological History list */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">Task Submission History</h3>
          <p className="text-xs text-slate-400 font-semibold">Chronological list of all daily work reports filed by employee</p>
        </div>

        <div className="mt-6 space-y-4">
          {taskReports.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-semibold text-slate-500">No reports submitted yet.</p>
              <p className="text-xs text-slate-400 font-semibold">Use the form above to log your first daily work report.</p>
            </div>
          ) : (
            taskReports.map((report, idx) => {
              const fileLink = report.fileName ? '#' : undefined;
              return (
                <div
                  key={report.id}
                  className="relative rounded-xl border border-slate-100 bg-slate-50/30 p-5 transition hover:bg-slate-50/55"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 border border-slate-200 text-slate-600">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">
                          Report for {formatDate(report.reportDate)}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-semibold">
                          Submitted on {new Date(report.submittedAt).toLocaleDateString()} at{' '}
                          {new Date(report.submittedAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-400">Progress:</span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700 border border-slate-200">
                          {report.progress}%
                        </span>
                      </div>
                      
                      {report.progress === 100 && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-600/10">
                          <CheckCircle2 className="h-3 w-3" />
                          Final Deliverable
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-3">
                    {/* Work description */}
                    <div>
                      <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                        Today's Accomplishments
                      </span>
                      <p className="mt-1 text-sm text-slate-700 leading-relaxed font-semibold whitespace-pre-line">
                        {report.workDescription}
                      </p>
                    </div>

                    {/* Problems or notes */}
                    {report.problems && (
                      <div className="rounded-lg border border-red-100 bg-red-50/20 p-3">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-red-600">
                          Obstacles & Remarks
                        </span>
                        <p className="mt-1 text-xs text-slate-700 font-semibold leading-relaxed">
                          {report.problems}
                        </p>
                      </div>
                    )}

                    {/* Attached file download preview */}
                    {report.fileName && (
                      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-3 shadow-2xs max-w-md">
                        <div className="flex items-center space-x-2.5 min-w-0">
                          <Paperclip className="h-4 w-4 shrink-0 text-slate-400" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-700">
                              {report.fileName}
                            </p>
                            <p className="text-[10px] text-slate-400 font-semibold">{report.fileSize}</p>
                          </div>
                        </div>

                        <a
                          href={fileLink}
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`Downloading simulated file: ${report.fileName}`);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition"
                          title="Download File"
                        >
                          <Download className="h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
