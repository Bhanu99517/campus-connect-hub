import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  FileText, 
  Calendar, 
  ClipboardCheck,
  ChevronRight,
  GraduationCap,
  Building2,
  LogIn
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { StatusBadge } from '@/components/ui/StatusBadge';

// Mock data
const mockStudent = {
  name: 'Arjun Reddy',
  rollNumber: '22CS101',
  department: 'Computer Science',
  year: '2nd Year',
  attendance: 87,
  gpa: 8.5,
  totalCredits: 64,
  backlogs: 0,
};

const mockApplications = [
  { id: 1, type: 'Leave Letter', date: '2024-01-15', status: 'approved' as const },
  { id: 2, type: 'Bonafide Certificate', date: '2024-01-18', status: 'pending' as const },
  { id: 3, type: 'Transfer Certificate', date: '2024-01-10', status: 'rejected' as const },
];

export const StudentPortal: React.FC = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [isSearched, setIsSearched] = useState(false);
  const [activeTab, setActiveTab] = useState<'attendance' | 'results' | 'applications'>('attendance');

  const handleSearch = () => {
    if (pin.length >= 4) {
      setIsSearched(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">FaceID</h1>
              <p className="text-xs text-muted-foreground">Student Portal</p>
            </div>
          </div>
          <Button onClick={() => navigate('/login')} variant="outline" className="gap-2">
            <LogIn className="w-4 h-4" />
            Login
          </Button>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Check Your <span className="text-gradient">Academic Status</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Enter your roll number to view attendance, SBTET results, and track application status
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div variants={itemVariants}>
            <GlassCard className="mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter Roll Number (e.g., 22CS101)"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.toUpperCase())}
                    className="pl-10 h-12 text-lg"
                  />
                </div>
                <Button 
                  onClick={handleSearch}
                  className="h-12 px-8 gradient-primary text-white"
                  disabled={pin.length < 4}
                >
                  Search
                </Button>
              </div>
            </GlassCard>
          </motion.div>

          {/* Results */}
          {isSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Student Info Card */}
              <GlassCard className="mb-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white">
                    {mockStudent.name.charAt(0)}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold">{mockStudent.name}</h3>
                    <p className="text-muted-foreground">{mockStudent.rollNumber}</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                        {mockStudent.department}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm">
                        {mockStudent.year}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {[
                  { id: 'attendance', icon: ClipboardCheck, label: 'Attendance' },
                  { id: 'results', icon: FileText, label: 'SBTET Results' },
                  { id: 'applications', icon: Calendar, label: 'Applications' },
                ].map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id as typeof activeTab)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                      activeTab === id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <GlassCard>
                {activeTab === 'attendance' && (
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <CircularProgress value={mockStudent.attendance} size={180} strokeWidth={12} />
                    <div className="flex-1 space-y-4">
                      <h4 className="text-xl font-semibold">Attendance Overview</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-lg bg-success/10">
                          <p className="text-sm text-muted-foreground">Present Days</p>
                          <p className="text-2xl font-bold text-success">87</p>
                        </div>
                        <div className="p-4 rounded-lg bg-destructive/10">
                          <p className="text-sm text-muted-foreground">Absent Days</p>
                          <p className="text-2xl font-bold text-destructive">13</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {mockStudent.attendance >= 75 
                          ? '✓ You meet the minimum attendance requirement'
                          : '⚠ Your attendance is below the required 75%'}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'results' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-primary/10 text-center">
                        <p className="text-sm text-muted-foreground">Current SGPA</p>
                        <p className="text-3xl font-bold text-primary">{mockStudent.gpa}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-success/10 text-center">
                        <p className="text-sm text-muted-foreground">Total Credits</p>
                        <p className="text-3xl font-bold text-success">{mockStudent.totalCredits}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-destructive/10 text-center">
                        <p className="text-sm text-muted-foreground">Backlogs</p>
                        <p className="text-3xl font-bold text-destructive">{mockStudent.backlogs}</p>
                      </div>
                    </div>
                    <div className="border-t border-border pt-4">
                      <h5 className="font-semibold mb-3">Semester-wise Results</h5>
                      <div className="space-y-2">
                        {[
                          { sem: 'Semester 1', sgpa: 8.2, credits: 24 },
                          { sem: 'Semester 2', sgpa: 8.5, credits: 22 },
                          { sem: 'Semester 3', sgpa: 8.8, credits: 18 },
                        ].map((result) => (
                          <div key={result.sem} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <span>{result.sem}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-muted-foreground">Credits: {result.credits}</span>
                              <span className="font-semibold text-primary">SGPA: {result.sgpa}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'applications' && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold">Application Status</h4>
                    {mockApplications.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{app.type}</p>
                            <p className="text-sm text-muted-foreground">{app.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <StatusBadge status={app.status} />
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          )}

          {/* Quick Links */}
          {!isSearched && (
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: ClipboardCheck, title: 'Mark Attendance', desc: 'Use facial recognition', color: 'from-sky-500 to-blue-600' },
                { icon: FileText, title: 'View Results', desc: 'SBTET exam results', color: 'from-pink-500 to-rose-600' },
                { icon: Building2, title: 'College Info', desc: 'Contact & details', color: 'from-emerald-500 to-green-600' },
              ].map((item) => (
                <GlassCard key={item.title} hover className="text-center">
                  <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </GlassCard>
              ))}
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© 2024 FaceID Attendance System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
