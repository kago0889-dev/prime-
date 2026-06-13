import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import api from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  referralCode: string;
  referredBy: string | null;
  balance: number;
  totalDeposited: number;
  totalWithdrawn: number;
  totalProfit: number;
  referralEarnings: number;
  successfulReferrals: number;
  status: string;
  verified: boolean;
  authProvider: string;
  avatarUrl?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: { name: string; email: string; phone: string; password: string; referralCode?: string }) => Promise<boolean>;
  googleLogin: (credential: string, referralCode?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const result = await api.getProfile();
      if (result.success && result.data) {
        setUser(result.data);
      } else {
        localStorage.removeItem('auth_token');
        setUser(null);
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
      localStorage.removeItem('auth_token');
      setUser(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const result = await api.login(email, password);
      if (result.success && result.data) {
        setUser(result.data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const register = async (data: { name: string; email: string; phone: string; password: string; referralCode?: string }): Promise<boolean> => {
    try {
      const result = await api.register(data);
      if (result.success && result.data) {
        setUser(result.data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const googleLogin = async (credential: string, referralCode?: string): Promise<boolean> => {
    try {
      const result = await api.googleAuth(credential, referralCode);
      if (result.success && result.data) {
        setUser(result.data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Google login failed:', error);
      return false;
    }
  };

  const logout = () => {
    api.logout();
    setUser(null);
    window.location.href = '/';
  };

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    try {
      const result = await api.updateProfile(data);
      if (result.success) {
        await refreshUser();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Profile update failed:', error);
      return false;
    }
  };

  const authValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    googleLogin,
    logout,
    updateProfile,
    refreshUser,
  };

  return React.createElement(AuthContext.Provider, { value: authValue }, children);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default useAuth;
