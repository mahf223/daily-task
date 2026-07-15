/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Eye, Filter, ArrowUpRight, Copy, Check, Calendar, AlertCircle } from 'lucide-react';
import { Task, TaskStatus } from '../types';

interface TaskTableProps {
  tasks: Task[];
  onViewTask: (taskId: string) => void;
  onDeleteTask?: (taskId: string) => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({ tasks, onViewTask, onDeleteTask }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [copiedTaskId, setCopiedTaskId] = useState<string | null>(null);

  // Filter tasks based on Search Term and Status Filter
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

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

  const getStatusColor = (status: TaskStatus) => {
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

  const copyTaskLink = (e: React.MouseEvent, taskId: string) => {
    e.stopPropagation();
    const link = `${window.location.origin}/#/task/${taskId}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopiedTaskId(taskId);
      setTimeout(() => setCopiedTaskId(null), 2000);
    });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Table Filters & Header Actions */}
      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">Task Registry</h2>
          <p className="text-xs text-slate-400 font-semibold">Manage daily deliverables and copy employee report portals</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search employee or task..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs font-semibold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
            />
          </div>

          {/* Status Filter pill */}
          <div className="flex rounded-xl bg-slate-100 p-0.5">
            {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  statusFilter === status
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-500 hover:text-slate-950'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider uppercase text-slate-400">
              <th className="py-4 px-6">Task ID / Employee</th>
              <th className="py-4 px-4">Task Details</th>
              <th className="py-4 px-4 text-center">Priority</th>
              <th className="py-4 px-4">Progress</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-4">Last Updated</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <AlertCircle className="h-8 w-8 text-slate-300" />
                    <p className="mt-2 text-sm font-semibold">No tasks found matching current filters.</p>
                    <p className="text-xs text-slate-400 font-semibold">Try modifying your query or status selection.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredTasks.map((task) => {
                const updatedTime = new Date(task.lastUpdated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                return (
                  <tr key={task.id} className="hover:bg-slate-50/50 group transition-all">
                    {/* Employee Profile and Task ID */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 border border-slate-200 w-9 h-9 font-display text-sm font-extrabold text-slate-700">
                          {task.employeeName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{task.employeeName}</p>
                          <span className="font-mono text-[10px] font-bold text-slate-400">
                            {task.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Task Title and Deadline */}
                    <td className="py-4 px-4">
                      <div className="max-w-[240px] md:max-w-[320px]">
                        <p className="text-sm font-bold text-slate-800 group-hover:text-znitho transition duration-150 truncate">
                          {task.title}
                        </p>
                        <span className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <Calendar className="h-3 w-3" />
                          Due {formatDate(task.deadline)}
                        </span>
                      </div>
                    </td>

                    {/* Priority Badge */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-lg px-2 py-1 text-xs font-bold ring-1 ring-inset ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>

                    {/* Progress Bar */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3 w-32">
                        <div className="relative h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="absolute top-0 bottom-0 left-0 rounded-full bg-znitho transition-all duration-500"
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-700 w-8">{task.progress}%</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </td>

                    {/* Last Updated */}
                    <td className="py-4 px-4 text-xs font-semibold text-slate-500 whitespace-nowrap">
                      {updatedTime}
                    </td>

                    {/* Actions Column */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {/* Quick link copying badge */}
                        <button
                          onClick={(e) => copyTaskLink(e, task.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-150 bg-white text-slate-400 hover:text-znitho hover:border-znitho/30 transition shadow-sm"
                          title="Copy Public Link"
                        >
                          {copiedTaskId === task.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>

                        <button
                          onClick={() => onViewTask(task.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-950"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Link
                        </button>

                        {onDeleteTask && (
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete task "${task.title}"?`)) {
                                onDeleteTask(task.id);
                              }
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 bg-white text-red-400 hover:text-red-600 hover:bg-red-50 transition shadow-sm"
                            title="Delete Task"
                          >
                            <span className="text-sm font-semibold">×</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
