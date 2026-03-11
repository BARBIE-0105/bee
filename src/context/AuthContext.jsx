import { createContext, useContext, useState } from 'react';
import { findByEmail, findById, createUser, matchPassword } from '../services/authService';

const AuthContext = createContext(null);

const SESSION_KEY = 'mm_session';

const saveSession = (user) =>
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

const clearSession = () =>
  localStorage.removeItem(SESSION_KEY);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const found = findByEmail(email);
      if (!found) return { success: false, message: 'No account found with that email' };

      const ok = await matchPassword(password, found.password);
      if (!ok) return { success: false, message: 'Incorrect password' };

      const session = { _id: found._id, name: found.name, email: found.email };
      saveSession(session);
      setUser(session);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const created = await createUser({ name, email, password });
      const session = { _id: created._id, name: created.name, email: created.email };
      saveSession(session);
      setUser(session);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
