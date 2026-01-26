import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileText,
  Calendar,
  MessageSquare,
  Settings,
  LogOut,
  GraduationCap,
  Scan,
  BookOpen,
  BarChart3,
  Shield,
  Database,
  Bot,
} from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
  { icon: Scan, label: 'Mark Attendance', path: '/dashboard/attendance', roles: ['faculty', 'student'] },
  { icon: ClipboardCheck, label: 'Attendance Log', path: '/dashboard/attendance-log', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff'] },
  { icon: Users, label: 'Manage Users', path: '/dashboard/users', roles: ['super_admin', 'principal', 'hod', 'faculty'] },
  { icon: FileText, label: 'Applications', path: '/dashboard/applications', roles: ['principal', 'hod', 'faculty', 'staff', 'student'] },
  { icon: BookOpen, label: 'Results', path: '/dashboard/results', roles: ['student', 'faculty', 'hod', 'principal'] },
  { icon: Calendar, label: 'Timetable', path: '/dashboard/timetable', roles: ['faculty', 'student', 'hod'] },
  { icon: Bot, label: 'CogniCraft AI', path: '/dashboard/ai', roles: ['super_admin', 'principal', 'hod', 'faculty', 'student'] },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics', roles: ['super_admin', 'principal', 'hod'] },
  { icon: Database, label: 'System Control', path: '/dashboard/system', roles: ['super_admin'] },
  { icon: Shield, label: 'Security', path: '/dashboard/security', roles: ['super_admin'] },
  { icon: MessageSquare, label: 'Feedback', path: '/dashboard/feedback', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
  { icon: Settings, label: 'Settings', path: '/dashboard/settings', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme } = useTheme();

  const filteredItems = navItems.filter(
    (item) => user && item.roles.includes(user.role)
  );

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 flex flex-col lg:relative lg:translate-x-0 ${
          theme === 'hacker' ? 'terminal-window' : ''
        }`}
        initial={{ x: -256 }}
        animate={{ x: isOpen ? 0 : -256 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {theme === 'hacker' && (
          <div className="terminal-header">
            <div className="terminal-dot bg-red-500" />
            <div className="terminal-dot bg-yellow-500" />
            <div className="terminal-dot bg-green-500" />
            <span className="ml-2 text-xs font-mono text-green-500">root@faceid</span>
          </div>
        )}

        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              theme === 'hacker' ? 'bg-green-500/20 border border-green-500/50' : 'gradient-primary'
            }`}>
              <GraduationCap className={`w-6 h-6 ${theme === 'hacker' ? 'text-green-500' : 'text-white'}`} />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${theme === 'hacker' ? 'font-mono' : ''}`}>
                {theme === 'hacker' ? './FaceID' : 'FaceID'}
              </h1>
              <p className="text-xs text-muted-foreground">
                {theme === 'hacker' ? 'root_access' : 'Attendance System'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {filteredItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                      isActive
                        ? theme === 'hacker'
                          ? 'bg-green-500/20 text-green-500 border border-green-500/30'
                          : 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    } ${theme === 'hacker' ? 'font-mono text-sm' : ''}`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{theme === 'hacker' ? `> ${item.label.toLowerCase()}` : item.label}</span>
                    {isActive && (
                      <motion.div
                        className={`absolute right-0 w-1 h-8 rounded-l-full ${
                          theme === 'hacker' ? 'bg-green-500' : 'bg-primary'
                        }`}
                        layoutId="activeIndicator"
                      />
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
              theme === 'hacker' ? 'bg-green-500/30 border border-green-500' : 'bg-gradient-to-br from-primary to-accent'
            }`}>
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-medium truncate ${theme === 'hacker' ? 'font-mono text-sm' : ''}`}>
                {theme === 'hacker' ? `~/${user?.name.toLowerCase().replace(' ', '_')}` : user?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate capitalize">
                {user?.role.replace('_', ' ')}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-destructive hover:bg-destructive/10 transition-colors ${
              theme === 'hacker' ? 'font-mono text-sm' : ''
            }`}
          >
            <LogOut className="w-4 h-4" />
            {theme === 'hacker' ? '$ exit' : 'Logout'}
          </button>
        </div>
      </motion.aside>
    </>
  );
};
