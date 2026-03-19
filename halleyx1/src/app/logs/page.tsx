import { prisma } from '@/lib/db';
import { Activity } from 'lucide-react';

// Force dynamic rendering since we read from DB
export const dynamic = 'force-dynamic';

export default async function LogsPage() {
  const logs = await prisma.executionLog.findMany({
    orderBy: { createdAt: 'desc' },
    include: { instance: true },
    take: 50
  });

  return (
    <div className="max-w-5xl mx-auto py-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <Activity className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Logs</h1>
          <p className="text-slate-500">Real-time audit trail of workflow steps and rule evaluations.</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Time</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Instance ID</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Step Name</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Rules Evaluated</th>
              <th className="px-6 py-4 font-semibold text-sm text-slate-500">Decision Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {logs.map((log: any) => (
              <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {log.instanceId.slice(0, 8)}...
                </td>
                <td className="px-6 py-4 text-sm font-medium text-primary">
                  {log.stepName}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono">
                    {log.rulesChecked || "N/A"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  {log.decision}
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                  No execution logs recorded yet. Run a workflow to populate.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
