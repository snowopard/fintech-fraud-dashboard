import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requiresMFA, setRequiresMFA] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          setUser(decoded);
          setSessionTimeout(setTimeout(() => {
            logout();
            toast.error('Session expired. Please login again.');
          }, decoded.exp * 1000 - Date.now()));
        } else {
          localStorage.removeItem('token');
        }
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - replace with actual API call
      const response = { 
        token: 'mock-jwt-token',
        requiresMFA: false,
        user: { email, name: 'Admin User', role: 'admin' }
      };
      
      localStorage.setItem('token', response.token);
      setUser(response.user);
      setRequiresMFA(response.requiresMFA);
      
      if (!response.requiresMFA) {
        toast.success('Login successful!');
      }
      
      return { success: true, requiresMFA: response.requiresMFA };
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
      return { success: false, error: error.message };
    }
  };

  const verifyMFA = async (code) => {
    try {
      // Mock MFA verification
      setRequiresMFA(false);
      toast.success('MFA verified successfully!');
      return { success: true };
    } catch (error) {
      toast.error('Invalid MFA code');
      return { success: false };
    }
  };

  const setupMFA = async () => {
    try {
      // Mock MFA setup
      toast.success('MFA setup initiated. Check your authenticator app.');
      return { success: true, secret: 'MOCK_SECRET_KEY' };
    } catch (error) {
      toast.error('Failed to setup MFA');
      return { success: false };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    if (sessionTimeout) {
      clearTimeout(sessionTimeout);
    }
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    loading,
    requiresMFA,
    login,
    logout,
    verifyMFA,
    setupMFA,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;