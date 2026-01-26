import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuth } from '@/contexts/AuthContext';

export const OTPVerify: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUserRole } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);
    inputRefs.current[Math.min(pastedData.length, 5)]?.focus();
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Demo: set as student for now
    setUserRole('student');
    navigate('/dashboard');
    setIsLoading(false);
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    // TODO: Call resend API
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <motion.div
          className="absolute top-1/3 left-1/3 w-80 h-80 bg-primary/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={() => navigate('/login')}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Button>

          <GlassCard className="p-8">
            {/* Icon */}
            <div className="text-center mb-8">
              <motion.div
                className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4"
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 2, delay: 0.5 }}
              >
                <Shield className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-2xl font-bold">Verify Your Identity</h1>
              <p className="text-muted-foreground text-sm mt-2">
                We've sent a 6-digit code to your email
              </p>
              <div className="flex items-center justify-center gap-2 mt-2 text-primary">
                <Mail className="w-4 h-4" />
                <span className="text-sm">ar***@student.edu</span>
              </div>
            </div>

            {/* OTP Inputs */}
            <div className="flex justify-center gap-2 mb-6" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <motion.input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-center text-2xl font-bold rounded-lg border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                />
              ))}
            </div>

            {/* Timer & Resend */}
            <div className="text-center mb-6">
              {canResend ? (
                <button
                  onClick={handleResend}
                  className="text-primary hover:underline font-medium"
                >
                  Resend Code
                </button>
              ) : (
                <p className="text-muted-foreground text-sm">
                  Resend code in{' '}
                  <span className="text-primary font-medium">{timer}s</span>
                </p>
              )}
            </div>

            {/* Verify Button */}
            <Button
              onClick={handleVerify}
              className="w-full h-12 gradient-primary text-white font-semibold"
              disabled={otp.some((d) => !d) || isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  <span>Verifying...</span>
                </div>
              ) : (
                'Verify & Continue'
              )}
            </Button>

            {/* Security Note */}
            <p className="text-xs text-muted-foreground text-center mt-6">
              🔒 This verification ensures secure access to your account
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};
