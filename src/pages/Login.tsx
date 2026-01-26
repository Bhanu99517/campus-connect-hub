import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, QrCode } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

// Super Admin credentials
const SUPER_ADMIN_CREDENTIALS = {
  pin: 'BHANU-00',
  password: 'qwe123mnb890',
};

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setUserRole } = useAuth();
  const [activeTab, setActiveTab] = useState<'pin' | 'qr'>('pin');
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Check for super admin credentials
    if (pin.toUpperCase() === SUPER_ADMIN_CREDENTIALS.pin && password === SUPER_ADMIN_CREDENTIALS.password) {
      setUserRole('super_admin');
      toast({
        title: "Welcome, Super Admin",
        description: "You now have full system access.",
      });
      navigate('/dashboard');
    } else if (pin && password) {
      // Demo login for other roles based on PIN prefix
      if (pin.toUpperCase().startsWith('FAC')) {
        setUserRole('faculty');
        navigate('/dashboard');
      } else if (pin.toUpperCase().startsWith('STU') || pin.match(/^\d/)) {
        setUserRole('student');
        navigate('/dashboard');
      } else if (pin.toUpperCase().startsWith('HOD')) {
        setUserRole('hod');
        navigate('/dashboard');
      } else if (pin.toUpperCase().startsWith('PRI')) {
        setUserRole('principal');
        navigate('/dashboard');
      } else {
        toast({
          title: "Invalid Credentials",
          description: "Please check your PIN and password.",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Missing Information",
        description: "Please enter both PIN and password.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Login Card */}
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <span className="text-2xl font-bold text-white">Mira Attendance</span>
            </div>

            {/* Tabs */}
            <div className="flex bg-slate-700/50 rounded-xl p-1 mb-6">
              <button
                onClick={() => setActiveTab('pin')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                  activeTab === 'pin'
                    ? 'bg-primary text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                PIN & Password
              </button>
              <button
                onClick={() => setActiveTab('qr')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                  activeTab === 'qr'
                    ? 'bg-primary text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                QR Code
              </button>
            </div>

            {activeTab === 'pin' ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">PIN</label>
                  <Input
                    type="text"
                    placeholder="e.g., FAC-01"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.toUpperCase())}
                    className="h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-primary"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-primary"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="w-32 h-32 mx-auto rounded-2xl bg-slate-700/50 border border-slate-600 flex items-center justify-center mb-4">
                  <QrCode className="w-16 h-16 text-slate-400" />
                </div>
                <p className="text-slate-400">Scan QR code from your registered device</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
