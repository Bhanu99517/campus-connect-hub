import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  ArrowUpCircle,
  CheckSquare,
  GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const StudentPortal: React.FC = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const features = [
    {
      icon: FileText,
      title: 'Application Status',
      description: 'Check the real-time status of your leave or certificate requests.',
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
    {
      icon: ArrowUpCircle,
      title: 'SBTET Results',
      description: 'View your semester-wise results and overall academic performance.',
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
    {
      icon: CheckSquare,
      title: 'Attendance Report',
      description: 'Get your overall attendance percentage and summary instantly.',
      color: 'text-primary',
      bgColor: 'bg-primary/20',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Gradient orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px]" />

      {/* Header */}
      <header className="relative z-10 px-4 py-4">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <span className="text-lg font-semibold text-white">Mira Attendance</span>
          </div>
          <Button 
            onClick={() => navigate('/login')}
            className="bg-slate-800/80 hover:bg-slate-700 border border-slate-600 text-white"
          >
            Faculty / Admin Login
          </Button>
        </div>
      </header>

      <main className="relative z-10 px-4 pt-16 pb-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-lg mx-auto"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Your Student Portal
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Quickly access your academic information. Enter your PIN to check application status, view results, or see your attendance report.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-colors cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-auto py-6">
        <p className="text-center text-slate-500 text-sm">
          © 2026 Mira Attendance System. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};
