"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, GitFork, CheckSquare, Settings, Activity, Play, ScrollText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/auth-context';

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const links = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/workflows', label: 'Workflows', icon: GitFork },
    { href: '/tasks', label: 'My Tasks', icon: CheckSquare },
    { href: '/tracking', label: 'Tracking', icon: Activity },
    { href: '/execute', label: 'Execute', icon: Play },
    { href: '/logs', label: 'System Logs', icon: ScrollText },
  ];

  if (user?.role === 'ADMIN') {
    links.push({ href: '/settings', label: 'Settings', icon: Settings });
  }

  return (
    <aside className="w-64 border-r border-slate-200/20 glass-dark flex flex-col h-full text-slate-300">
      <div className="h-16 flex items-center px-6 border-b border-slate-200/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            H
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Halleyx
          </span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/');
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                isActive 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-slate-400")} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-200/10">
        <div className="text-xs text-slate-500 text-center">
          Workflow Management v1.0
        </div>
      </div>
    </aside>
  );
}
