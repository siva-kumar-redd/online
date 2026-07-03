import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, loginUser, registerUser } from '../services/api.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'sivaedutech_auth';

function loadStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(loadStoredAuth());
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = async (credentials) => {
    setAuthError(null);
    setLoading(true);

    try {
      const response = await loginUser(credentials);
      const payload = response?.user || response;
      if (!payload || !payload.id) {
        throw new Error(response?.error || response?.message || 'Login failed.');
      }

      const authPayload = {
        id: payload.id,
        username: payload.username,
        email: payload.email,
        token: response?.token || null,
      };
      setUser(authPayload);
      return authPayload;
    } catch (error) {
      setAuthError(error?.response?.data?.error || error?.response?.data?.message || error?.message || 'Login failed.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setAuthError(null);
    setLoading(true);

    try {
      const response = await registerUser(payload);
      if (!response) {
        throw new Error('Registration failed.');
      }
      return response;
    } catch (error) {
      setAuthError(error?.response?.data?.error || error?.response?.data?.message || error?.message || 'Registration failed.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setAuthError(null);
    navigate('/login', { replace: true });
  };

  const refreshProfile = async () => {
    if (!user?.id) return null;
    try {
      const profile = await getProfile(user.id);
      setUser((current) => ({ ...current, ...profile }));
      return profile;
    } catch (error) {
      return null;
    }
  };

  const value = useMemo(
    () => ({ user, loading, authError, login, register, logout, refreshProfile }),
    [user, loading, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
