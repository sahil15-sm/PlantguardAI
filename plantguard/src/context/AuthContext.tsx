import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { User, AuthState, GamificationState, Settings } from '../types';
import { defaultSettings } from '../data/defaultSettings';
import { defaultGamification } from '../data/gamification';

/* ═══════════════════════════════════════════════════════
   Auth Context — Login, Signup, Logout, Profile
   ═══════════════════════════════════════════════════════ */

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, farmSize?: number, location?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    try {
      const saved = localStorage.getItem('plantguard-auth');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate the parsed data has required fields
        if (parsed && parsed.id && parsed.email && parsed.name) {
          return { user: parsed, isAuthenticated: true, loading: false };
        }
        // Invalid data, clean up
        localStorage.removeItem('plantguard-auth');
      }
    } catch (e) {
      // Corrupt data, clean up
      localStorage.removeItem('plantguard-auth');
    }
    return { user: null, isAuthenticated: false, loading: false };
  });
  const [error, setError] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('plantguard-auth', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('plantguard-auth');
    }
  }, [state.user]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true }));
    setError(null);

    // Simulate API call
    await new Promise(r => setTimeout(r, 800));

    try {
      // Check existing users
      const usersJson = localStorage.getItem('plantguard-users') || '[]';
      const users: User[] = JSON.parse(usersJson);
      const found = users.find(u => u.email === email && u.password === password);

      if (found) {
        setState({ user: found, isAuthenticated: true, loading: false });
        return true;
      }

      // Demo account: always allow demo@plantguard.ai / demo123
      if (email === 'demo@plantguard.ai' && password === 'demo123') {
        const demoUser: User = {
          id: 'demo-001',
          name: 'Demo Farmer',
          email: 'demo@plantguard.ai',
          password: 'demo123',
          avatar: '',
          farmSize: 5,
          location: 'New Delhi, India',
          primaryCrops: ['Tomato', 'Rice', 'Wheat'],
          joinDate: new Date().toISOString(),
          gamification: { ...defaultGamification },
          settings: { ...defaultSettings },
        };
        // Save demo user
        const existing = users.filter(u => u.id !== 'demo-001');
        existing.push(demoUser);
        localStorage.setItem('plantguard-users', JSON.stringify(existing));
        setState({ user: demoUser, isAuthenticated: true, loading: false });
        return true;
      }

      setError('Invalid email or password. Try demo@plantguard.ai / demo123');
      setState(prev => ({ ...prev, loading: false }));
      return false;
    } catch {
      setError('Login failed. Please try again.');
      setState(prev => ({ ...prev, loading: false }));
      return false;
    }
  }, []);

  const signup = useCallback(async (
    name: string, email: string, password: string,
    farmSize?: number, location?: string
  ): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true }));
    setError(null);

    await new Promise(r => setTimeout(r, 1000));

    try {
      const usersJson = localStorage.getItem('plantguard-users') || '[]';
      const users: User[] = JSON.parse(usersJson);

      if (users.find(u => u.email === email)) {
        setError('An account with this email already exists.');
        setState(prev => ({ ...prev, loading: false }));
        return false;
      }

      const newUser: User = {
        id: 'user-' + Date.now(),
        name,
        email,
        password,
        avatar: '',
        farmSize: farmSize || 0,
        location: location || '',
        primaryCrops: [],
        joinDate: new Date().toISOString(),
        gamification: { ...defaultGamification },
        settings: { ...defaultSettings },
      };

      users.push(newUser);
      localStorage.setItem('plantguard-users', JSON.stringify(users));
      setState({ user: newUser, isAuthenticated: true, loading: false });
      return true;
    } catch {
      setError('Signup failed. Please try again.');
      setState(prev => ({ ...prev, loading: false }));
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setState({ user: null, isAuthenticated: false, loading: false });
    localStorage.removeItem('plantguard-auth');
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    setState(prev => {
      if (!prev.user) return prev;
      const updated = { ...prev.user, ...updates };
      // Also update in users list
      try {
        const usersJson = localStorage.getItem('plantguard-users') || '[]';
        const users: User[] = JSON.parse(usersJson);
        const idx = users.findIndex(u => u.id === updated.id);
        if (idx >= 0) users[idx] = updated;
        localStorage.setItem('plantguard-users', JSON.stringify(users));
      } catch {}
      return { ...prev, user: updated };
    });
  }, []);

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider value={{
      ...state, login, signup, logout, updateProfile, error, clearError
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
