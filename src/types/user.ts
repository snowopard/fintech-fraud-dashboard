export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  lastLogin?: string;
  mfaEnabled: boolean;
  permissions: string[];
  preferences?: UserPreferences;
}

export type UserRole = 
  | 'admin' 
  | 'analyst' 
  | 'viewer' 
  | 'auditor' 
  | 'support';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  dashboardLayout: Record<string, any>;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface MFAVerification {
  code: string;
  backupCode?: string;
}

export interface Session {
  token: string;
  expiresAt: string;
  user: User;
  requiresMFA: boolean;
}