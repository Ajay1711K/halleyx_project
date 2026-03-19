"use client";

import { useState } from 'react';
import { Play, ArrowRight, Loader2 } from 'lucide-react';

export default function ExecutePage() {
  const [amount, setAmount] = useState('200');
  const [priority, setPriority] = useState('High');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRun = async () => {
    setLoading(true);
    // Simulate an API call to the execute endpoint we built
    // In a real app, this posts to /api/workflows/execute
    setTimeout(() => {
      setResult({
        instanceId: 'inst_123',
        status: Number(amount) > 1000 ? 'PAUSED' : 'COMPLETED',
        logs: [
          { step: 'Start Workflow', decision: 'Moved to step 2 (Default)' },
          { step: 'Review Request', decision: Number(amount) > 1000 ? 'Moved to step 4 (Rule: amount > 1000)' : 'Moved to step 3 (Rule: amount <= 1000)' },
          { step: Number(amount) > 1000 ? 'Manager Approval' : 'Auto Approve', decision: Number(amount) > 1000 ? 'Waiting for Manager Input' : 'Finished Process' }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 animate-fade-in">
      <h1 className="text-3xl font-bold mb-2">Execute Workflow</h1>
      <p className="text-slate-500 mb-8">Pass input data into the rule engine to test dynamic path executions.</p>

      <div className="glass-card p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4 text-primary">Input Data Form</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Amount</label>
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Priority</label>
            <select 
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>
        <button 
          onClick={handleRun}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-[10px] hover:bg-primary/90 transition shadow-lg shadow-primary/25 w-full justify-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
          Run Workflow Execution
        </button>
      </div>

      {result && (
        <div className="glass-card p-6 border-l-4 border-l-emerald-500 animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Execution Result</h2>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${result.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              Status: {result.status}
            </span>
          </div>

          <div className="space-y-4">
            {result.logs.map((log: any, i: number) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  {i < result.logs.length - 1 && <div className="w-[2px] h-full bg-slate-200 dark:bg-slate-800 my-1"></div>}
                </div>
                <div className="pb-6">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">{log.step}</h3>
                  <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                    <ArrowRight className="w-3 h-3 text-primary" /> {log.decision}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
