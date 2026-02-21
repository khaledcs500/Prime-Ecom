import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { email: string; password: string; firstName: string; lastName: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AUTH_STORAGE_KEY = 'prime_ecom_auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredUser(): User | null {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const stored = localStorage.getItem('prime_ecom_users');
      const users = stored ? JSON.parse(stored) : [];
      const found = users.find(
        (u: { email: string; password: string }) =>
          u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (found) {
        setUser({
          id: found.id,
          email: found.email,
          firstName: found.firstName,
          lastName: found.lastName,
        });
        return { success: true };
      }
      return { success: false, error: 'Invalid email or password' };
    } catch {
      return { success: false, error: 'Something went wrong. Please try again.' };
    }
  }, []);

  const register = useCallback(
    async (data: { email: string; password: string; firstName: string; lastName: string }) => {
      try {
        const stored = localStorage.getItem('prime_ecom_users');
        const users = stored ? JSON.parse(stored) : [];
        const exists = users.some(
          (u: { email: string }) => u.email.toLowerCase() === data.email.toLowerCase()
        );
        if (exists) {
          return { success: false, error: 'An account with this email already exists' };
        }
        const newUser = {
          id: crypto.randomUUID(),
          ...data,
        };
        users.push(newUser);
        localStorage.setItem('prime_ecom_users', JSON.stringify(users));
        setUser({
          id: newUser.id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
        });
        return { success: true };
      } catch {
        return { success: false, error: 'Something went wrong. Please try again.' };
      }
    },
    []
  );

  const logout = useCallback(() => setUser(null), []);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
