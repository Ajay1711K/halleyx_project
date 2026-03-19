"use client";

import { WorkflowBuilder } from "@/components/workflow/WorkflowBuilder";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WorkflowDesignerPage() {
  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/workflows" className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Design New Workflow</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Map out your business rules naturally.</p>
        </div>
      </div>

      <div className="flex-1 min-h-[600px] mb-4">
        <WorkflowBuilder />
      </div>
    </div>
  );
}
