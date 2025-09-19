import React, { createContext, useState, useContext, ReactNode, useMemo, useCallback, useEffect } from 'react';
import type { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => Promise<User>;
  register: (name: string, email: string, pass: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In a real app, this would be an API call. For this demo, we use localStorage.
const USERS_STORAGE_KEY = 'misteams_users';
const SESSION_STORAGE_KEY = 'misteams_session';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const session = window.localStorage.getItem(SESSION_STORAGE_KEY);
      return session ? JSON.parse(session) : null;
    } catch (error) {
      console.error('Error reading session from localStorage', error);
      return null;
    }
  });

  const getUsers = (): (User & { pass: string })[] => {
    try {
      const users = window.localStorage.getItem(USERS_STORAGE_KEY);
      return users ? JSON.parse(users) : [];
    } catch (error)      {
      console.error('Error reading users from localStorage', error);
      return [];
    }
  };

  const saveUsers = (users: (User & { pass: string })[]) => {
    try {
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users to localStorage', error);
    }
  };

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Error updating session in localStorage', error);
    }
  }, [currentUser]);

  const login = useCallback(async (email: string, pass: string): Promise<User> => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.pass === pass);
    if (user) {
      const { pass: _, ...userWithoutPass } = user;
      const finalUser: User = { ...userWithoutPass, isAdmin: user.email === 'admin@misteams.com' };
      setCurrentUser(finalUser);
      return finalUser;
    } else {
      throw new Error('Invalid email or password');
    }
  }, []);

  const register = useCallback(async (name: string, email: string, pass: string): Promise<User> => {
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      throw new Error('User with this email already exists');
    }
    const newUser = { id: Date.now().toString(), name, email, pass };
    saveUsers([...users, newUser]);
    const { pass: _, ...userWithoutPass } = newUser;
    const finalUser: User = { ...userWithoutPass, isAdmin: newUser.email === 'admin@misteams.com' };
    setCurrentUser(finalUser);
    return finalUser;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const value = useMemo(() => ({
    currentUser,
    login,
    register,
    logout,
  }), [currentUser, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};