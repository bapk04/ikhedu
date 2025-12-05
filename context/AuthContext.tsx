'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import Box from '@mui/material/Box';

type User = {
  id: string;
  name: string;
  email: string;
  purchasedCourses?: string[];
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, remember?: boolean) => Promise<{ ok: boolean; message?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'users';
const AUTH_USER_KEY = 'auth_user';

function readUsers(): Array<{ id: string; name: string; email: string; password: string; purchasedCourses?: string[] }> {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeUsers(users: any[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTH_USER_KEY);
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (e) {
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const users = readUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { ok: false, message: 'Email hoặc mật khẩu không đúng' };
    const userObj: User = { id: found.id, name: found.name, email: found.email, purchasedCourses: found.purchasedCourses || [] };
    setUser(userObj);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userObj));
    return { ok: true };
  };

  const signup = async (name: string, email: string, password: string) => {
    const users = readUsers();
    const exists = users.find(u => u.email === email);
    if (exists) return { ok: false, message: 'Email đã tồn tại' };
    const newUser = { id: Date.now().toString(), name, email, password, purchasedCourses: [] };
    users.push(newUser);
    writeUsers(users);
    const userObj: User = { id: newUser.id, name, email, purchasedCourses: [] };
    setUser(userObj);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userObj));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_USER_KEY);
  };

  const updateUser = (data: Partial<User>) => {
    const updated = { ...user, ...data } as User | null;
    setUser(updated);
    if (updated) localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
