"use client";

import { useAuth } from '@/lib/auth-context';
import { Settings2, Shield, Users, Database } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuth();

  if (user?.role !== 'ADMIN') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-fade-in pb-20">
        <Shield className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-700" />
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Access Restricted</h2>
        <p>The System Settings page is accessible to Administrators only.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">System Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Configure global workflow rules, user permissions, and Halleyx integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-1 space-y-2">
          {['General', 'User Management', 'Roles & Permissions', 'Database Metrics'].map((tab, i) => (
            <button key={i} className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${i === 0 ? 'bg-primary/10 text-primary' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 glass-card p-6 min-h-[400px]">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <Settings2 className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">General configuration</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Company Name</label>
              <input 
                type="text" 
                defaultValue="Halleyx"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Default Workflow Engine Timeout (ms)</label>
              <input 
                type="number" 
                defaultValue={5000}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
              />
              <p className="text-xs text-slate-500 mt-2">Maximum time allowed for a dynamic rule function to evaluate before aborting.</p>
            </div>

            <div className="pt-4 flex justify-end">
              <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition shadow-lg shadow-primary/20">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
