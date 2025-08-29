"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline' | 'default';
  className?: string;
  showLabel?: boolean;
}

export default function ThemeToggle({ 
  size = 'sm', 
  variant = 'ghost',
  className = '',
  showLabel = false 
}: ThemeToggleProps) {
  // Safely handle the case where ThemeProvider might not be available
  let theme: string = 'light';
  let toggleTheme: () => void = () => {};
  let isDark = false;
  
  try {
    const themeContext = useTheme();
    theme = themeContext.theme;
    toggleTheme = themeContext.toggleTheme;
    isDark = themeContext.isDark;
  } catch (error) {
    // Fallback to manual theme detection if provider is not available
    if (typeof window !== 'undefined') {
      isDark = document.documentElement.classList.contains('dark');
      toggleTheme = () => {
        const root = document.documentElement;
        if (root.classList.contains('dark')) {
          root.classList.remove('dark');
          root.classList.add('light');
          localStorage.setItem('specchem-theme-preference', 'light');
        } else {
          root.classList.remove('light');
          root.classList.add('dark');
          localStorage.setItem('specchem-theme-preference', 'dark');
        }
      };
    }
  }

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

  return (
    <Button
      variant={variant}
      size={size === 'md' ? 'default' : size}
      onClick={toggleTheme}
      className={`${sizeClasses[size]} ${className} transition-all duration-200 ease-in-out hover:scale-105`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="relative flex items-center justify-center">
        {/* Sun icon - visible in dark mode */}
        <Sun 
          className={`${iconSizes[size]} absolute transition-all duration-300 ${
            isDark 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 rotate-90 scale-50'
          }`} 
        />
        
        {/* Moon icon - visible in light mode */}
        <Moon 
          className={`${iconSizes[size]} absolute transition-all duration-300 ${
            isDark 
              ? 'opacity-0 -rotate-90 scale-50' 
              : 'opacity-100 rotate-0 scale-100'
          }`} 
        />
      </div>
      
      {showLabel && (
        <span className="ml-2 text-sm font-medium">
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
    </Button>
  );
}

// Floating theme toggle for easier access
export function FloatingThemeToggle() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <ThemeToggle 
        size="md" 
        variant="outline"
        className="shadow-lg bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:shadow-xl"
      />
    </div>
  );
}

// Theme toggle for mobile menu
export function MobileThemeToggle() {
  let isDark = false;
  
  try {
    const themeContext = useTheme();
    isDark = themeContext.isDark;
  } catch (error) {
    // Fallback
    if (typeof window !== 'undefined') {
      isDark = document.documentElement.classList.contains('dark');
    }
  }
  
  return (
    <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700">
      <span className="text-sm font-medium text-gray-900 dark:text-white">
        Theme
      </span>
      <ThemeToggle size="sm" variant="outline" />
    </div>
  );
}
