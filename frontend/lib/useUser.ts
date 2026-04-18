import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '../types';

// User type moved to types.ts

interface UseUserReturn {
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const UserContext = createContext<UseUserReturn | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({
          id: payload.sub,
          email: payload.email,
          role: payload.role as 'admin' | 'student',
          name: payload.name,
        });
      } catch {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    // Parse and set user as above
    const payload = JSON.parse(atob(token.split('.')[1]));
    setUser({
      id: payload.sub,
      email: payload.email,
      role: payload.role as 'admin' | 'student',
      name: payload.name,
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}

