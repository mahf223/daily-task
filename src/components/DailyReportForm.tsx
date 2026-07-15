/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { ClipboardList, Calendar, FileSpreadsheet, Upload, X, Check, HelpCircle, AlertCircle } from 'lucide-react';
import { DailyReport } from '../types';

interface DailyReportFormProps {
  taskId: string;
  currentProgress: number;
  onSubmitReport: (report: Omit<DailyReport, 'id' | 'taskId' | 'submittedAt'>) => void;
}

export const DailyReportForm: React.FC<DailyReportFormProps> = ({
  taskId,
  currentProgress,
  onSubmitReport,
}) => {
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);
  const [workDescription, setWorkDescription] = useState('');
  const [progress, setProgress] = useState(currentProgress);
  const [problems, setProblems] = useState('');
  
  // File Upload State
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      attachFileData(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      attachFileData(file);
    }
  };

  const attachFileData = (file: File) => {
    // Format file size
    const sizeInMB = file.size / (1024 * 1024);
    const sizeStr = sizeInMB < 0.1 
      ? `${(file.size / 1024).toFixed(1)} KB` 
      : `${sizeInMB.toFixed(1)} MB`;

    setAttachedFile({
      name: file.name,
      size: sizeStr,
    });
  };

  const removeFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workDescription.trim()) {
      alert('Please fill in Today\'s Work description.');
      return;
    }

    onSubmitReport({
      reportDate,
      workDescription: workDescription.trim(),
      progress: Number(progress),
      problems: problems.trim() ? problems.trim() : undefined,
      fileName: attachedFile?.name,
      fileSize: attachedFile?.size,
    });

    // Reset Form
    setWorkDescription('');
    setProblems('');
    setAttachedFile(null);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 border border-slate-200 text-znitho">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Submit Daily Report</h3>
            <p className="text-[11px] text-slate-400 font-semibold">Log today's deliverables and update task status</p>
          </div>
        </div>

        {formSubmitted && (
          <span className="flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/10">
            <Check className="h-3.5 w-3.5" />
            Report Logged!
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        {/* Date and Progress */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Report Date
            </label>
            <div className="relative mt-1.5">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                type="date"
                required
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs font-bold text-slate-700 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Progress Percentage
              </label>
              <span className="text-xs font-bold text-znitho bg-slate-100 rounded-full px-2 py-0.5 border border-slate-200">
                {progress}%
              </span>
            </div>
            
            {/* Range slider with status highlights */}
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-100 accent-znitho"
              />
              <input
                type="number"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => {
                  const val = Math.min(100, Math.max(0, Number(e.target.value)));
                  setProgress(val);
                }}
                className="w-14 rounded-lg border border-slate-200 bg-slate-50 py-1 text-center text-xs font-bold text-slate-700 focus:bg-white focus:outline-none"
              />
            </div>
            {/* Status auto helper text */}
            <p className="mt-1.5 text-[10px] font-bold text-slate-400 text-right">
              Auto Status:{' '}
              <span className="font-bold text-slate-600">
                {progress === 0 ? 'Pending' : progress === 100 ? 'Completed' : 'In Progress'}
              </span>
            </p>
          </div>
        </div>

        {/* Today's Work Description */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Today's Work Completed <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            rows={3}
            placeholder="What deliverables did you accomplish today? Be specific..."
            value={workDescription}
            onChange={(e) => setWorkDescription(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-bold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
          />
        </div>

        {/* Problems or Notes */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Problems or Notes <span className="text-slate-400">(Optional)</span>
          </label>
          <textarea
            rows={2}
            placeholder="Are there any blockers, pending dependencies, or special remarks?"
            value={problems}
            onChange={(e) => setProblems(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-bold placeholder-slate-400 outline-none transition focus:border-znitho focus:bg-white focus:ring-2 focus:ring-znitho/10"
          />
        </div>

        {/* File Upload Component */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Uploaded Deliverable File <span className="text-slate-400">(Optional)</span>
          </label>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          {!attachedFile ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-2 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-4 text-center transition-all ${
                isDragging
                  ? 'border-znitho bg-slate-50 text-znitho'
                  : 'border-slate-200 bg-slate-50/40 hover:bg-slate-50'
              }`}
            >
              <Upload className={`h-6 w-6 ${isDragging ? 'text-znitho' : 'text-slate-400'}`} />
              <p className="mt-1 text-xs font-bold text-slate-700">
                Drag & drop report files here, or <span className="text-znitho font-bold">browse</span>
              </p>
              <p className="mt-0.5 text-[9px] text-slate-400 font-semibold">
                PDF, ZIP, DOCX, PNG, or Figma Handoff (Max 25MB)
              </p>
            </div>
          ) : (
            <div className="mt-2 flex items-center justify-between rounded-lg border border-emerald-150 bg-emerald-50/30 p-3">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Check className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-800">
                    {attachedFile.name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-semibold">{attachedFile.size}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="flex h-7 w-7 items-center justify-center rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-znitho py-3 text-xs font-bold text-white shadow-md shadow-znitho/15 transition hover:bg-znitho-hover active:scale-[0.99]"
        >
          Submit Daily Report
        </button>
      </form>
    </div>
  );
};
