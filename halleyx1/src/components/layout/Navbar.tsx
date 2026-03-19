"use client"

import { useAuth } from '@/lib/auth-context';
import { Bell, UserCircle } from 'lucide-react';

export function Navbar() {
  const { user, login } = useAuth();

  return (
    <header className="h-16 border-b border-slate-200/10 glass flex items-center px-6 justify-between sticky top-0 z-10 w-full mb-6">
      <div className="flex items-center bg-slate-100 rounded-lg p-1 dark:bg-slate-800">
        <button 
          onClick={() => login('USER')}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-shadow ${user?.role === 'USER' ? 'bg-white shadow-sm dark:bg-slate-700 text-primary' : 'text-slate-500'}`}
        >
          Employee
        </button>
        <button 
          onClick={() => login('MANAGER')}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-shadow ${user?.role === 'MANAGER' ? 'bg-white shadow-sm dark:bg-slate-700 text-primary' : 'text-slate-500'}`}
        >
          Manager
        </button>
        <button 
          onClick={() => login('ADMIN')}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-shadow ${user?.role === 'ADMIN' ? 'bg-white shadow-sm dark:bg-slate-700 text-primary' : 'text-slate-500'}`}
        >
          Admin
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive border-2 border-white dark:border-slate-900"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-medium">{user?.name}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{user?.role}</span>
          </div>
          <UserCircle className="w-8 h-8 text-slate-300" />
        </div>
      </div>
    </header>
  );
}
