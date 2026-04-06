import React, { createContext, useContext, useState, useCallback } from 'react';

/* ── Mock Demo User ──────────────────────────────── */
const DEMO_USER = {
  id: 'usr-001',
  name: 'Arjun Sharma',
  email: 'demo@v2ventures.in',
  phone: '+91 999 888 7766',
  pan: 'XXXXX5678A',
  city: 'Gurgaon, Haryana',
  dob: '15 March 1992',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  memberSince: 'January 2024',
  kycVerified: true,
  kycDate: '10 April 2026',
};

const LS_KEY = 'v2_auth_user';

/* ── Context ─────────────────────────────────────── */
const AuthContext = createContext(null);

/* ── Provider ────────────────────────────────────── */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Accept demo credentials OR any non-empty input
        if (email && password.length >= 6) {
          const loggedUser = { ...DEMO_USER, email };
          localStorage.setItem(LS_KEY, JSON.stringify(loggedUser));
          setUser(loggedUser);
          resolve(loggedUser);
        } else {
          reject(new Error('Invalid credentials. Use demo@v2ventures.in / any 6+ char password'));
        }
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(LS_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback((fields) => {
    setUser((prev) => {
      const updated = { ...prev, ...fields };
      localStorage.setItem(LS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

/* ── Hook ────────────────────────────────────────── */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
