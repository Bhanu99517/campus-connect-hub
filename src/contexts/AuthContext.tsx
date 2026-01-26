import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'super_admin' | 'principal' | 'hod' | 'faculty' | 'staff' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  rollNumber?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  setUserRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for different roles
const demoUsers: Record<UserRole, User> = {
  super_admin: {
    id: 'sa-001',
    name: 'Root Administrator',
    email: 'root@faceid.edu',
    role: 'super_admin',
    avatar: '/placeholder.svg',
  },
  principal: {
    id: 'pr-001',
    name: 'Dr. Rajesh Kumar',
    email: 'principal@college.edu',
    role: 'principal',
    department: 'Administration',
  },
  hod: {
    id: 'hod-001',
    name: 'Prof. Lakshmi Devi',
    email: 'hod.cse@college.edu',
    role: 'hod',
    department: 'Computer Science',
  },
  faculty: {
    id: 'fac-001',
    name: 'Mr. Venkat Rao',
    email: 'venkat@college.edu',
    role: 'faculty',
    department: 'Computer Science',
  },
  staff: {
    id: 'stf-001',
    name: 'Mrs. Padma',
    email: 'staff@college.edu',
    role: 'staff',
    department: 'Administration',
  },
  student: {
    id: 'std-001',
    name: 'Arjun Reddy',
    email: 'arjun@student.edu',
    role: 'student',
    department: 'Computer Science',
    rollNumber: '22CS101',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const setUserRole = (role: UserRole) => {
    setUser(demoUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      logout,
      setUserRole 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
