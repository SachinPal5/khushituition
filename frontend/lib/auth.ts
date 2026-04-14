'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const getUser = () => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

export const isAdmin = (user: any) => user?.role === 'admin';
export const isStudent = (user: any) => user?.role === 'student';

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const requireAuth = (role: 'student' | 'admin') => {
  const router = useRouter();
  const user = getUser();

  useEffect(() => {
    if (!user || user.role !== role) {
      router.push(role === 'admin' ? '/admin/login' : '/login');
    }
  }, [user, role, router]);

  if (!user || user.role !== role) {
    return null;
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  return children;
};

