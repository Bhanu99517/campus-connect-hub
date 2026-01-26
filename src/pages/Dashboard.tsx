import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Header } from '@/components/dashboard/Header';
import { motion } from 'framer-motion';
import { 
  Users, 
  ClipboardCheck, 
  BarChart3,
  Calendar,
  FileText,
  Scan,
  Sparkles,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Sidebar - always visible on desktop */}
      <div className="hidden lg:block">
        <Sidebar isOpen={true} onClose={() => {}} />
      </div>
      
      {/* Mobile sidebar */}
      <div className="lg:hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 md:p-6 overflow-y-auto bg-slate-950">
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
const DashboardHome: React.FC = () => {
  const { user } = useAuth();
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

  const stats = [
    { 
      icon: CheckCircle, 
      label: 'PRESENT TODAY', 
      value: '0', 
      bgColor: 'bg-emerald-500',
      decorColor: 'bg-emerald-500/30',
    },
    { 
      icon: XCircle, 
      label: 'ABSENT TODAY', 
      value: '55', 
      bgColor: 'bg-rose-500',
      decorColor: 'bg-rose-500/30',
    },
    { 
      icon: BarChart3, 
      label: 'ATTENDANCE RATE', 
      value: '0%', 
      bgColor: 'bg-emerald-500',
      decorColor: 'bg-primary/30',
    },
  ];

  const quickActions = [
    { 
      icon: Scan, 
      label: 'Mark Attendance', 
      desc: 'Use facial recognition to log attendance.',
      path: '/dashboard/attendance',
    },
    { 
      icon: BarChart3, 
      label: 'View Reports', 
      desc: 'Analyze attendance data and export.',
      path: '/dashboard/reports',
    },
    { 
      icon: Users, 
      label: 'Manage Users', 
      desc: 'Add, edit, or remove system users.',
      path: '/dashboard/users',
    },
  ];

  const notifications = [
    { 
      icon: Calendar, 
      title: 'Timetable updated for CS Branch.',
      time: '2 hours ago',
      color: 'bg-primary',
    },
    { 
      icon: FileText, 
      title: 'New leave application from EC Student 3.',
      time: '1 day ago',
      color: 'bg-amber-500',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-4xl mx-auto"
    >
      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="space-y-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="relative bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 overflow-hidden"
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 tracking-wider">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full ${stat.decorColor}`} />
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="space-y-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={index}
              onClick={() => navigate(action.path)}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 text-left hover:bg-slate-800/80 transition-colors"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-start gap-4">
                <action.icon className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="text-lg font-semibold text-white">{action.label}</p>
                  <p className="text-sm text-slate-400">{action.desc}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-semibold text-white mb-4">
          <Sparkles className="w-5 h-5 inline-block mr-2 text-primary" />
          Notifications
        </h2>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4 space-y-4">
          {notifications.map((notif, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg ${notif.color} flex items-center justify-center flex-shrink-0`}>
                <notif.icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white">{notif.title}</p>
                <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
