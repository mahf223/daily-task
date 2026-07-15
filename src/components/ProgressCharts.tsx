/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  Cell,
} from 'recharts';
import { Task, DailyReport } from '../types';

interface TaskProgressTimeChartProps {
  task: Task;
  reports: DailyReport[];
}

export const TaskProgressTimeChart: React.FC<TaskProgressTimeChartProps> = ({ task, reports }) => {
  // Extract reports corresponding to this task and sort them chronologically
  const taskReports = reports
    .filter((r) => r.taskId === task.id)
    .sort((a, b) => new Date(a.reportDate).getTime() - new Date(b.reportDate).getTime());

  // Generate dataset starting at 0% on task start date
  const chartData = [
    {
      date: new Date(task.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      progress: 0,
      description: 'Task Initiated',
    },
    ...taskReports.map((rep) => ({
      date: new Date(rep.reportDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      progress: rep.progress,
      description: rep.workDescription,
    })),
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h4 className="font-display text-sm font-bold text-slate-900">Progress Climb Over Time</h4>
        <p className="text-[11px] text-slate-400 font-semibold">Chronological employee check-in progress mapping</p>
      </div>

      <div className="mt-6 h-56 w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="date" 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={700}
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={10} 
              fontWeight={700}
              tickLine={false} 
              axisLine={false} 
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg max-w-xs">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{data.date}</p>
                      <p className="mt-1 text-sm font-extrabold text-znitho">Progress: {data.progress}%</p>
                      <p className="mt-1 text-[11px] text-slate-500 font-medium leading-relaxed truncate-2-lines">
                        {data.description}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="progress"
              stroke="#0284c7"
              strokeWidth={3}
              activeDot={{ r: 6, strokeWidth: 0, fill: '#0369a1' }}
              dot={{ stroke: '#0284c7', strokeWidth: 2, r: 4, fill: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface DashboardStatusChartProps {
  tasks: Task[];
}

export const DashboardStatusChart: React.FC<DashboardStatusChartProps> = ({ tasks }) => {
  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;

  const data = [
    { name: 'Pending', count: pending, color: '#f59e0b' },
    { name: 'In Progress', count: inProgress, color: '#2563eb' },
    { name: 'Completed', count: '#10b981' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between flex-1">
      <div>
        <h4 className="font-display text-sm font-bold text-slate-900">Task Allocation Volume</h4>
        <p className="text-[11px] text-slate-400 font-semibold">Total count breakdown by workflow status</p>
      </div>

      <div className="mt-6 h-56 w-full text-xs">
        {tasks.length === 0 ? (
          <div className="flex h-full items-center justify-center text-slate-400">
            <p className="font-semibold">No task distribution data available</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                stroke="#94a3b8" 
                fontSize={10} 
                fontWeight={700}
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={10} 
                fontWeight={700}
                tickLine={false} 
                axisLine={false} 
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(15, 23, 42, 0.03)' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                        <p className="text-xs font-bold text-slate-800">{data.name}</p>
                        <p className="mt-1 text-sm font-extrabold" style={{ color: data.color }}>
                          Tasks: {data.count}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend list */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs font-bold">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-md" style={{ backgroundColor: item.color }} />
            <span className="text-slate-500">{item.name} ({item.count})</span>
          </div>
        ))}
      </div>
    </div>
  );
};
