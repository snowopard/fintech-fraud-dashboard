import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [requiresMFA, setRequiresMFA] = useState(false);
  const navigate = useNavigate();

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await authService.login(email, password);
      
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      setUser(data.user);
      setRequiresMFA(data.requiresMFA || false);
      
      if (!data.requiresMFA) {
        toast.success('Login successful');
        navigate('/');
      }
      
      return data;
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const logout = useCallback(async () => {
    setLoading(true);
    
    try {
      await authService.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
      setRequiresMFA(false);
      setLoading(false);
      toast.success('Logged out successfully');
      navigate('/login');
    }
  }, [navigate]);

  const verifyMFA = useCallback(async (code) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await authService.verifyMFA(code);
      
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      setUser(data.user);
      setRequiresMFA(false);
      toast.success('MFA verified successfully');
      navigate('/');
      
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Invalid MFA code');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const setupMFA = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await authService.setupMFA();
      toast.success('MFA setup initiated');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to setup MFA');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCurrentUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await authService.getCurrentUser();
      setUser(data);
      return data;
    } catch (err) {
      setError(err.message);
      if (err.response?.status !== 401) {
        toast.error('Failed to fetch user data');
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const changePassword = useCallback(async (oldPassword, newPassword) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await authService.changePassword(oldPassword, newPassword);
      toast.success('Password changed successfully');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to change password');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkAuth = useCallback(() => {
    const token = localStorage.getItem('token');
    return !!token;
  }, []);

  return {
    user,
    loading,
    error,
    requiresMFA,
    login,
    logout,
    verifyMFA,
    setupMFA,
    getCurrentUser,
    changePassword,
    isAuthenticated: !!user,
    checkAuth,
    setUser
  };
};