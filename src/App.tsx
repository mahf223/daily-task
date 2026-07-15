/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardCards } from './components/DashboardCards';
import { TaskTable } from './components/TaskTable';
import { CreateTaskForm } from './components/CreateTaskForm';
import { TaskDetails } from './components/TaskDetails';
import { DashboardStatusChart } from './components/ProgressCharts';
import { Task, DailyReport, ViewType } from './types';
import { INITIAL_TASKS, INITIAL_REPORTS } from './data/mockData';
import { Info, Globe, Copy, Check, ShieldAlert, ArrowRight, ArrowLeft } from 'lucide-react';

export default function App() {
  // Load tasks and reports with lazy initializer
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('znitho_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [reports, setReports] = useState<DailyReport[]>(() => {
    const saved = localStorage.getItem('znitho_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  // Routing State
  const [view, setView] = useState<ViewType>('dashboard');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [addressBarValue, setAddressBarValue] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('znitho_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('znitho_reports', JSON.stringify(reports));
  }, [reports]);

  // Synchronize view state with window.location.hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/task/')) {
        const id = hash.replace('#/task/', '');
        setView('task-details');
        setSelectedTaskId(id);
      } else if (hash === '#/create') {
        setView('create');
        setSelectedTaskId(null);
      } else {
        setView('dashboard');
        setSelectedTaskId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Trigger on load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update address bar representation dynamically
  useEffect(() => {
    const origin = window.location.origin;
    if (view === 'task-details' && selectedTaskId) {
      setAddressBarValue(`${origin}/#/task/${selectedTaskId}`);
    } else if (view === 'create') {
      setAddressBarValue(`${origin}/#/create`);
    } else {
      setAddressBarValue(`${origin}/#/`);
    }
  }, [view, selectedTaskId]);

  const navigateTo = (newView: ViewType, taskId: string | null = null) => {
    if (newView === 'task-details' && taskId) {
      window.location.hash = `#/task/${taskId}`;
    } else if (newView === 'create') {
      window.location.hash = `#/create`;
    } else {
      window.location.hash = `#/`;
    }
  };

  const handleAddTask = (taskData: Omit<Task, 'id' | 'progress' | 'status' | 'createdAt' | 'lastUpdated'>) => {
    // Generate sequential Task ID (e.g., task-105)
    const numericIds = tasks
      .map((t) => parseInt(t.id.replace('task-', ''), 10))
      .filter((n) => !isNaN(n));
    const nextNum = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 101;
    const newId = `task-${nextNum}`;

    const newTask: Task = {
      ...taskData,
      id: newId,
      progress: 0,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    setReports((prev) => prev.filter((r) => r.taskId !== taskId));
    if (selectedTaskId === taskId) {
      navigateTo('dashboard');
    }
  };

  const handleAddReport = (reportData: Omit<DailyReport, 'id' | 'taskId' | 'submittedAt'>) => {
    if (!selectedTaskId) return;

    const newReport: DailyReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      taskId: selectedTaskId,
      submittedAt: new Date().toISOString(),
    };

    setReports((prev) => [newReport, ...prev]);

    // Update matching Task progress & calculate status: 0% = Pending, 1-99% = In Progress, 100% = Completed
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === selectedTaskId) {
          const newProgress = Number(reportData.progress);
          let newStatus: Task['status'] = 'In Progress';
          if (newProgress === 0) newStatus = 'Pending';
          if (newProgress === 100) newStatus = 'Completed';

          return {
            ...task,
            progress: newProgress,
            status: newStatus,
            lastUpdated: new Date().toISOString(),
          };
        }
        return task;
      })
    );
  };

  const handleResetData = () => {
    localStorage.removeItem('znitho_tasks');
    localStorage.removeItem('znitho_reports');
    setTasks(INITIAL_TASKS);
    setReports(INITIAL_REPORTS);
    navigateTo('dashboard');
  };

  const copyAddressBar = () => {
    navigator.clipboard.writeText(addressBarValue).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  // Find currently selected task for Employee View
  const selectedTask = tasks.find((t) => t.id === selectedTaskId);

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-800 antialiased flex flex-col">
      
      {/* 🖥️ Simulated Secure Internal Network Browser Address Bar & Info Banner */}
      <div className="bg-slate-950 border-b border-slate-800 text-white py-2.5 px-4 shadow-sm text-xs">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-2">
          {/* Simulation metadata */}
          <div className="flex items-center space-x-2 min-w-0">
            <span className="flex h-5 items-center justify-center rounded bg-znitho/20 text-znitho px-1.5 font-bold uppercase text-[9px] tracking-wider shrink-0">
              Simulation Env
            </span>
            <p className="truncate text-slate-300 font-semibold text-[11px]">
              {view === 'task-details' ? (
                <span>
                  Viewing <strong>Employee Portal</strong>. Copy link to test or go back to Dashboard.
                </span>
              ) : (
                <span>
                  Viewing <strong>Admin Panel</strong>. Create tasks and send generated links to employees.
                </span>
              )}
            </p>
          </div>

          {/* Realistic Address Bar Input */}
          <div className="flex items-center space-x-1 bg-slate-900 border border-slate-850 rounded-lg px-2.5 py-1.5 w-full md:w-96 shrink-0">
            <Globe className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <input
              type="text"
              readOnly
              value={addressBarValue}
              className="bg-transparent text-slate-300 font-mono text-[10px] w-full border-none outline-none focus:ring-0"
            />
            <button
              onClick={copyAddressBar}
              className="text-slate-400 hover:text-white transition"
              title="Copy URL"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header / Navbar */}
      <Navbar
        currentView={view}
        selectedTaskId={selectedTaskId}
        onNavigate={navigateTo}
      />

      {/* Main Content Layout */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row">
        
        {/* Render Sidebar on Admin views (dashboard / create-task) or keep it toggleable */}
        <Sidebar
          tasks={tasks}
          currentView={view}
          selectedTaskId={selectedTaskId}
          onNavigate={navigateTo}
          onResetData={handleResetData}
        />

        {/* Dynamic Panel Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {view === 'dashboard' && (
            <div className="space-y-6">
              {/* Header segment with CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Performance Dashboard
                  </h2>
                  <p className="text-sm text-slate-400 font-semibold">
                    Monitor company-wide deliverable status and worker submissions
                  </p>
                </div>

                <button
                  onClick={() => navigateTo('create')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-znitho px-5 py-3 text-sm font-bold text-white shadow-md shadow-znitho/15 transition hover:bg-znitho-hover"
                >
                  Create New Task
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Statistical Cards Row */}
              <DashboardCards tasks={tasks} reports={reports} />

              {/* Status Allocations and Quick Info */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  {/* Core tasks list table */}
                  <TaskTable
                    tasks={tasks}
                    onViewTask={(id) => navigateTo('task-details', id)}
                    onDeleteTask={handleDeleteTask}
                  />
                </div>
                
                <div className="lg:col-span-4 flex flex-col">
                  {/* Status Allocation Graph */}
                  <DashboardStatusChart tasks={tasks} />
                </div>
              </div>
            </div>
          )}

          {view === 'create' && (
            <CreateTaskForm
              onAddTask={handleAddTask}
              onNavigate={navigateTo}
            />
          )}

          {view === 'task-details' && (
            selectedTask ? (
              <TaskDetails
                task={selectedTask}
                reports={reports}
                onSubmitReport={handleAddReport}
                onBackToDashboard={() => navigateTo('dashboard')}
              />
            ) : (
              <div className="rounded-xl border border-dashed border-red-200 bg-red-50/20 py-16 text-center max-w-2xl mx-auto">
                <ShieldAlert className="mx-auto h-12 w-12 text-red-500" />
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">Task Portal Not Found</h3>
                <p className="mt-2 text-sm text-slate-500 font-semibold">
                  The specified Task ID (<strong className="font-mono">{selectedTaskId}</strong>) does not exist in local database.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => navigateTo('dashboard')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-900"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Admin Dashboard
                  </button>
                </div>
              </div>
            )
          )}
        </main>
      </div>

      {/* Sticky Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-400">
        <p className="font-bold">
          Znitho Daily Task Report © {new Date().getFullYear()} • Secure Portal v1.2.0 • Company Confidential
        </p>
      </footer>
    </div>
  );
}
