"use client";

import { useAuth } from '@/lib/auth-context';
import { Check, X, Clock, AlertCircle } from 'lucide-react';
import { useState } from 'react';

type TaskStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

interface MockTask {
  id: string;
  workflowName: string;
  nodeName: string;
  requester: string;
  amount?: number;
  status: TaskStatus;
  createdAt: string;
}

const mockTasks: MockTask[] = [
  { id: 't1', workflowName: 'Purchase Order Approval', nodeName: 'Review Request', requester: 'Alice (Employee)', amount: 1250.00, status: 'PENDING', createdAt: '2h ago' },
  { id: 't2', workflowName: 'Software License Request', nodeName: 'Manager Approval', requester: 'David (IT)', status: 'PENDING', createdAt: '5h ago' },
  { id: 't3', workflowName: 'Expense Reimbursement', nodeName: 'Finance Review', requester: 'Alice (Employee)', amount: 45.50, status: 'APPROVED', createdAt: '1d ago' },
];

export default function TasksPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<MockTask[]>(mockTasks);

  const handleAction = (id: string, newStatus: TaskStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const pendingTasks = tasks.filter(t => t.status === 'PENDING');
  const completedTasks = tasks.filter(t => t.status !== 'PENDING');

  if (user?.role === 'USER') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-fade-in pb-20">
        <AlertCircle className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-700" />
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">No Approvals Needed</h2>
        <p>Switch to a Manager role to view pending tasks and approvals.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Tasks</h1>
        <p className="text-slate-500 dark:text-slate-400">Review and action pending approvals assigned to you.</p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" /> Pending Actions ({pendingTasks.length})
          </h2>
          <div className="space-y-4">
            {pendingTasks.map(task => (
              <div key={task.id} className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-amber-500">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">{task.workflowName}</span>
                    <span className="text-xs text-slate-400">{task.createdAt}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{task.nodeName}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Requested by <span className="font-medium text-slate-700 dark:text-slate-300">{task.requester}</span>
                    {task.amount && ` • Amount: $${task.amount.toFixed(2)}`}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button 
                    onClick={() => handleAction(task.id, 'REJECTED')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 transition-colors"
                  >
                    <X className="w-4 h-4" /> Reject
                  </button>
                  <button 
                    onClick={() => handleAction(task.id, 'APPROVED')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-white bg-emerald-500 hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20"
                  >
                    <Check className="w-4 h-4" /> Approve
                  </button>
                </div>
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <div className="p-8 text-center glass-card text-slate-500">
                You're all caught up!
              </div>
            )}
          </div>
        </div>

        <div>
           <h2 className="text-lg font-semibold mb-4 mt-8 opacity-60">Recently Completed</h2>
           <div className="space-y-3 opacity-70">
            {completedTasks.map(task => (
               <div key={task.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
                 <div>
                   <h3 className="font-medium">{task.workflowName} - {task.nodeName}</h3>
                   <p className="text-xs text-slate-500 mt-0.5">Requested by {task.requester}</p>
                 </div>
                 <span className={`text-sm font-medium ${task.status === 'APPROVED' ? 'text-emerald-500' : 'text-rose-500'}`}>
                   {task.status}
                 </span>
               </div>
            ))}
           </div>
        </div>
      </div>
    </div>
  );
}
