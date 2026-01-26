import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

const MatrixRain: React.FC = () => {
  const columns = 30;
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
      {Array.from({ length: columns }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-green-500 font-mono text-sm"
          style={{ left: `${(i / columns) * 100}%` }}
          initial={{ y: -100 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'linear',
          }}
        >
          {Array.from({ length: 20 }).map((_, j) => (
            <div key={j} style={{ opacity: 1 - j * 0.05 }}>
              {chars[Math.floor(Math.random() * chars.length)]}
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

const FaceScanEffect: React.FC = () => {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80">
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary/50"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      {/* Middle ring */}
      <motion.div
        className="absolute inset-4 rounded-full border border-primary/30"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Face outline */}
      <div className="absolute inset-8 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          stroke="currentColor"
        >
          {/* Face outline */}
          <motion.ellipse
            cx="50"
            cy="50"
            rx="35"
            ry="42"
            strokeWidth="0.5"
            className="text-primary"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          
          {/* Left eye */}
          <motion.ellipse
            cx="35"
            cy="40"
            rx="8"
            ry="5"
            strokeWidth="0.5"
            className="text-primary"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1 }}
          />
          
          {/* Right eye */}
          <motion.ellipse
            cx="65"
            cy="40"
            rx="8"
            ry="5"
            strokeWidth="0.5"
            className="text-primary"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
          
          {/* Nose */}
          <motion.path
            d="M50 45 L50 60 L45 62"
            strokeWidth="0.5"
            className="text-primary"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          />
          
          {/* Mouth */}
          <motion.path
            d="M38 72 Q50 78 62 72"
            strokeWidth="0.5"
            className="text-primary"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
          />
          
          {/* Grid points */}
          {[
            [25, 30], [75, 30], [25, 70], [75, 70],
            [35, 40], [65, 40], [50, 50], [50, 70],
            [30, 50], [70, 50], [40, 75], [60, 75],
          ].map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="1"
              className="text-accent fill-current"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 2 + i * 0.1 }}
            />
          ))}
        </svg>
      </div>

      {/* Scanning line */}
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
        initial={{ top: '10%' }}
        animate={{ top: ['10%', '90%', '10%'] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Corner brackets */}
      {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute w-8 h-8 border-primary ${pos}`}
          style={{
            borderWidth: '2px',
            borderStyle: 'solid',
            borderColor: 'transparent',
            ...(pos.includes('top') && pos.includes('left') && { borderTopColor: 'hsl(var(--primary))', borderLeftColor: 'hsl(var(--primary))' }),
            ...(pos.includes('top') && pos.includes('right') && { borderTopColor: 'hsl(var(--primary))', borderRightColor: 'hsl(var(--primary))' }),
            ...(pos.includes('bottom') && pos.includes('left') && { borderBottomColor: 'hsl(var(--primary))', borderLeftColor: 'hsl(var(--primary))' }),
            ...(pos.includes('bottom') && pos.includes('right') && { borderBottomColor: 'hsl(var(--primary))', borderRightColor: 'hsl(var(--primary))' }),
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 + i * 0.1 }}
        />
      ))}
    </div>
  );
};

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3500),
      setTimeout(() => onComplete(), 4500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        <MatrixRain />
        
        <div className="relative z-10 flex flex-col items-center">
          {/* Face scan */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FaceScanEffect />
          </motion.div>

          {/* App name */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-gradient">Face</span>
              <span className="text-foreground">ID</span>
            </h1>
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              Intelligent Attendance System
            </p>
          </motion.div>

          {/* Status messages */}
          <motion.div
            className="mt-8 font-mono text-xs md:text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
          >
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-success">✓</span>
              <span>Neural Core: Connected</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-success">✓</span>
              <span>Face Recognition: Active</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-success">✓</span>
              <span>Geofencing: Enabled</span>
            </motion.div>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            className="mt-8 w-48 md:w-64 h-1 bg-muted rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 1 : 0 }}
          >
            <motion.div
              className="h-full gradient-primary"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
