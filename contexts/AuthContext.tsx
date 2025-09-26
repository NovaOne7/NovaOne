import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  username: string;
  role: 'admin' | 'user' | 'test';
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('novaone-user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Migrate old user objects without permissions
        if (parsedUser && !parsedUser.permissions) {
          if (parsedUser.role === 'admin') {
            parsedUser.permissions = ['dashboard', 'data', 'analytics', 'configuration', 'reports', 'access', 'users', 'settings'];
          } else if (parsedUser.role === 'test') {
            parsedUser.permissions = ['dashboard', 'settings'];
          } else {
            parsedUser.permissions = ['dashboard'];
          }
          // Update localStorage with migrated user
          localStorage.setItem('novaone-user', JSON.stringify(parsedUser));
        }
        setUser(parsedUser);
      } catch (error) {
        localStorage.removeItem('novaone-user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simple authentication - in real app, this would be an API call
    if (username === 'admin' && password === 'admin') {
      const newUser: User = {
        username: 'admin',
        role: 'admin',
        permissions: ['dashboard', 'data', 'analytics', 'configuration', 'reports', 'access', 'users', 'settings']
      };
      setUser(newUser);
      localStorage.setItem('novaone-user', JSON.stringify(newUser));
      return true;
    }
    
    if (username === 'test' && password === 'test') {
      const newUser: User = {
        username: 'test',
        role: 'test',
        permissions: ['dashboard', 'settings']
      };
      setUser(newUser);
      localStorage.setItem('novaone-user', JSON.stringify(newUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('novaone-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}