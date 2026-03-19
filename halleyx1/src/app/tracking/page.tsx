"use client";

import { Activity, Play, CheckCircle2, AlertCircle } from 'lucide-react';

const activeProcesses = [
  { id: 'p1', name: 'New Hire Onboarding', user: 'Sarah Connor', status: 'In Progress', currentStep: 'IT Equipment Setup', progress: 45, type: 'bg-primary' },
  { id: 'p2', name: 'Quarterly Audit', user: 'System', status: 'Pending Approval', currentStep: 'Manager Review', progress: 80, type: 'bg-amber-500' },
  { id: 'p3', name: 'Cloud Provider Switching', user: 'DevOps Team', status: 'Blocked', currentStep: 'Security Clearance', progress: 30, type: 'bg-rose-500' },
  { id: 'p4', name: 'Marketing Campaign Launch', user: 'Alice', status: 'Completed', currentStep: 'Done', progress: 100, type: 'bg-emerald-500' },
];

export default function TrackingPage() {
  return (
    <div className="h-full flex flex-col animate-fade-in pb-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Process Tracking</h1>
          <p className="text-slate-500 dark:text-slate-400">Monitor active workflow executions and identify bottlenecks.</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-600 transition shadow-lg shadow-emerald-500/20">
          <Play className="w-4 h-4 fill-current" /> Execute Process
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {['All', 'In Progress', 'Pending Approval', 'Blocked'].map((status, i) => (
          <div key={status} className={`glass-card p-4 text-center cursor-pointer transition-colors ${i === 0 ? 'border-primary/50 bg-primary/5' : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}>
            <span className="font-medium">{status}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeProcesses.map(proc => (
          <div key={proc.id} className="glass-card p-6 border-l-4" style={{ borderLeftColor: `var(--${proc.type.split('-')[1]})` }}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{proc.name}</h3>
                <p className="text-sm text-slate-500">Initiated by {proc.user}</p>
              </div>
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-full items-center gap-1 flex
                ${proc.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 
                  proc.status === 'Blocked' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400' : 
                  proc.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 
                  'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400'}`}
              >
                {proc.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : 
                 proc.status === 'Blocked' ? <AlertCircle className="w-3 h-3" /> : 
                 <Activity className="w-3 h-3" />}
                {proc.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Current Step: <strong className="text-slate-700 dark:text-slate-200">{proc.currentStep}</strong></span>
                <span className="font-medium">{proc.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div className={`h-2.5 rounded-full ${proc.type} transition-all duration-1000`} style={{ width: `${proc.progress}%` }}></div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                View Details
              </button>
              {proc.status === 'Blocked' && (
                <button className="px-4 py-2 bg-rose-500 text-white rounded-lg text-sm font-medium hover:bg-rose-600 transition shadow-sm">
                  Resolve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
