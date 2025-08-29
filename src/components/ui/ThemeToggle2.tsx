"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { useTheme2 } from '@/components/providers/ThemeProvider2';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemeToggle2Props {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline' | 'default';
  className?: string;
  showLabel?: boolean;
  showSystem?: boolean;
}

export default function ThemeToggle2({ 
  size = 'sm', 
  variant = 'ghost',
  className = '',
  showLabel = false,
  showSystem = true 
}: ThemeToggle2Props) {
  const { theme, resolvedTheme, setTheme, toggleTheme, isDark, isSystem } = useTheme2();

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  // Get current icon based on theme state
  const getCurrentIcon = () => {
    if (isSystem) {
      return <Monitor className={cn(iconSizes[size], "opacity-100 rotate-0 scale-100")} />;
    }
    if (isDark) {
      return <Sun className={cn(iconSizes[size], "opacity-100 rotate-0 scale-100")} />;
    }
    return <Moon className={cn(iconSizes[size], "opacity-100 rotate-0 scale-100")} />;
  };

  // Get theme label for accessibility and display
  const getThemeLabel = () => {
    switch (theme) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';  
      case 'system': return 'System';
      default: return 'Toggle theme';
    }
  };

  // Get next theme in cycle
  const getNextTheme = () => {
    switch (theme) {
      case 'light': return 'Dark';
      case 'dark': return showSystem ? 'System' : 'Light';
      case 'system': return 'Light';
      default: return 'Dark';
    }
  };

  return (
    <Button
      variant={variant}
      size={size === 'md' ? 'default' : size}
      onClick={toggleTheme}
      className={cn(
        sizeClasses[size], 
        "transition-all duration-200 ease-in-out hover:scale-105",
        className
      )}
      aria-label={`Switch to ${getNextTheme()} theme`}
      title={`Current: ${getThemeLabel()}. Click for ${getNextTheme()}`}
    >
      <div className="relative flex items-center justify-center">
        {getCurrentIcon()}
      </div>
      
      {showLabel && (
        <span className="ml-2 text-sm font-medium">
          {getThemeLabel()}
        </span>
      )}
    </Button>
  );
}

// Floating theme toggle for easier access  
export function FloatingThemeToggle2() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <ThemeToggle2 
        size="md" 
        variant="outline"
        className="shadow-lg bg-background border-border hover:shadow-xl"
      />
    </div>
  );
}

// Theme toggle for mobile menu
export function MobileThemeToggle2() {
  const { theme } = useTheme2();
  
  return (
    <div className="flex items-center justify-between p-4 border-t border-border">
      <span className="text-sm font-medium text-foreground">
        Theme
      </span>
      <ThemeToggle2 size="sm" variant="outline" showLabel />
    </div>
  );
}

// Dropdown-style theme selector
interface ThemeDropdownProps {
  className?: string;
}

export function ThemeDropdown({ className }: ThemeDropdownProps) {
  const { theme, setTheme } = useTheme2();

  const themes = [
    { value: 'light' as const, label: 'Light', icon: Sun },
    { value: 'dark' as const, label: 'Dark', icon: Moon },
    { value: 'system' as const, label: 'System', icon: Monitor },
  ];

  return (
    <div className={cn("flex gap-1 p-1 bg-muted rounded-lg", className)}>
      {themes.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          variant={theme === value ? "default" : "ghost"}
          size="sm"
          onClick={() => setTheme(value)}
          className="flex items-center gap-2 text-xs"
        >
          <Icon className="w-3 h-3" />
          {label}
        </Button>
      ))}
    </div>
  );
}
