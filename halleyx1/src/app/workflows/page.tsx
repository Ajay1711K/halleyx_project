import { prisma } from '@/lib/db';
import Link from 'next/link';
import { GitFork, Play, Plus, Trash2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function WorkflowsList() {
  const workflows = await prisma.workflow.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="max-w-6xl mx-auto py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Workflows</h1>
          <p className="text-slate-500">Manage, execute, and track your automated business processes.</p>
        </div>
        <Link href="/workflows/designer" className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-primary/90 transition shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" /> Create Workflow
        </Link>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Workflow Name</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Description</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Created At</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {workflows.map((wf: any) => (
              <tr key={wf.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 flex items-center gap-3">
                  <div className="p-2 rounded bg-primary/10 text-primary">
                    <GitFork className="w-4 h-4" />
                  </div>
                  {wf.name}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {wf.description}
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(wf.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <Link href={`/execute?workflowId=${wf.id}`} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 rounded-lg text-sm font-medium transition">
                    <Play className="w-4 h-4" /> Execute
                  </Link>
                  <button className="p-1.5 text-slate-400 hover:text-rose-500 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            
            {workflows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                  No workflows found. Click 'Create Workflow' to design your first process!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
