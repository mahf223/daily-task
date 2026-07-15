/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PlusCircle, Calendar, Sparkles, Check, Copy, ArrowLeft, ArrowRight, User } from 'lucide-react';
import { Task, Priority } from '../types';

interface CreateTaskFormProps {
  onAddTask: (task: Omit<Task, 'id' | 'progress' | 'status' | 'createdAt' | 'lastUpdated'>) => Task;
  onNavigate: (view: 'dashboard' | 'create' | 'task-details', taskId?: string | null) => void;
}

export const CreateTaskForm: React.FC<CreateTaskFormProps> = ({ onAddTask, onNavigate }) => {
  // Setup nice initial dates
  const today = new Date().toISOString().split('T')[0];
  const nextWeekDate = new Date();
  nextWeekDate.setDate(nextWeekDate.getDate() + 7);
  const nextWeek = nextWeekDate.toISOString().split('T')[0];

  const [employeeName, setEmployeeName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [deadline, setDeadline] = useState(nextWeek);
  const [priority, setPriority] = useState<Priority>('Medium');

  const [createdTask, setCreatedTask] = useState<Task | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeName.trim() || !title.trim() || !description.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    const newTask = onAddTask({
      employeeName: employeeName.trim(),
      title: title.trim(),
      description: description.trim(),
      startDate,
      deadline,
      priority,
    });

    setCreatedTask(newTask);
  };

  const copyLink = () => {
    if (!createdTask) return;
    const link = `${window.location.origin}/#/task/${createdTask.id}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleResetForm = () => {
    setEmployeeName('');
    setTitle('');
    setDescription('');
    setStartDate(today);
    setDeadline(nextWeek);
    setPriority('Medium');
    setCreatedTask(null);
  };

  if (createdTask) {
    const taskLink = `${window.location.origin}/#/task/${createdTask.id}`;
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 text-znitho border border-slate-200">
            <Sparkles className="h-7 w-7" />
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">Task Successfully Created!</h2>
          <p className="mt-2 text-sm text-slate-500 font-semibold max-w-md">
            The task has been indexed as <span className="font-mono font-bold text-slate-700">{createdTask.id}</span>. Send this portal URL to <strong className="text-slate-900">{createdTask.employeeName}</strong> so they can submit daily reports.
          </p>

          {/* Shareable Link Box */}
          <div className="mt-6 w-full rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="block text-left text-[10px] font-bold tracking-wider uppercase text-slate-400">
              Public Portal Link
            </label>
            <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
              <span className="truncate font-mono text-xs text-slate-600 text-left select-all">
                {taskLink}
              </span>
              <button
                onClick={copyLink}
                className={`shrink-0 flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold shadow-sm transition-all ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-znitho text-white hover:bg-znitho-hover'
                }`}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>

          <div className="mt-8 flex w-full flex-col sm:flex-row gap-3">
            <button
              onClick={handleResetForm}
              className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
            >
              Create Another Task
            </button>
            
            <button
              onClick={() => onNavigate('task-details', createdTask.id)}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-znitho py-3 text-sm font-bold text-white shadow-md shadow-znitho/15 transition hover:bg-znitho-hover"
            >
              Open Employee Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-znitho border border-slate-200">
          <PlusCircle className="h-5.5 w-5.5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Assign New Deliverable</h2>
          <p className="text-xs text-slate-400 font-semibold">Draft requirements and generate an employee-facing report portal</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Core details */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Employee Name <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                required
                placeholder="e.g. Sarah Jenkins"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-bold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Design Marketing Landing Page"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 py-3 px-4 text-sm font-bold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
            />
          </div>
        </div>

        {/* Task description */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            Task Description <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            rows={4}
            placeholder="Outline task deliverables, reference links, and scope requirements here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-bold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
          />
        </div>

        {/* Dates & Priority */}
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Start Date
            </label>
            <div className="relative mt-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Deadline
            </label>
            <div className="relative mt-2">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Priority
            </label>
            <div className="mt-2 flex gap-2">
              {(['Low', 'Medium', 'High'] as Priority[]).map((p) => {
                const colors = {
                  Low: 'border-slate-200 text-slate-600 hover:bg-slate-50 active:bg-slate-100',
                  Medium: 'border-amber-200 text-amber-600 hover:bg-amber-50 active:bg-amber-100',
                  High: 'border-red-200 text-red-600 hover:bg-red-50 active:bg-red-100',
                };
                const activeColors = {
                  Low: 'border-slate-500 bg-slate-500 text-white',
                  Medium: 'border-amber-500 bg-amber-500 text-white',
                  High: 'border-red-500 bg-red-500 text-white',
                };

                const isSelected = priority === p;

                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 rounded-lg border py-3 text-xs font-bold transition-all ${
                      isSelected ? activeColors[p] : colors[p]
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Form buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-3 px-6 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Cancel
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-znitho py-3 px-8 text-sm font-bold text-white shadow-md shadow-znitho/20 transition hover:bg-znitho-hover"
          >
            Create Task & Generate Link
          </button>
        </div>
      </form>
    </div>
  );
};
