import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: 'primary' | 'accent' | 'success' | 'warning' | 'destructive';
}

const colorClasses = {
  primary: {
    bg: 'bg-primary/10',
    text: 'text-primary',
    border: 'border-primary/20',
  },
  accent: {
    bg: 'bg-accent/10',
    text: 'text-accent',
    border: 'border-accent/20',
  },
  success: {
    bg: 'bg-success/10',
    text: 'text-success',
    border: 'border-success/20',
  },
  warning: {
    bg: 'bg-warning/10',
    text: 'text-warning',
    border: 'border-warning/20',
  },
  destructive: {
    bg: 'bg-destructive/10',
    text: 'text-destructive',
    border: 'border-destructive/20',
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  label,
  value,
  trend,
  color,
}) => {
  const { theme } = useTheme();
  const colors = colorClasses[color];

  return (
    <motion.div
      className={`p-6 rounded-xl border ${colors.border} ${
        theme === 'hacker' 
          ? 'bg-black/50 border-green-500/30' 
          : 'glass-card'
      } card-hover`}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${colors.bg}`}>
          <Icon className={`w-6 h-6 ${theme === 'hacker' ? 'text-green-500' : colors.text}`} />
        </div>
        {trend && (
          <span className={`text-xs font-medium ${
            trend.isPositive ? 'text-success' : 'text-destructive'
          }`}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className={`text-3xl font-bold ${theme === 'hacker' ? 'font-mono text-green-500' : ''}`}>
          {value}
        </p>
        <p className={`text-sm text-muted-foreground mt-1 ${theme === 'hacker' ? 'font-mono' : ''}`}>
          {theme === 'hacker' ? `> ${label.toLowerCase()}` : label}
        </p>
      </div>
    </motion.div>
  );
};
