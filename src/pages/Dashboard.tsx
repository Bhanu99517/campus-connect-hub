import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Header } from '@/components/dashboard/Header';
import { useTheme } from '@/contexts/ThemeContext';

export const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const location = useLocation();

  return (
    <div className={`min-h-screen flex ${theme === 'hacker' ? 'scanlines' : ''}`}>
      {/* Sidebar - always visible on desktop */}
      <div className="hidden lg:block">
        <Sidebar isOpen={true} onClose={() => {}} />
      </div>
      
      {/* Mobile sidebar */}
      <div className="lg:hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className={`flex-1 p-4 md:p-6 overflow-y-auto ${
          theme === 'hacker' ? 'matrix-bg' : 'bg-background'
        }`}>
          {location.pathname === '/dashboard' ? (
            <DashboardHome />
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
};

// Dashboard Home Content
import { motion } from 'framer-motion';
import { 
  Users, 
  ClipboardCheck, 
  AlertCircle, 
  TrendingUp,
  Calendar,
  FileText,
  Scan,
  Bot,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { StatCard } from '@/components/dashboard/StatCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const DashboardHome: React.FC = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getRoleSpecificStats = () => {
    switch (user?.role) {
      case 'super_admin':
        return [
          { icon: Users, label: 'Total Users', value: '2,547', trend: { value: 12, isPositive: true }, color: 'primary' as const },
          { icon: ClipboardCheck, label: 'Active Colleges', value: '15', color: 'success' as const },
          { icon: AlertCircle, label: 'System Alerts', value: '3', color: 'warning' as const },
          { icon: TrendingUp, label: 'Uptime', value: '99.9%', color: 'accent' as const },
        ];
      case 'principal':
        return [
          { icon: Users, label: 'Total Students', value: '1,234', trend: { value: 5, isPositive: true }, color: 'primary' as const },
          { icon: ClipboardCheck, label: 'Present Today', value: '1,089', color: 'success' as const },
          { icon: AlertCircle, label: 'Absent Today', value: '145', color: 'destructive' as const },
          { icon: FileText, label: 'Pending Apps', value: '23', color: 'warning' as const },
        ];
      case 'faculty':
        return [
          { icon: Users, label: 'My Students', value: '156', color: 'primary' as const },
          { icon: ClipboardCheck, label: 'Present Today', value: '142', trend: { value: 8, isPositive: true }, color: 'success' as const },
          { icon: AlertCircle, label: 'Absent Today', value: '14', color: 'destructive' as const },
          { icon: Calendar, label: 'Classes Today', value: '4', color: 'accent' as const },
        ];
      case 'student':
        return [
          { icon: ClipboardCheck, label: 'Attendance', value: '87%', trend: { value: 2, isPositive: true }, color: 'success' as const },
          { icon: TrendingUp, label: 'Current SGPA', value: '8.5', color: 'primary' as const },
          { icon: FileText, label: 'Pending Apps', value: '1', color: 'warning' as const },
          { icon: Calendar, label: 'Classes Today', value: '5', color: 'accent' as const },
        ];
      default:
        return [];
    }
  };

  const getQuickActions = () => {
    const baseActions = [
      { icon: Bot, label: 'AI Assistant', path: '/dashboard/ai', color: 'from-pink-500 to-rose-600' },
    ];

    switch (user?.role) {
      case 'super_admin':
        return [
          { icon: Users, label: 'Manage Colleges', path: '/dashboard/users', color: 'from-sky-500 to-blue-600' },
          { icon: AlertCircle, label: 'System Logs', path: '/dashboard/system', color: 'from-amber-500 to-orange-600' },
          ...baseActions,
        ];
      case 'principal':
      case 'faculty':
        return [
          { icon: Scan, label: 'Mark Attendance', path: '/dashboard/attendance', color: 'from-emerald-500 to-green-600' },
          { icon: Users, label: 'Manage Users', path: '/dashboard/users', color: 'from-sky-500 to-blue-600' },
          { icon: FileText, label: 'Applications', path: '/dashboard/applications', color: 'from-purple-500 to-indigo-600' },
          ...baseActions,
        ];
      case 'student':
        return [
          { icon: Scan, label: 'Mark Attendance', path: '/dashboard/attendance', color: 'from-emerald-500 to-green-600' },
          { icon: FileText, label: 'My Results', path: '/dashboard/results', color: 'from-sky-500 to-blue-600' },
          { icon: Calendar, label: 'Timetable', path: '/dashboard/timetable', color: 'from-purple-500 to-indigo-600' },
          ...baseActions,
        ];
      default:
        return baseActions;
    }
  };

  const recentNotifications = [
    { id: 1, title: 'Timetable Updated', desc: 'New schedule for CSE-2nd Year', time: '2 hours ago', type: 'info' },
    { id: 2, title: 'Leave Approved', desc: 'Your leave request has been approved', time: '5 hours ago', type: 'success' },
    { id: 3, title: 'Assignment Due', desc: 'Data Structures assignment due tomorrow', time: '1 day ago', type: 'warning' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <h1 className={`text-2xl md:text-3xl font-bold ${theme === 'hacker' ? 'font-mono' : ''}`}>
          {theme === 'hacker' ? `$ welcome --user="${user?.name}"` : `${getGreeting()}, ${user?.name}!`}
        </h1>
        <p className={`text-muted-foreground mt-1 ${theme === 'hacker' ? 'font-mono text-sm' : ''}`}>
          {theme === 'hacker' 
            ? `> role: ${user?.role} | status: active | session: secure`
            : `Here's what's happening with your ${user?.role === 'student' ? 'academics' : 'institution'} today.`
          }
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {getRoleSpecificStats().map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </motion.div>

      {/* Quick Actions & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <GlassCard>
            <h2 className={`text-lg font-semibold mb-4 ${theme === 'hacker' ? 'font-mono' : ''}`}>
              {theme === 'hacker' ? '> quick_actions' : 'Quick Actions'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {getQuickActions().map((action, index) => (
                <motion.button
                  key={index}
                  onClick={() => navigate(action.path)}
                  className={`p-4 rounded-xl text-center transition-all ${
                    theme === 'hacker' 
                      ? 'bg-green-500/10 border border-green-500/30 hover:bg-green-500/20' 
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3 ${
                    theme === 'hacker' 
                      ? 'bg-green-500/20' 
                      : `bg-gradient-to-br ${action.color}`
                  }`}>
                    <action.icon className={`w-6 h-6 ${theme === 'hacker' ? 'text-green-500' : 'text-white'}`} />
                  </div>
                  <span className={`text-sm font-medium ${theme === 'hacker' ? 'font-mono' : ''}`}>
                    {action.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Notifications */}
        <motion.div variants={itemVariants}>
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-lg font-semibold ${theme === 'hacker' ? 'font-mono' : ''}`}>
                {theme === 'hacker' ? '> notifications' : 'Notifications'}
              </h2>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {recentNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-lg ${
                    theme === 'hacker' 
                      ? 'bg-green-500/5 border border-green-500/20' 
                      : 'bg-muted/50'
                  }`}
                >
                  <p className={`font-medium text-sm ${theme === 'hacker' ? 'font-mono' : ''}`}>
                    {notif.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{notif.desc}</p>
                  <p className="text-xs text-muted-foreground mt-2">{notif.time}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
