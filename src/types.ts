/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Priority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string; // e.g., "task-001"
  employeeName: string;
  title: string;
  description: string;
  startDate: string;
  deadline: string;
  priority: Priority;
  progress: number; // 0 - 100
  status: TaskStatus;
  createdAt: string;
  lastUpdated: string;
}

export interface DailyReport {
  id: string;
  taskId: string;
  reportDate: string;
  workDescription: string;
  progress: number;
  problems?: string;
  fileName?: string;
  fileSize?: string;
  submittedAt: string;
}

export interface AppState {
  tasks: Task[];
  reports: DailyReport[];
}

export type ViewType = 'dashboard' | 'create' | 'task-details';

export interface RouteState {
  view: ViewType;
  selectedTaskId: string | null;
}
