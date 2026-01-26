import React from 'react';
import { Sun, Moon, Terminal } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();

  const themes = [
    { id: 'light' as const, icon: Sun, label: 'Light' },
    { id: 'dark' as const, icon: Moon, label: 'Dark' },
    ...(user?.role === 'super_admin' ? [{ id: 'hacker' as const, icon: Terminal, label: 'Hacker' }] : []),
  ];

  return (
    <div className="flex items-center gap-1 p-1 rounded-lg bg-muted">
      {themes.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setTheme(id)}
          className={`p-2 rounded-md transition-all duration-200 ${
            theme === id
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          title={label}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
};
