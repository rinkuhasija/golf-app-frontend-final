'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '@/lib/api';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      const data = await authAPI.getProfile();
      setUser(data.user);
    } catch (err) {
      localStorage.removeItem('token');
      localStorage.removeItem('refresh_token');
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    const data = await authAPI.login({ email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('refresh_token', data.refresh_token);
    setUser(data.user);
    return data;
  }

  async function signup(email, password, full_name) {
    const data = await authAPI.signup({ email, password, full_name });
    return data;
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    window.location.href = '/';
  }

  function isAdmin() {
    return user?.profile?.role === 'admin';
  }

  function isSubscribed() {
    return user?.profile?.subscription_status === 'active';
  }

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, signup, logout, isAdmin, isSubscribed, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
