import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user } = useAuth();
  const { theme } = useTheme();

  return (
    <header className={`h-16 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-30 ${
      theme === 'hacker' ? 'border-green-500/30' : ''
    }`}>
      <div className="h-full px-4 flex items-center justify-between gap-4">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-muted transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search (hidden on mobile) */}
          <div className="hidden md:block relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={theme === 'hacker' ? '$ search...' : 'Search...'}
              className={`pl-9 h-9 ${theme === 'hacker' ? 'font-mono text-sm' : ''}`}
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
          </button>

          {/* User avatar (desktop) */}
          <div className={`hidden md:flex items-center gap-3 pl-3 border-l border-border ${
            theme === 'hacker' ? 'border-green-500/30' : ''
          }`}>
            <div className="text-right">
              <p className={`text-sm font-medium ${theme === 'hacker' ? 'font-mono' : ''}`}>
                {user?.name}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user?.role.replace('_', ' ')}
              </p>
            </div>
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm ${
              theme === 'hacker' 
                ? 'bg-green-500/30 border border-green-500 text-green-500' 
                : 'bg-gradient-to-br from-primary to-accent'
            }`}>
              {user?.name.charAt(0)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
