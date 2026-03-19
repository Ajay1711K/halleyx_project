"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'USER' | 'MANAGER' | 'ADMIN';

interface User {
  id: string;
  name: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const users: Record<Role, User> = {
  USER: { id: 'u1', name: 'Alice (Employee)', role: 'USER' },
  MANAGER: { id: 'm1', name: 'Bob (Manager)', role: 'MANAGER' },
  ADMIN: { id: 'a1', name: 'Charlie (Admin)', role: 'ADMIN' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Initialize from local storage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem('mockRole') as Role;
    if (savedRole && users[savedRole]) {
      setUser(users[savedRole]);
    } else {
      // Default to USER
      setUser(users.USER);
    }
  }, []);

  const login = (role: Role) => {
    setUser(users[role]);
    localStorage.setItem('mockRole', role);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockRole');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
