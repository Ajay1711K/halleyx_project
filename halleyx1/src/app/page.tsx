"use client"

import { useAuth } from '@/lib/auth-context';
import { GitFork, CheckSquare, Clock, AlertTriangle, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  if (user?.role === 'USER') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-fade-in pb-20">
        <AlertCircle className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-700" />
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Access Denied</h2>
        <p>The Analytics Dashboard is restricted to Manager and Admin roles only.</p>
      </div>
    );
  }

  const stats = [
    { title: 'Active Workflows', value: '12', icon: GitFork, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Pending Approvals', value: user?.role === 'MANAGER' ? '5' : '1', icon: CheckSquare, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Avg Completion Time', value: '2.4 days', icon: Clock, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Failed Executions', value: '0', icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, {user?.name.split(' ')[0]}</h1>
        <p className="text-slate-500 dark:text-slate-400">Here is what is happening with your workflows today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-card p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</span>
                <span className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recent Workflow Activity</h2>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 transition-colors hover:border-primary/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">Purchase Order Approval #{1040 + i}</h3>
                    <p className="text-sm text-slate-500">Approved by John Manager</p>
                  </div>
                </div>
                <span className="text-sm text-slate-400">{i + 1}h ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full relative group overflow-hidden rounded-xl p-[1px]">
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-70 group-hover:opacity-100 transition-opacity"></span>
              <div className="relative bg-white dark:bg-slate-950 px-4 py-3 rounded-[10px] flex items-center justify-center font-medium text-primary hover:bg-transparent hover:text-white transition-colors">
                Create New Workflow
              </div>
            </button>
            <button className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
              View Analytics
            </button>
            <button className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
              Manage Rules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
