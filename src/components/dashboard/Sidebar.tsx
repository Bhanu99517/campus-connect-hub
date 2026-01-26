import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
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
  ListTodo,
  ArrowUpCircle,
  X,
  Sparkles,
} from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  roles: UserRole[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: 'MAIN',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
      { icon: ListTodo, label: 'Todo List', path: '/dashboard/todo', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
      { icon: BarChart3, label: 'Reports', path: '/dashboard/reports', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff'] },
      { icon: Scan, label: 'Attendance Log', path: '/dashboard/attendance-log', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff'] },
      { icon: Users, label: 'Manage Users', path: '/dashboard/users', roles: ['super_admin', 'principal', 'hod', 'faculty'] },
      { icon: FileText, label: 'Applications', path: '/dashboard/applications', roles: ['principal', 'hod', 'faculty', 'staff', 'student'] },
    ],
  },
  {
    title: 'ACADEMICS',
    items: [
      { icon: ArrowUpCircle, label: 'SBTET Results', path: '/dashboard/results', roles: ['student', 'faculty', 'hod', 'principal', 'super_admin'] },
      { icon: BookOpen, label: 'Syllabus', path: '/dashboard/syllabus', roles: ['faculty', 'student', 'hod'] },
      { icon: Calendar, label: 'Timetables', path: '/dashboard/timetable', roles: ['faculty', 'student', 'hod'] },
      { icon: Sparkles, label: 'Cogni Craft AI', path: '/dashboard/ai', roles: ['super_admin', 'principal', 'hod', 'faculty', 'student'] },
    ],
  },
  {
    title: 'SUPPORT',
    items: [
      { icon: MessageSquare, label: 'Feedback', path: '/dashboard/feedback', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
      { icon: Settings, label: 'Settings', path: '/dashboard/settings', roles: ['super_admin', 'principal', 'hod', 'faculty', 'staff', 'student'] },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-slate-800 z-50 flex flex-col lg:relative lg:translate-x-0`}
        initial={{ x: -288 }}
        animate={{ x: isOpen ? 0 : -288 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Logo */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Mira</h1>
              <p className="text-xs text-slate-500">Attendance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navSections.map((section) => {
            const filteredItems = section.items.filter(
              (item) => user && item.roles.includes(user.role)
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={section.title} className="mb-6">
                <p className="px-3 mb-2 text-xs font-semibold text-slate-500 tracking-wider">
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {filteredItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <li key={item.path}>
                        <NavLink
                          to={item.path}
                          onClick={onClose}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                            isActive
                              ? 'bg-primary text-white'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800'
                          }`}
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.label}</span>
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
};
